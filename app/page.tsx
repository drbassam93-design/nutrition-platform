import { supabase } from "@/lib/supabase";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl font-black">
              N
            </div>

            <div>
              <h1 className="text-lg font-bold">NutriPlatform</h1>
              <p className="text-xs text-slate-400">
                Nutrition & Fitness Platform
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#features" className="transition hover:text-white">
              المميزات
            </a>

            <a href="#professionals" className="transition hover:text-white">
              للأخصائيين
            </a>

            <a href="#pricing" className="transition hover:text-white">
              الاشتراكات
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden rounded-xl border border-white/15 px-4 py-2 text-sm transition hover:bg-white/10 sm:block">
              تسجيل الدخول
            </button>

            <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold transition hover:bg-blue-500">
              ابدأ الآن
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:py-32">
          <div className="text-center lg:text-right">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
              <span>🚀</span>
              منصة التغذية واللياقة الذكية
            </div>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              نظامك الغذائي
              <span className="block text-blue-500">أذكى من أي وقت</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg lg:mx-0">
              منصة احترافية تجمع بين التغذية العلاجية والرياضية،
              البرامج التدريبية، المتابعة، البدائل الغذائية الذكية،
              وتوليد الأنظمة الغذائية حسب أهداف كل عميل.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <button className="rounded-2xl bg-blue-600 px-7 py-4 font-bold transition hover:bg-blue-500">
                ابدأ رحلتك الآن ←
              </button>

              <button className="rounded-2xl border border-white/15 px-7 py-4 font-semibold transition hover:bg-white/5">
                استكشف المنصة
              </button>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-slate-400 lg:justify-start">
              <div>✓ نظام غذائي مخصص</div>
              <div>✓ بدائل ذكية</div>
              <div>✓ متابعة مستمرة</div>
            </div>
          </div>

          {/* DASHBOARD PREVIEW */}
          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-slate-900 p-4 shadow-2xl shadow-blue-950/50">
              <div className="rounded-2xl border border-white/10 bg-slate-950 p-5">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">
                      أهلاً بك 👋
                    </p>
                    <h3 className="mt-1 text-xl font-bold">
                      Dashboard
                    </h3>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600">
                    👤
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl bg-slate-900 p-4">
                    <p className="text-sm text-slate-400">
                      Calories
                    </p>

                    <p className="mt-2 text-2xl font-bold">
                      2,450
                    </p>

                    <p className="mt-2 text-xs text-green-400">
                      ✓ On Target
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-900 p-4">
                    <p className="text-sm text-slate-400">
                      Protein
                    </p>

                    <p className="mt-2 text-2xl font-bold">
                      180g
                    </p>

                    <div className="mt-3 h-2 rounded-full bg-slate-800">
                      <div className="h-2 w-4/5 rounded-full bg-blue-500" />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-900 p-4">
                    <p className="text-sm text-slate-400">
                      Progress
                    </p>

                    <p className="mt-2 text-2xl font-bold">
                      87%
                    </p>

                    <p className="mt-2 text-xs text-blue-400">
                      هذا الأسبوع
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-white/10 bg-slate-900 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">
                        وجبة اليوم
                      </p>

                      <h4 className="mt-1 font-bold">
                        Lunch — الغداء
                      </h4>
                    </div>

                    <span className="rounded-lg bg-blue-500/10 px-3 py-1 text-sm text-blue-400">
                      650 kcal
                    </span>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div className="flex items-center justify-between rounded-xl bg-slate-950 p-3">
                      <span>🍗 Chicken Breast</span>
                      <span className="text-slate-400">200g</span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-slate-950 p-3">
                      <span>🍚 Rice</span>
                      <span className="text-slate-400">250g</span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-slate-950 p-3">
                      <span>🥗 Vegetables</span>
                      <span className="text-slate-400">Free</span>
                    </div>
                  </div>

                  <button className="mt-5 w-full rounded-xl bg-blue-600 py-3 font-semibold transition hover:bg-blue-500">
                    🔄 تغيير الوجبة أو البدائل
                  </button>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-white/10 bg-slate-900 p-4 shadow-xl md:block">
              <p className="text-xs text-slate-400">
                Weekly Progress
              </p>

              <p className="mt-1 text-xl font-bold text-green-400">
                ↓ 1.2 KG
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="border-t border-white/10 bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold text-blue-400">
              EVERYTHING IN ONE PLATFORM
            </p>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              كل ما تحتاجه في مكان واحد
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              منصة متكاملة لإدارة التغذية والتمارين والمتابعة
              وتحقيق أفضل تجربة للعميل والأخصائي.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon="🥗"
              title="Nutrition Plans"
              description="إنشاء أنظمة غذائية مخصصة حسب السعرات والماكروز والهدف."
            />

            <FeatureCard
              icon="🔄"
              title="Smart Food Swaps"
              description="بدائل غذائية ذكية مع إعادة حساب الكميات للحفاظ على أهداف الوجبة."
            />

            <FeatureCard
              icon="⚡"
              title="Automatic Generator"
              description="توليد أنظمة غذائية بناءً على قواعد وتفضيلات يحددها الأخصائي."
            />

            <FeatureCard
              icon="🏋️"
              title="Workout Programs"
              description="برامج تدريبية مع قاعدة بيانات للتمارين والعضلات المستهدفة."
            />

            <FeatureCard
              icon="📈"
              title="Progress Tracking"
              description="متابعة الوزن والقياسات والصور والالتزام والتطور."
            />

            <FeatureCard
              icon="👨‍⚕️"
              title="For Professionals"
              description="منصة SaaS للأخصائيين لإدارة عملائهم وإنشاء الأنظمة الغذائية."
            />
          </div>
        </div>
      </section>

      {/* PROFESSIONALS */}
      <section id="professionals" className="bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2">
          <div>
            <p className="font-semibold text-blue-400">
              FOR NUTRITION PROFESSIONALS
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight">
              حوّل خبرتك إلى
              <span className="block text-blue-500">
                منصة عمل احترافية
              </span>
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-slate-400">
              الأخصائي يستطيع إدارة عملائه، إنشاء الأنظمة،
              استخدام قاعدة الأطعمة، وتوفير الوقت باستخدام
              أدوات التوليد الذكية.
            </p>

            <ul className="mt-8 space-y-4 text-slate-300">
              <li>✓ إدارة العملاء من Dashboard واحد</li>
              <li>✓ Manual & Assisted & Automatic Modes</li>
              <li>✓ Smart Food Alternatives</li>
              <li>✓ متابعة وتقارير</li>
              <li>✓ اشتراكات وميزات حسب الباقة</li>
            </ul>

            <button className="mt-8 rounded-2xl bg-blue-600 px-7 py-4 font-bold transition hover:bg-blue-500">
              انضم كأخصائي ←
            </button>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900 p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-sm text-slate-400">
                  Professional Dashboard
                </p>

                <h3 className="mt-1 text-xl font-bold">
                  نظرة عامة
                </h3>
              </div>

              <span className="rounded-lg bg-green-500/10 px-3 py-1 text-sm text-green-400">
                Active
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <StatCard title="Clients" value="128" />
              <StatCard title="Plans This Month" value="342" />
              <StatCard title="Pending Check-ins" value="12" />
              <StatCard title="Adherence" value="89%" />
            </div>

            <div className="mt-6 rounded-2xl bg-slate-950 p-5">
              <div className="flex items-center justify-between">
                <h4 className="font-bold">
                  Latest Clients
                </h4>

                <button className="text-sm text-blue-400">
                  View All
                </button>
              </div>

              <div className="mt-5 space-y-3">
                <ClientRow name="Ahmed Mohamed" goal="Fat Loss" />
                <ClientRow name="Sara Ali" goal="Muscle Gain" />
                <ClientRow name="Omar Hassan" goal="Performance" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="border-t border-white/10 bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center">
            <p className="font-semibold text-blue-400">
              FLEXIBLE PLANS
            </p>

            <h2 className="mt-4 text-4xl font-black">
              اشتراكات تناسب احتياجاتك
            </h2>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            <PricingCard
              name="Starter"
              description="للبداية"
              features={[
                "عدد محدد من العملاء",
                "Basic Plan Generator",
                "Food Database",
              ]}
            />

            <PricingCard
              name="Professional"
              description="للأخصائي المحترف"
              featured
              features={[
                "عدد أكبر من العملاء",
                "Automatic Generator",
                "Advanced Food Swaps",
                "Advanced Rules",
              ]}
            />

            <PricingCard
              name="Clinic"
              description="للعيادات والفرق"
              features={[
                "Multiple Team Members",
                "Advanced Permissions",
                "Reports",
                "Priority Features",
              ]}
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <h2 className="text-4xl font-black sm:text-5xl">
            ابدأ بناء رحلة أفضل
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-400">
            التغذية، التمارين، المتابعة، البدائل الذكية
            وكل ما يحتاجه العميل والأخصائي في منصة واحدة.
          </p>

          <button className="mt-8 rounded-2xl bg-blue-600 px-8 py-4 font-bold transition hover:bg-blue-500">
            ابدأ الآن مجانًا
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-500 md:flex-row">
          <p>© 2026 NutriPlatform. All rights reserved.</p>

          <div className="flex gap-6">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-blue-500/50">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
        {icon}
      </div>

      <h3 className="mt-6 text-xl font-bold">{title}</h3>

      <p className="mt-3 leading-7 text-slate-400">
        {description}
      </p>
    </div>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-slate-950 p-4">
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-2 text-2xl font-black">{value}</p>
    </div>
  );
}

function ClientRow({
  name,
  goal,
}: {
  name: string;
  goal: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-slate-900 p-3">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold">
          {name.charAt(0)}
        </div>

        <div>
          <p className="font-medium">{name}</p>
          <p className="text-xs text-slate-400">{goal}</p>
        </div>
      </div>

      <span className="text-slate-500">→</span>
    </div>
  );
}

function PricingCard({
  name,
  description,
  features,
  featured = false,
}: {
  name: string;
  description: string;
  features: string[];
  featured?: boolean;
}) {
  return (
    <div
      className={`relative rounded-3xl border p-7 ${
        featured
          ? "border-blue-500 bg-blue-500/10"
          : "border-white/10 bg-slate-900"
      }`}
    >
      {featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-xs font-bold">
          الأكثر اختيارًا
        </div>
      )}

      <h3 className="text-2xl font-black">{name}</h3>

      <p className="mt-2 text-slate-400">
        {description}
      </p>

      <div className="my-7 border-t border-white/10" />

      <ul className="space-y-4 text-sm text-slate-300">
        {features.map((feature) => (
          <li key={feature}>✓ {feature}</li>
        ))}
      </ul>

      <button
        className={`mt-8 w-full rounded-xl py-3 font-bold transition ${
          featured
            ? "bg-blue-600 hover:bg-blue-500"
            : "bg-white/10 hover:bg-white/20"
        }`}
      >
        اختر الباقة
      </button>
    </div>
  );
}