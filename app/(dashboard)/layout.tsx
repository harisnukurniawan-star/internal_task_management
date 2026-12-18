import { AppShell } from "@/components/app-shell";
import { WeeklyFeedbackGate } from "@/components/weekly-feedback-gate";
import { requireProfile } from "@/lib/auth";
import { getPendingWeeklyFeedback, weeklyFeedbackCandidates } from "@/lib/weekly-feedback";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { supabase, profile } = await requireProfile();
  const supervisor = profile.role === "supervisor" || profile.role === "admin";

  let validationCount = 0;
  let assignmentCount = 0;
  let pendingFeedbackWeek: string | null = null;
  let feedbackCheckFailed = false;
  const feedbackWeek = profile.role === "employee" ? weeklyFeedbackCandidates()[0] ?? null : null;

  if (supervisor) {
    const { count } = await supabase
      .from("tasks")
      .select("id", { count: "exact", head: true })
      .eq("status", "submitted");
    validationCount = count ?? 0;
  } else if (profile.role === "employee") {
    const { data: employee } = await supabase
      .from("employees")
      .select("id")
      .eq("profile_id", profile.id)
      .eq("active", true)
      .maybeSingle();

    if (employee) {
      const { count } = await supabase
        .from("tasks")
        .select("id", { count: "exact", head: true })
        .eq("assigned_to", employee.id)
        .eq("status", "assigned");
      assignmentCount = count ?? 0;
      if (feedbackWeek) {
        try {
          pendingFeedbackWeek = await getPendingWeeklyFeedback(supabase, employee.id);
        } catch {
          feedbackCheckFailed = true;
        }
      }
    } else if (feedbackWeek) {
      // Fail closed: an employee account without an active employee mapping
      // must not bypass the mandatory weekly feedback gate.
      feedbackCheckFailed = true;
    }
  }

  return (
    <AppShell
      role={profile.role}
      name={profile.full_name}
      validationCount={validationCount}
      assignmentCount={assignmentCount}
    >
      {children}
      {profile.role === "employee" && feedbackWeek && (pendingFeedbackWeek || feedbackCheckFailed) ? (
        <WeeklyFeedbackGate weekStart={pendingFeedbackWeek ?? feedbackWeek} checkFailed={feedbackCheckFailed} />
      ) : null}
    </AppShell>
  );
}
