"use client";

import { useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { submitWeeklySelfFeedback } from "@/app/(dashboard)/weekly-feedback/self-actions";

const QUESTIONS = [
  { key: "performance", label: "Performance", statement: "Saya merasa puas dengan pencapaian pekerjaan saya minggu ini." },
  { key: "contribution", label: "Contribution", statement: "Saya merasa pekerjaan saya minggu ini memberikan manfaat nyata bagi tim." },
  { key: "collaboration", label: "Collaboration", statement: "Saya merasa telah memberikan dukungan yang berarti bagi rekan kerja minggu ini." },
] as const;

function weekLabel(weekStart: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(weekStart + "T00:00:00Z"));
}

export function WeeklyFeedbackGate({
  weekStart, checkFailed = false,
}: { weekStart: string; checkFailed?: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dialogRef = useRef<HTMLElement>(null);
  const firstControlRef = useRef<HTMLButtonElement>(null);
  const feedbackError = searchParams.get("feedbackError");
  const errorMessage = checkFailed
    ? "Status pengisian belum dapat diverifikasi. Form tetap dikunci sampai pemeriksaan berhasil."
    : feedbackError === "invalid" ? "Lengkapi ketiga penilaian dengan skala 1–5."
    : feedbackError === "employee" ? "Akun Staff belum terhubung dengan data pegawai aktif. Hubungi administrator."
    : feedbackError === "load" ? "Status feedback gagal diperiksa. Silakan muat ulang."
    : feedbackError === "period" ? "Periode pengisian sudah berubah atau feedback telah dikirim. Muat ulang halaman."
    : feedbackError === "save" ? "Feedback belum tersimpan. Periksa koneksi lalu coba kembali."
    : "";

  useEffect(() => {
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstControlRef.current?.focus();
    const trap = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const controls = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not(:disabled), input:not(:disabled), [tabindex="0"]'
      )).filter((item) => item.getClientRects().length > 0);
      if (!controls.length) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", trap, true);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener("keydown", trap, true);
    };
  }, []);

  return (
    <div
      role="presentation"
      style={{ position: "fixed", inset: 0, zIndex: 5000, background: "rgba(18,27,65,.72)", display: "grid", placeItems: "center", padding: 16 }}
    >
      <section
        ref={dialogRef}
        tabIndex={-1}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="wf-title"
        aria-describedby="wf-description"
        style={{ width: "min(610px,100%)", maxHeight: "92dvh", overflowY: "auto", border: "1px solid #e0e4f2", borderRadius: 16, padding: "20px 24px", background: "#fff", boxShadow: "0 24px 90px #101d4655", color: "#18213d" }}
      >
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".11em", color: "#2a3587", textTransform: "uppercase" }}>
          Weekly Feedback · Kamis & Jumat
        </div>
        <h2 id="wf-title" style={{ fontSize: 20, margin: "5px 0", color: "#24307b" }}>Refleksi Mingguan</h2>
        <p id="wf-description" style={{ fontSize: 12, lineHeight: 1.55, color: "#667085", margin: "0 0 14px" }}>
          Luangkan sekitar 1 menit untuk merefleksikan minggu ini. Pengisian wajib dilakukan satu kali setiap minggu.
          Setelah berhasil dikirim, pop-up tidak muncul lagi sampai periode minggu berikutnya.
        </p>
        <div style={{ padding: 10, background: "#f4f5ff", borderRadius: 9, color: "#45537b", fontSize: 11, lineHeight: 1.5, marginBottom: 4 }}>
          Periode: <strong>{weekLabel(weekStart)}</strong>. Jawaban hanya untuk feedback dan coaching, tidak memengaruhi penilaian tugas, skor KPI, atau klasemen.
        </div>
        {errorMessage ? <p role="alert" style={{ fontSize: 12, color: "#b42318", margin: "9px 0" }}>{errorMessage}</p> : null}
        {checkFailed ? (
          <button
            ref={firstControlRef}
            type="button"
            onClick={() => router.refresh()}
            style={{ width: "100%", marginTop: 12, padding: 11, border: 0, borderRadius: 9, background: "#2a3587", color: "#fff", fontWeight: 800, cursor: "pointer" }}
          >
            Coba periksa kembali
          </button>
        ) : (
          <form action={submitWeeklySelfFeedback}>
            <input type="hidden" name="week_start" value={weekStart} />
            {QUESTIONS.map((question, index) => (
              <div key={question.key} style={{ padding: "11px 0", borderTop: "1px solid #e7eaf2" }}>
                <strong style={{ fontSize: 12, color: "#24307b" }}>{index + 1}. {question.label}</strong>
                <p style={{ fontSize: 13, margin: "5px 0 8px", lineHeight: 1.4 }}>{question.statement}</p>
                <div role="radiogroup" aria-label={question.label} style={{ display: "grid", gridTemplateColumns: "repeat(5,minmax(0,1fr))", gap: 8 }}>
                  {[1, 2, 3, 4, 5].map((score) => (
                    <label key={score} style={{ cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, border: "1px solid #d9dfef", borderRadius: 9, padding: 8, background: "#fff", color: "#24307b", fontWeight: 700, fontSize: 13 }}>
                      <input type="radio" name={question.key} value={score} required />
                      {score}
                    </label>
                  ))}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5, fontSize: 10, color: "#8490a3" }}>
                  <span>Sangat Tidak Sesuai</span><span>Sangat Sesuai</span>
                </div>
              </div>
            ))}
            <button
              ref={firstControlRef}
              type="submit"
              style={{ width: "100%", marginTop: 10, padding: 11, border: 0, borderRadius: 9, background: "#2a3587", color: "#fff", fontWeight: 800, cursor: "pointer" }}
            >
              Kirim Feedback Mingguan
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
