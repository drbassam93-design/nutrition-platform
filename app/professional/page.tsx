"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Profile = {
  full_name: string | null;
  role: "client" | "professional" | "admin";
};

export default function ProfessionalDashboard() {
  const router = useRouter();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("full_name, role")
        .eq("id", user.id)
        .single();

      if (error || !data) {
        router.push("/login");
        return;
      }

      if (data.role !== "professional" && data.role !== "admin") {
        router.push("/client");
        return;
      }

      setProfile(data);
      setLoading(false);
    }

    loadDashboard();
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        جارٍ تحميل لوحة التحكم...
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-950 text-white"
    >
      {/* HEADER */}
      <header className="border-b border-white/10 bg-slate-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-sm text-slate-400">
              NutriPlatform
            </p>

            <h1 className="text-xl font-black">
              لوحة تحكم الأخصائي
            </h1>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-xl border border-red-500/30 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
          >
            تسجيل الخروج
          </button>
        </div>
      </header>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-10">
          <p className="text-slate-400">
            أهلاً بك 👋
          </p>

          <h2 className="mt-2 text-3xl font-black">
            {profile?.full_name || "أخصائي التغذية"}
          </h2>

          <p className="mt-3 text-slate-400">
            من هنا ستتمكن من إدارة عملائك، وإنشاء الأنظمة الغذائية
            والتدريبية ومتابعة تقدمهم.
          </p>
        </div>

        {/* STATS */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <DashboardCard
            title="إجمالي العملاء"
            value="0"
            description="عملاء مسجلون لديك"
          />

          <DashboardCard
            title="أنظمة غذائية"
            value="0"
            description="أنظمة تم إنشاؤها"
          />

          <DashboardCard
            title="برامج تدريب"
            value="0"
            description="برامج تدريبية"
          />

          <DashboardCard
            title="متابعات اليوم"
            value="0"
            description="بانتظار المراجعة"
          />
        </div>

        {/* QUICK ACTIONS */}
        <div className="mt-10">
          <h3 className="mb-5 text-xl font-black">
            إجراءات سريعة
          </h3>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <ActionCard
              icon="👤"
              title="إضافة عميل"
              description="إنشاء ملف جديد لعميل"
            />

            <ActionCard
              icon="🥗"
              title="إنشاء نظام غذائي"
              description="إنشاء خطة غذائية لعميل"
            />

            <ActionCard
              icon="🏋️"
              title="برنامج تدريبي"
              description="إنشاء برنامج تمارين"
            />

            <ActionCard
              icon="📊"
              title="متابعة العملاء"
              description="مراجعة القياسات والتقدم"
            />
          </div>
        </div>

        {/* ROADMAP */}
        <div className="mt-10 rounded-3xl border border-blue-500/20 bg-blue-500/5 p-6">
          <h3 className="text-xl font-black">
            🚀 القادم في المنصة
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <RoadmapItem
              number="1"
              title="إدارة العملاء"
              description="ملفات العملاء والقياسات والتاريخ الصحي"
            />

            <RoadmapItem
              number="2"
              title="Diet Builder"
              description="إنشاء الأنظمة الغذائية والبدائل"
            />

            <RoadmapItem
              number="3"
              title="Automatic Mode"
              description="توليد أنظمة غذائية تلقائيًا حسب أهداف العميل"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function DashboardCard({
  title,
  value,
  description,
}: {
  title: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
      <p className="text-sm text-slate-400">{title}</p>

      <p className="mt-3 text-4xl font-black">{value}</p>

      <p className="mt-2 text-sm text-slate-500">
        {description}
      </p>
    </div>
  );
}

function ActionCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <button className="rounded-2xl border border-white/10 bg-slate-900 p-6 text-right transition hover:border-blue-500/50 hover:bg-slate-800">
      <div className="text-3xl">{icon}</div>

      <h4 className="mt-5 font-bold">{title}</h4>

      <p className="mt-2 text-sm text-slate-400">
        {description}
      </p>
    </button>
  );
}

function RoadmapItem({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
      <span className="text-sm font-bold text-blue-400">
        {number}
      </span>

      <h4 className="mt-2 font-bold">{title}</h4>

      <p className="mt-2 text-sm text-slate-400">
        {description}
      </p>
    </div>
  );
}