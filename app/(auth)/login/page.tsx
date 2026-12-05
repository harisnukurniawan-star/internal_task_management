import { LoginForm } from "@/components/login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const { error, message } = await searchParams;

  return (
    <main className="login-branded">
      <section className="login-card-branded" aria-label="Login">
        <img src="/task-manager-logo-dark.svg" alt="Task Manager" className="login-card-logo" />
        <h1>Internal Task Management</h1>
        <p className="login-intro">Masuk menggunakan email dan password akun yang telah didaftarkan administrator.</p>
        {error ? <p className="notice error">{error}</p> : null}
        {message ? <p className="notice ok">{message}</p> : null}

        <LoginForm />

        <div className="login-guest-note">
          Akses temporer pengembangan · Employee view-only · tidak dapat mengubah atau mengirim data.
        </div>

        <a className="btn secondary login-activation" href="/activate-account">
          <span className="login-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="m11 12 8-8 3 3-3 3-2-2-2 2 2 2-3 3"/></svg></span>
          Aktivasi Akun
        </a>
        <p className="muted small activation-help login-activation-help">
          Belum punya password? Kirim link aktivasi ke email yang sudah didaftarkan administrator.
        </p>
      </section>
    </main>
  );
}
