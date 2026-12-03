import { ForgotPasswordForm } from "./forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <main className="auth-utility-page">
      <section className="auth-utility-card">
        <img src="/task-manager-logo-dark.svg" alt="Task Manager" className="auth-utility-logo" />
        <p className="auth-utility-eyebrow">INTERNAL TASK MANAGEMENT</p>
        <h1>Lupa Password</h1>
        <p className="muted">Masukkan email akun Internal Task Management yang sudah pernah diaktifkan. Kami akan mengirim link terbaru untuk membuat password baru.</p>
        <p className="muted small">Belum pernah aktivasi? Gunakan <a href="/activate-account">Aktivasi Akun</a> terlebih dahulu. Reset password hanya berlaku untuk akun Auth yang sudah terbentuk.</p>
        <ForgotPasswordForm />
        <div className="section-sm">
          <a className="btn secondary" href="/login">Kembali ke Login</a>
        </div>
      </section>
    </main>
  );
}
