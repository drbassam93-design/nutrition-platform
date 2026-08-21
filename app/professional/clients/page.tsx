"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Client = {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  gender: string | null;
  country: string | null;
  goal: string | null;
  weight_kg: number | null;
  height_cm: number | null;
  activity_level: string | null;
  created_at: string;
};

const goalLabels: Record<string, string> = {
  weight_loss: "خسارة وزن",
  fat_loss: "خسارة دهون",
  muscle_gain: "زيادة عضلات",
  weight_gain: "زيادة وزن",
  maintenance: "تثبيت الوزن",
  performance: "تحسين الأداء الرياضي",
  health: "تحسين الصحة",
  rehabilitation: "إعادة تأهيل",
  other: "هدف آخر",
};

export default function ClientsPage() {
  const router = useRouter();

  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [goalFilter, setGoalFilter] = useState("all");

  useEffect(() => {
    async function loadClients() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data, error } = await supabase
        .from("clients")
        .select("*")
        .eq("professional_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
      } else {
        setClients(data || []);
      }

      setLoading(false);
    }

    loadClients();
  }, [router]);

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        client.full_name.toLowerCase().includes(searchText) ||
        client.email?.toLowerCase().includes(searchText) ||
        client.phone?.toLowerCase().includes(searchText);

      const matchesGoal =
        goalFilter === "all" || client.goal === goalFilter;

      return matchesSearch && matchesGoal;
    });
  }, [clients, search, goalFilter]);

  const stats = {
    total: clients.length,
    fatLoss: clients.filter(
      (client) =>
        client.goal === "weight_loss" ||
        client.goal === "fat_loss"
    ).length,
    muscleGain: clients.filter(
      (client) => client.goal === "muscle_gain"
    ).length,
    recent: clients.filter((client) => {
      const created = new Date(client.created_at);
      const now = new Date();

      const diff =
        (now.getTime() - created.getTime()) /
        (1000 * 60 * 60 * 24);

      return diff <= 30;
    }).length,
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        جارٍ تحميل العملاء...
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
            <Link
              href="/professional"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              ← العودة للوحة التحكم
            </Link>

            <h1 className="mt-2 text-2xl font-black">
              إدارة العملاء
            </h1>
          </div>

          <Link
            href="/professional/clients/new"
            className="rounded-xl bg-blue-600 px-5 py-3 font-bold transition hover:bg-blue-500"
          >
            + إضافة عميل
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10">
        {/* STATS */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="إجمالي العملاء"
            value={stats.total}
            description="كل العملاء المسجلين"
          />

          <StatCard
            title="خسارة الدهون"
            value={stats.fatLoss}
            description="عملاء أهدافهم التخسيس"
          />

          <StatCard
            title="زيادة العضلات"
            value={stats.muscleGain}
            description="عملاء بناء العضلات"
          />

          <StatCard
            title="عملاء جدد"
            value={stats.recent}
            description="تمت إضافتهم آخر 30 يوم"
          />
        </div>

        {/* FILTERS */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-slate-900 p-5">
          <div className="grid gap-4 md:grid-cols-[1fr_220px]">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث بالاسم أو الهاتف أو البريد الإلكتروني..."
              className="rounded-xl border border-white/10 bg-slate-950 px-4 py-3 outline-none transition placeholder:text-slate-600 focus:border-blue-500"
            />

            <select
              value={goalFilter}
              onChange={(e) => setGoalFilter(e.target.value)}
              className="rounded-xl border border-white/10 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
            >
              <option value="all">كل الأهداف</option>
              <option value="weight_loss">خسارة وزن</option>
              <option value="fat_loss">خسارة دهون</option>
              <option value="muscle_gain">زيادة عضلات</option>
              <option value="weight_gain">زيادة وزن</option>
              <option value="maintenance">تثبيت الوزن</option>
              <option value="performance">تحسين الأداء الرياضي</option>
              <option value="health">تحسين الصحة</option>
              <option value="other">أخرى</option>
            </select>
          </div>
        </div>

        {/* CLIENTS */}
        <div className="mt-8">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-black">
              العملاء
            </h2>

            <p className="text-sm text-slate-400">
              {filteredClients.length} عميل
            </p>
          </div>

          {filteredClients.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/15 bg-slate-900 p-12 text-center">
              <div className="text-5xl">👥</div>

              <h3 className="mt-5 text-xl font-bold">
                لا يوجد عملاء حتى الآن
              </h3>

              <p className="mt-2 text-slate-400">
                ابدأ بإضافة أول عميل وإنشاء ملفه الغذائي والتدريبي.
              </p>

              <Link
                href="/professional/clients/new"
                className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-bold hover:bg-blue-500"
              >
                + إضافة أول عميل
              </Link>
            </div>
          ) : (
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900">
              <div className="overflow-x-auto">
                <table className="w-full text-right">
                  <thead className="border-b border-white/10 bg-slate-950/60 text-sm text-slate-400">
                    <tr>
                      <th className="px-6 py-4">العميل</th>
                      <th className="px-6 py-4">التواصل</th>
                      <th className="px-6 py-4">الهدف</th>
                      <th className="px-6 py-4">الوزن</th>
                      <th className="px-6 py-4">الدولة</th>
                      <th className="px-6 py-4">إجراءات</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredClients.map((client) => (
                      <tr
                        key={client.id}
                        className="border-b border-white/5 transition hover:bg-white/[0.03]"
                      >
                        <td className="px-6 py-5">
                          <div className="font-bold">
                            {client.full_name}
                          </div>

                          <div className="mt-1 text-xs text-slate-500">
                            {client.gender || "غير محدد"}
                          </div>
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-400">
                          <div>{client.phone || "-"}</div>
                          <div className="mt-1">
                            {client.email || ""}
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <span className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
                            {client.goal
                              ? goalLabels[client.goal] ||
                                client.goal
                              : "غير محدد"}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          {client.weight_kg
                            ? `${client.weight_kg} كجم`
                            : "-"}
                        </td>

                        <td className="px-6 py-5 text-slate-400">
                          {client.country || "-"}
                        </td>

                        <td className="px-6 py-5">
                          <Link
                            href={`/professional/clients/${client.id}`}
                            className="text-sm font-bold text-blue-400 hover:text-blue-300"
                          >
                            فتح الملف ←
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function StatCard({
  title,
  value,
  description,
}: {
  title: string;
  value: number;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
      <p className="text-sm text-slate-400">
        {title}
      </p>

      <p className="mt-3 text-4xl font-black">
        {value}
      </p>

      <p className="mt-2 text-sm text-slate-500">
        {description}
      </p>
    </div>
  );
}