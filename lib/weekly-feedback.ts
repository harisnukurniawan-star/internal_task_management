import type { createClient } from "@/lib/supabase/server";

type Database = Awaited<ReturnType<typeof createClient>>;

export const SELF_FEEDBACK_QUESTIONS = [
  { key: "performance", label: "Performance", statement: "Saya merasa puas dengan pencapaian pekerjaan saya minggu ini." },
  { key: "contribution", label: "Contribution", statement: "Saya merasa pekerjaan saya minggu ini memberikan manfaat nyata bagi tim." },
  { key: "collaboration", label: "Collaboration", statement: "Saya merasa telah memberikan dukungan yang berarti bagi rekan kerja minggu ini." },
] as const;

export function weeklyFeedbackCandidates(now = new Date()): string[] {
  // Weekly feedback is open only on Thursday and Friday in Asia/Jakarta.
  const local = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  const weekday = local.getUTCDay(); // 4=Thursday, 5=Friday
  if (weekday !== 4 && weekday !== 5) return [];
  local.setUTCDate(local.getUTCDate() - ((weekday + 6) % 7));
  return [local.toISOString().slice(0, 10)];
}

export async function getPendingWeeklyFeedback(
  supabase: Database, employeeId: string, now = new Date(),
): Promise<string | null> {
  const candidates = weeklyFeedbackCandidates(now);
  if (candidates.length === 0) return null;

  const { data: filled, error: feedbackError } = await supabase.from("weekly_feedback")
    .select("week_start").eq("employee_id", employeeId).in("week_start", candidates);
  if (feedbackError) throw feedbackError;
  const completed = new Set((filled ?? []).map((row) => String(row.week_start)));

  const monday = candidates[0];
  return completed.has(monday) ? null : monday;
}
