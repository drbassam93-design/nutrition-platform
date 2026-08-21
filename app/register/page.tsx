"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type AccountType = "client" | "professional";

export default function RegisterPage() {
  const [accountType, setAccountType] =
    useState<AccountType>("client");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          account_type: accountType,
        },
      },
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setMessage(
      "تم إنشاء الحساب بنجاح! تحقق من بريدك الإلكتروني إذا طُلب منك تأكيد الحساب."
    );

    setLoading(false);
  }

  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 text-white"
    >
      <div className="w-full max-w-lg">
        <Link
          href="/"
          className="mb-8 inline-block text-sm text-slate-400 transition hover:text-white"
        >
          ← العودة للرئيسية
        </Link>

        <div className="rounded-3xl border border-white/10 bg-slate-900 p-8 shadow-2xl">
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-black">
              N
            </div>

            <h1 className="mt-5 text-3xl font-black">
              إنشاء حساب
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              ابدأ رحلتك مع NutriPlatform
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            {/* ACCOUNT TYPE */}
            <div>
              <label className="mb-3 block text-sm font-medium">
                نوع الحساب
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAccountType("client")}
                  className={`rounded-xl border p-4 text-right transition ${
                    accountType === "client"
                      ? "border-blue-500 bg-blue-500/10"
                      : "border-white/10 bg-slate-950 hover:border-white/30"
                  }`}
                >
                  <div className="text-xl">👤</div>

                  <div className="mt-2 font-bold">
                    عميل
                  </div>

                  <div className="mt-1 text-xs text-slate-400">
                    أريد متابعة وبرنامج غذائي وتدريبي
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setAccountType("professional")}
                  className={`rounded-xl border p-4 text-right transition ${
                    accountType === "professional"
                      ? "border-blue-500 bg-blue-500/10"
                      : "border-white/10 bg-slate-950 hover:border-white/30"
                  }`}
                >
                  <div className="text-xl">👨‍⚕️</div>

                  <div className="mt-2 font-bold">
                    أخصائي / مدرب
                  </div>

                  <div className="mt-1 text-xs text-slate-400">
                    أريد إدارة عملائي وإنشاء الأنظمة
                  </div>
                </button>
              </div>
            </div>

            {/* FULL NAME */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                الاسم بالكامل
              </label>

              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="اكتب اسمك"
                required
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-right outline-none transition placeholder:text-slate-600 focus:border-blue-500"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                البريد الإلكتروني
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                required
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-right outline-none transition placeholder:text-slate-600 focus:border-blue-500"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                كلمة المرور
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="8 أحرف على الأقل"
                minLength={8}
                required
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-right outline-none transition placeholder:text-slate-600 focus:border-blue-500"
              />
            </div>

            {message && (
              <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-3 text-center text-sm text-blue-300">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-600 py-3 font-bold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "جارٍ إنشاء الحساب..."
                : "إنشاء الحساب"}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-400">
            لديك حساب بالفعل؟{" "}
            <Link
              href="/login"
              className="font-semibold text-blue-400 hover:text-blue-300"
            >
              سجل الدخول
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}