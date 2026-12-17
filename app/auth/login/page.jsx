// src/auth/login/page.jsx
import LoginForm from "@/app/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center dark:border-slate-700 bg-white/80 dark:bg-black/80">
      <div className="w-full max-w-md p-6 rounded shadow">
        <LoginForm />
      </div>
    </div>
  );
}