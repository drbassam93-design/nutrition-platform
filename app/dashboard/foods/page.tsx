"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  X,
  Save,
  Apple,
  Scale,
  Utensils,
  ChevronDown,
} from "lucide-react";

import { supabase } from "@/lib/supabase";

type Food = {
  id: string;
  name_en: string;
  name_ar: string;
  calories: number | null;
  protein: number | null;
  carbs: number | null;
  fat: number | null;
  is_active: boolean;
  category_id: string | null;

  default_raw_weight_grams: number | null;
  default_cooked_weight_grams: number | null;
};

type FoodCategory = {
  id: string;
  name_en: string;
  name_ar: string;
};

type FoodGroup = {
  id: string;
  name_en: string;
  name_ar: string;
};

type ExchangeGroup = {
  id: string;
  name_en: string;
  name_ar: string;
};

type Portion = {
  id: string;
  portion_name_ar: string;
  portion_name_en: string;
  quantity: string;
  unit: string;
  grams: string;
  is_default: boolean;
  is_visible_to_client: boolean;
};

const emptyPortion = (): Portion => ({
  id: crypto.randomUUID(),
  portion_name_ar: "",
  portion_name_en: "",
  quantity: "1",
  unit: "قطعة",
  grams: "",
  is_default: false,
  is_visible_to_client: true,
});

export default function FoodsPage() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [categories, setCategories] = useState<FoodCategory[]>([]);
  const [foodGroups, setFoodGroups] = useState<FoodGroup[]>([]);
  const [exchangeGroups, setExchangeGroups] = useState<ExchangeGroup[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [showForm, setShowForm] = useState(false);

  // =========================================
  // FOOD FORM
  // =========================================

  const [nameAr, setNameAr] = useState("");
  const [nameEn, setNameEn] = useState("");

  const [categoryId, setCategoryId] = useState("");
  const [groupId, setGroupId] = useState("");
  const [exchangeGroupId, setExchangeGroupId] = useState("");

  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");

  const [nutritionBasis, setNutritionBasis] =
    useState("as_served");

  const [supportsRawCooked, setSupportsRawCooked] =
    useState(false);

  const [rawWeight, setRawWeight] = useState("");
  const [cookedWeight, setCookedWeight] = useState("");

  const [portions, setPortions] = useState<Portion[]>([
    emptyPortion(),
  ]);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);

    const [
      foodsResult,
      categoriesResult,
      foodGroupsResult,
      exchangeGroupsResult,
    ] = await Promise.all([
      supabase
        .from("foods")
        .select("*")
        .order("created_at", { ascending: false }),

      supabase
        .from("food_categories")
        .select("*")
        .order("sort_order"),

      supabase
        .from("food_groups")
        .select("*")
        .order("sort_order"),

      supabase
        .from("exchange_groups")
        .select("*")
        .order("sort_order"),
    ]);

    if (foodsResult.error) {
      console.error(foodsResult.error);
    } else {
      setFoods(foodsResult.data || []);
    }

    if (categoriesResult.error) {
      console.error(categoriesResult.error);
    } else {
      setCategories(categoriesResult.data || []);
    }

    if (foodGroupsResult.error) {
      console.error(foodGroupsResult.error);
    } else {
      setFoodGroups(foodGroupsResult.data || []);
    }

    if (exchangeGroupsResult.error) {
      console.error(exchangeGroupsResult.error);
    } else {
      setExchangeGroups(exchangeGroupsResult.data || []);
    }

    setLoading(false);
  }

  // =========================================
  // FILTER
  // =========================================

  const filteredFoods = useMemo(() => {
  const normalizedSearch = search
    .trim()
    .toLowerCase();

  const results = foods.filter((food) => {
    const nameAr = (food.name_ar || "")
      .toLowerCase()
      .trim();

    const nameEn = (food.name_en || "")
      .toLowerCase()
      .trim();

    const matchesSearch =
      !normalizedSearch ||
      nameAr.includes(normalizedSearch) ||
      nameEn.includes(normalizedSearch);

    const matchesCategory =
      categoryFilter === "all" ||
      food.category_id === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  // ترتيب النتائج:
  // 1- الأطعمة التي يبدأ اسمها بما كتبه المستخدم
  // 2- الأطعمة التي تحتوي على الكلمة في مكان آخر

  return results.sort((a, b) => {
    const aAr = (a.name_ar || "")
      .toLowerCase()
      .trim();

    const bAr = (b.name_ar || "")
      .toLowerCase()
      .trim();

    const aEn = (a.name_en || "")
      .toLowerCase()
      .trim();

    const bEn = (b.name_en || "")
      .toLowerCase()
      .trim();

    const aStarts =
      aAr.startsWith(normalizedSearch) ||
      aEn.startsWith(normalizedSearch);

    const bStarts =
      bAr.startsWith(normalizedSearch) ||
      bEn.startsWith(normalizedSearch);

    if (aStarts && !bStarts) return -1;

    if (!aStarts && bStarts) return 1;

    return aAr.localeCompare(bAr, "ar");
  });
}, [foods, search, categoryFilter]);

  // =========================================
  // PORTIONS
  // =========================================

  function addPortion() {
    setPortions((current) => [
      ...current,
      emptyPortion(),
    ]);
  }

  function removePortion(id: string) {
    setPortions((current) =>
      current.filter((portion) => portion.id !== id)
    );
  }

  function updatePortion(
    id: string,
    field: keyof Portion,
    value: string | boolean
  ) {
    setPortions((current) =>
      current.map((portion) =>
        portion.id === id
          ? {
              ...portion,
              [field]: value,
            }
          : portion
      )
    );
  }

  // =========================================
  // RESET FORM
  // =========================================

  function resetForm() {
    setNameAr("");
    setNameEn("");

    setCategoryId("");
    setGroupId("");
    setExchangeGroupId("");

    setCalories("");
    setProtein("");
    setCarbs("");
    setFat("");

    setNutritionBasis("as_served");

    setSupportsRawCooked(false);

    setRawWeight("");
    setCookedWeight("");

    setPortions([emptyPortion()]);
  }

  // =========================================
  // SAVE FOOD
  // =========================================

  async function handleSaveFood() {
    if (!nameAr.trim()) {
      alert("من فضلك اكتب اسم الصنف بالعربي");
      return;
    }

    setSaving(true);

    try {
      const yieldFactor =
        rawWeight &&
        cookedWeight &&
        Number(rawWeight) > 0
          ? Number(cookedWeight) /
            Number(rawWeight)
          : null;

      const { data: food, error: foodError } =
        await supabase
          .from("foods")
          .insert({
            name_ar: nameAr.trim(),
            name_en: nameEn.trim() || nameAr.trim(),

            category_id: categoryId || null,
            group_id: groupId || null,

            calories: Number(calories) || 0,
            protein: Number(protein) || 0,
            carbs: Number(carbs) || 0,
            fat: Number(fat) || 0,

            serving_basis_grams: 100,

            nutrition_basis: nutritionBasis,

            supports_raw_cooked: supportsRawCooked,

            default_raw_weight_grams:
              rawWeight
                ? Number(rawWeight)
                : null,

            default_cooked_weight_grams:
              cookedWeight
                ? Number(cookedWeight)
                : null,

            cooking_yield_factor: yieldFactor,

            is_active: true,
          })
          .select()
          .single();

      if (foodError) {
        throw foodError;
      }

      // =====================================
      // SAVE PORTIONS
      // =====================================

      const validPortions = portions.filter(
        (portion) =>
          portion.portion_name_ar.trim() &&
          portion.grams &&
          Number(portion.grams) > 0
      );

      if (validPortions.length > 0) {
        const portionsToInsert =
          validPortions.map((portion, index) => ({
            food_id: food.id,

            portion_name_ar:
              portion.portion_name_ar,

            portion_name_en:
              portion.portion_name_en ||
              portion.portion_name_ar,

            grams: Number(portion.grams),

            quantity:
              Number(portion.quantity) || 1,

            unit: portion.unit,

            portion_type: "custom",

            is_default:
              portion.is_default ||
              index === 0,

            is_visible_to_client:
              portion.is_visible_to_client,

            display_order: index,
          }));

        const { error: portionsError } =
          await supabase
            .from("food_portions")
            .insert(portionsToInsert);

        if (portionsError) {
          throw portionsError;
        }
      }

      // =====================================
      // SAVE EXCHANGE GROUP
      // =====================================

      if (exchangeGroupId) {
        const { error: exchangeError } =
          await supabase
            .from("food_exchanges")
            .insert({
              food_id: food.id,

              exchange_group_id:
                exchangeGroupId,

              exchange_quantity_grams:
                validPortions[0]
                  ? Number(
                      validPortions[0].grams
                    )
                  : 100,

              exchange_units: 1,

              is_active: true,
            });

        if (exchangeError) {
          throw exchangeError;
        }
      }

      alert("تم إضافة الصنف الغذائي بنجاح 🎉");

      resetForm();

      setShowForm(false);

      await loadData();

    } catch (error) {
      console.error(error);

      alert(
        "حدث خطأ أثناء حفظ الصنف. افتح Console لمعرفة التفاصيل."
      );
    }

    setSaving(false);
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-50 p-6 md:p-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* ================================= */}
        {/* HEADER */}
        {/* ================================= */}

        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

          <div>
            <div className="mb-2 flex items-center gap-2 text-blue-600">

              <Apple size={18} />

              <span className="text-sm font-bold">
                NUTRITION PLATFORM
              </span>

            </div>

            <h1 className="text-3xl font-bold text-slate-900">
              إدارة قاعدة الأطعمة
            </h1>

            <p className="mt-2 text-slate-500">
              إدارة الأصناف والقيم الغذائية والأوزان
              والقياسات المنزلية.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 font-bold text-white transition hover:bg-slate-700"
          >
            <Plus size={20} />

            إضافة صنف غذائي
          </button>

        </div>

        {/* ================================= */}
        {/* STATS */}
        {/* ================================= */}

        <div className="mb-8 grid gap-4 md:grid-cols-4">

          <StatCard
            title="إجمالي الأصناف"
            value={foods.length}
          />

          <StatCard
            title="الأصناف النشطة"
            value={
              foods.filter(
                (food) => food.is_active
              ).length
            }
          />

          <StatCard
            title="التصنيفات"
            value={categories.length}
          />

          <StatCard
            title="مجموعات البدائل"
            value={exchangeGroups.length}
          />

        </div>

        {/* ================================= */}
        {/* FILTERS */}
        {/* ================================= */}

        <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">

          <div className="grid gap-4 md:grid-cols-[1fr_250px]">

            <div className="relative">

              <Search
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />

              <input
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="ابحث باسم الصنف..."
                className="w-full rounded-xl border border-slate-200 py-3 pr-12 pl-4 outline-none focus:border-blue-500"
              />

            </div>

            <select
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value)
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none"
            >
              <option value="all">
                كل التصنيفات
              </option>

              {categories.map((category) => (

                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.name_ar}
                </option>

              ))}

            </select>

          </div>

        </div>

        {/* ================================= */}
        {/* FOOD TABLE */}
        {/* ================================= */}

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

          <div className="border-b border-slate-100 px-6 py-5">

            <h2 className="font-bold text-slate-900">
              قاعدة الأطعمة
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {filteredFoods.length} صنف ظاهر
            </p>

          </div>

          {loading ? (

            <div className="p-12 text-center text-slate-500">
              جاري تحميل البيانات...
            </div>

          ) : filteredFoods.length === 0 ? (

            <div className="p-16 text-center">

              <Apple
                className="mx-auto text-slate-300"
                size={50}
              />

              <h3 className="mt-5 text-xl font-bold">
                لا توجد أصناف غذائية حتى الآن
              </h3>

              <p className="mt-2 text-slate-500">
                ابدأ بإضافة أول صنف إلى قاعدة البيانات.
              </p>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[1050px]">

                <thead className="bg-slate-50 text-sm text-slate-500">

                  <tr>

                    <th className="px-5 py-4 text-right">
                      الصنف
                    </th>

                    <th className="px-5 py-4 text-right">
                      الوزن الخام
                    </th>

                    <th className="px-5 py-4 text-right">
                      الوزن المطهي
                    </th>

                    <th className="px-5 py-4 text-right">
                      السعرات
                    </th>

                    <th className="px-5 py-4 text-right">
                      بروتين
                    </th>

                    <th className="px-5 py-4 text-right">
                      كارب
                    </th>

                    <th className="px-5 py-4 text-right">
                      دهون
                    </th>

                    <th className="px-5 py-4 text-right">
                      الحالة
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {filteredFoods.map((food) => (

                    <tr
                      key={food.id}
                      className="border-t border-slate-100 hover:bg-slate-50"
                    >

                      <td className="px-5 py-5">

                        <p className="font-bold text-slate-900">
                          {food.name_ar}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {food.name_en}
                        </p>

                      </td>

                      <td className="px-5 py-5">
                        {food.default_raw_weight_grams
                          ? `${food.default_raw_weight_grams} جم`
                          : "-"}
                      </td>

                      <td className="px-5 py-5">
                        {food.default_cooked_weight_grams
                          ? `${food.default_cooked_weight_grams} جم`
                          : "-"}
                      </td>

                      <td className="px-5 py-5 font-semibold">
                        {food.calories ?? 0}
                      </td>

                      <td className="px-5 py-5">
                        {food.protein ?? 0}g
                      </td>

                      <td className="px-5 py-5">
                        {food.carbs ?? 0}g
                      </td>

                      <td className="px-5 py-5">
                        {food.fat ?? 0}g
                      </td>

                      <td className="px-5 py-5">

                        <span
                          className={
                            food.is_active
                              ? "rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700"
                              : "rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500"
                          }
                        >
                          {food.is_active
                            ? "نشط"
                            : "غير نشط"}
                        </span>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </div>

      {/* ================================= */}
      {/* ADD FOOD MODAL */}
      {/* ================================= */}

      {showForm && (

        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/50 p-4">

          <div className="mx-auto my-8 max-w-5xl rounded-3xl bg-white shadow-2xl">

            {/* MODAL HEADER */}

            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-5">

              <div>

                <h2 className="text-2xl font-bold">
                  إضافة صنف غذائي
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  أدخل بيانات الصنف والقيم الغذائية
                  والحصص المنزلية.
                </p>

              </div>

              <button
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
                className="rounded-xl p-2 transition hover:bg-slate-100"
              >
                <X size={22} />
              </button>

            </div>

            {/* FORM */}

            <div className="space-y-8 p-6">

              {/* BASIC INFO */}

              <section>

                <SectionTitle
                  icon={<Apple size={20} />}
                  title="البيانات الأساسية"
                />

                <div className="mt-5 grid gap-4 md:grid-cols-2">

                  <Input
                    label="اسم الصنف بالعربي *"
                    value={nameAr}
                    onChange={setNameAr}
                    placeholder="مثال: بيض مسلوق"
                  />

                  <Input
                    label="اسم الصنف بالإنجليزية"
                    value={nameEn}
                    onChange={setNameEn}
                    placeholder="Example: Boiled Eggs"
                  />

                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-3">

                  <Select
                    label="التصنيف"
                    value={categoryId}
                    onChange={setCategoryId}
                  >
                    <option value="">
                      بدون تصنيف حاليًا
                    </option>

                    {categories.map((category) => (
                      <option
                        key={category.id}
                        value={category.id}
                      >
                        {category.name_ar}
                      </option>
                    ))}

                  </Select>

                  <Select
                    label="المجموعة الغذائية"
                    value={groupId}
                    onChange={setGroupId}
                  >
                    <option value="">
                      بدون مجموعة حاليًا
                    </option>

                    {foodGroups.map((group) => (
                      <option
                        key={group.id}
                        value={group.id}
                      >
                        {group.name_ar}
                      </option>
                    ))}

                  </Select>

                  <Select
                    label="مجموعة البدائل"
                    value={exchangeGroupId}
                    onChange={setExchangeGroupId}
                  >
                    <option value="">
                      بدون بديل حاليًا
                    </option>

                    {exchangeGroups.map((group) => (
                      <option
                        key={group.id}
                        value={group.id}
                      >
                        {group.name_ar}
                      </option>
                    ))}

                  </Select>

                </div>

              </section>

              {/* NUTRITION */}

              <section>

                <SectionTitle
                  icon={<Utensils size={20} />}
                  title="القيم الغذائية"
                />

                <p className="mt-2 text-sm text-slate-500">
                  أدخل القيم الغذائية لكل 100 جم من الصنف.
                </p>

                <div className="mt-5 grid gap-4 md:grid-cols-4">

                  <Input
                    label="السعرات"
                    value={calories}
                    onChange={setCalories}
                    type="number"
                    placeholder="0"
                  />

                  <Input
                    label="البروتين (جم)"
                    value={protein}
                    onChange={setProtein}
                    type="number"
                    placeholder="0"
                  />

                  <Input
                    label="الكربوهيدرات (جم)"
                    value={carbs}
                    onChange={setCarbs}
                    type="number"
                    placeholder="0"
                  />

                  <Input
                    label="الدهون (جم)"
                    value={fat}
                    onChange={setFat}
                    type="number"
                    placeholder="0"
                  />

                </div>

                <div className="mt-5">

                  <label className="mb-2 block text-sm font-bold">
                    أساس القيم الغذائية
                  </label>

                  <select
                    value={nutritionBasis}
                    onChange={(e) =>
                      setNutritionBasis(e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none"
                  >
                    <option value="raw">
                      القيم لكل 100 جم خام
                    </option>

                    <option value="cooked">
                      القيم لكل 100 جم مطهي
                    </option>

                    <option value="as_served">
                      القيم كما يُقدَّم الطعام
                    </option>

                  </select>

                </div>

              </section>

              {/* RAW / COOKED */}

              <section>

                <SectionTitle
                  icon={<Scale size={20} />}
                  title="الأوزان الخام والمطهية"
                />

                <label className="mt-5 flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 p-4">

                  <input
                    type="checkbox"
                    checked={supportsRawCooked}
                    onChange={(e) =>
                      setSupportsRawCooked(
                        e.target.checked
                      )
                    }
                    className="h-5 w-5"
                  />

                  <div>

                    <p className="font-bold">
                      الصنف يتغير وزنه بعد الطبخ
                    </p>

                    <p className="text-sm text-slate-500">
                      مثل الأرز والمكرونة واللحوم.
                    </p>

                  </div>

                </label>

                <div className="mt-5 grid gap-4 md:grid-cols-2">

                  <Input
                    label="الوزن الخام المرجعي (جم)"
                    value={rawWeight}
                    onChange={setRawWeight}
                    type="number"
                    placeholder="مثال: 100"
                  />

                  <Input
                    label="الوزن المطهي المقابل (جم)"
                    value={cookedWeight}
                    onChange={setCookedWeight}
                    type="number"
                    placeholder="مثال: 250"
                  />

                </div>

              </section>

              {/* PORTIONS */}

              <section>

                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

                  <SectionTitle
                    icon={<Scale size={20} />}
                    title="الحصص والقياسات المنزلية"
                  />

                  <button
                    onClick={addPortion}
                    type="button"
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold transition hover:bg-slate-50"
                  >
                    <Plus size={18} />

                    إضافة قياس
                  </button>

                </div>

                <p className="mt-2 text-sm text-slate-500">
                  مثال: 3 بيضات كبيرة = 150 جم،
                  أو 1 كوب = 200 جم.
                </p>

                <div className="mt-5 space-y-4">

                  {portions.map((portion, index) => (

                    <div
                      key={portion.id}
                      className="rounded-2xl border border-slate-200 p-4"
                    >

                      <div className="mb-4 flex items-center justify-between">

                        <p className="font-bold">
                          قياس رقم {index + 1}
                        </p>

                        {portions.length > 1 && (

                          <button
                            onClick={() =>
                              removePortion(portion.id)
                            }
                            className="text-sm font-bold text-red-500"
                          >
                            حذف
                          </button>

                        )}

                      </div>

                      <div className="grid gap-4 md:grid-cols-5">

                        <SmallInput
                          placeholder="الاسم بالعربي"
                          value={portion.portion_name_ar}
                          onChange={(value) =>
                            updatePortion(
                              portion.id,
                              "portion_name_ar",
                              value
                            )
                          }
                        />

                        <SmallInput
                          placeholder="الاسم بالإنجليزي"
                          value={portion.portion_name_en}
                          onChange={(value) =>
                            updatePortion(
                              portion.id,
                              "portion_name_en",
                              value
                            )
                          }
                        />

                        <SmallInput
                          placeholder="العدد"
                          type="number"
                          value={portion.quantity}
                          onChange={(value) =>
                            updatePortion(
                              portion.id,
                              "quantity",
                              value
                            )
                          }
                        />

                        <SmallInput
                          placeholder="الوزن بالجرام"
                          type="number"
                          value={portion.grams}
                          onChange={(value) =>
                            updatePortion(
                              portion.id,
                              "grams",
                              value
                            )
                          }
                        />

                        <select
                          value={portion.unit}
                          onChange={(e) =>
                            updatePortion(
                              portion.id,
                              "unit",
                              e.target.value
                            )
                          }
                          className="rounded-xl border border-slate-200 px-3 py-3 outline-none"
                        >
                          <option>قطعة</option>
                          <option>كوب</option>
                          <option>نصف كوب</option>
                          <option>ربع كوب</option>
                          <option>ملعقة كبيرة</option>
                          <option>ملعقة صغيرة</option>
                          <option>شريحة</option>
                          <option>رغيف</option>
                          <option>طبق</option>
                          <option>حصة</option>
                        </select>

                      </div>

                      <div className="mt-4 flex flex-wrap gap-5">

                        <label className="flex items-center gap-2 text-sm">

                          <input
                            type="checkbox"
                            checked={portion.is_default}
                            onChange={(e) =>
                              updatePortion(
                                portion.id,
                                "is_default",
                                e.target.checked
                              )
                            }
                          />

                          الحصة الافتراضية

                        </label>

                        <label className="flex items-center gap-2 text-sm">

                          <input
                            type="checkbox"
                            checked={
                              portion.is_visible_to_client
                            }
                            onChange={(e) =>
                              updatePortion(
                                portion.id,
                                "is_visible_to_client",
                                e.target.checked
                              )
                            }
                          />

                          تظهر للعميل

                        </label>

                      </div>

                    </div>

                  ))}

                </div>

              </section>

            </div>

            {/* FOOTER */}

            <div className="sticky bottom-0 flex flex-col-reverse gap-3 border-t bg-white p-5 md:flex-row md:justify-end">

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
                className="rounded-xl px-6 py-3 font-bold text-slate-600 hover:bg-slate-100"
              >
                إلغاء
              </button>

              <button
                onClick={handleSaveFood}
                disabled={saving}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
              >
                <Save size={19} />

                {saving
                  ? "جاري الحفظ..."
                  : "حفظ الصنف"}
              </button>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}


// =========================================
// COMPONENTS
// =========================================

function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">

      <p className="text-sm text-slate-500">
        {title}
      </p>

      <p className="mt-2 text-3xl font-bold text-slate-900">
        {value}
      </p>

    </div>
  );
}


function SectionTitle({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2 text-slate-900">

      <div className="text-blue-600">
        {icon}
      </div>

      <h3 className="text-lg font-bold">
        {title}
      </h3>

    </div>
  );
}


function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-bold">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500"
      />

    </div>
  );
}


function SmallInput({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      placeholder={placeholder}
      className="w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-blue-500"
    />
  );
}


function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-bold">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
      >
        {children}
      </select>

    </div>
  );
}