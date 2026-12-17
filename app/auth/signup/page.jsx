// src/auth/signup/page.jsx
import SignupForm from "@/app/components/SignupForm";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center dark:border-slate-700 bg-white/80 dark:bg-black/80">
      <div className="w-full max-w-md p-6 rounded shadow">
        <SignupForm />
      </div>
    </div>
  );
}