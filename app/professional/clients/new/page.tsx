"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const steps = [
  "البيانات الأساسية",
  "القياسات والهدف",
  "التاريخ المرضي",
  "الأعراض والحساسية",
  "نمط الحياة",
  "العادات الغذائية",
  "التاريخ الغذائي",
  "24-Hour Recall",
  "مراجعة وحفظ",
];

export default function NewClientPage() {
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // =========================
  // BASIC CLIENT DATA
  // =========================

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [gender, setGender] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");

  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");

  // =========================
  // BODY & GOAL
  // =========================

  const [heightCm, setHeightCm] = useState("");
  const [weightKg, setWeightKg] = useState("");

  const [weight6MonthsAgo, setWeight6MonthsAgo] = useState("");
  const [waistCm, setWaistCm] = useState("");
  const [hipCm, setHipCm] = useState("");
  const [neckCm, setNeckCm] = useState("");

  const [bodyFat, setBodyFat] = useState("");
  const [muscleMass, setMuscleMass] = useState("");

  const [primaryGoal, setPrimaryGoal] = useState("");
  const [goalDescription, setGoalDescription] = useState("");

  const [targetWeight, setTargetWeight] = useState("");
  const [targetWeeks, setTargetWeeks] = useState("");

  const bmi = useMemo(() => {
    const height = Number(heightCm) / 100;
    const weight = Number(weightKg);

    if (!height || !weight) return null;

    return (weight / (height * height)).toFixed(1);
  }, [heightCm, weightKg]);

  const waistHipRatio = useMemo(() => {
    const waist = Number(waistCm);
    const hip = Number(hipCm);

    if (!waist || !hip) return null;

    return (waist / hip).toFixed(2);
  }, [waistCm, hipCm]);

  // =========================
  // MEDICAL HISTORY
  // =========================

  const [chronicDiseases, setChronicDiseases] = useState("");
  const [autoimmuneDiseases, setAutoimmuneDiseases] = useState("");
  const [medications, setMedications] = useState("");
  const [supplements, setSupplements] = useState("");
  const [previousSurgeries, setPreviousSurgeries] = useState("");

  const [familyObesity, setFamilyObesity] = useState(false);
  const [familyMedicalHistory, setFamilyMedicalHistory] =
    useState("");

  const [woundSkinNotes, setWoundSkinNotes] = useState("");
  const [bloodGlucoseNotes, setBloodGlucoseNotes] =
    useState("");

  // =========================
  // SYMPTOMS & ALLERGIES
  // =========================

  const [diarrhea, setDiarrhea] = useState(false);
  const [constipation, setConstipation] = useState(false);
  const [vomiting, setVomiting] = useState(false);
  const [anemia, setAnemia] = useState(false);
  const [acidReflux, setAcidReflux] = useState(false);

  const [headaches, setHeadaches] = useState(false);
  const [hairLoss, setHairLoss] = useState(false);
  const [fatigue, setFatigue] = useState(false);
  const [nailChanges, setNailChanges] = useState(false);

  const [symptomsNotes, setSymptomsNotes] = useState("");

  const [foodAllergy, setFoodAllergy] = useState(false);
  const [foodAllergyDetails, setFoodAllergyDetails] =
    useState("");

  const [lactoseIntolerance, setLactoseIntolerance] =
    useState(false);

  const [glutenIssue, setGlutenIssue] = useState(false);

  const [otherAllergies, setOtherAllergies] = useState("");

  const [restrictedFoods, setRestrictedFoods] = useState("");
  const [dislikedFoods, setDislikedFoods] = useState("");

  // =========================
  // LIFESTYLE
  // =========================

  const [smoker, setSmoker] = useState(false);

  const [physicalActivity, setPhysicalActivity] =
    useState("");

  const [trainingExperience, setTrainingExperience] =
    useState("");

  const [occupation, setOccupation] = useState("");
  const [sittingHours, setSittingHours] = useState("");

  const [sleepHours, setSleepHours] = useState("");
  const [insomnia, setInsomnia] = useState(false);
  const [sleepNotes, setSleepNotes] = useState("");

  const [stressLevel, setStressLevel] = useState("");
  const [stressNotes, setStressNotes] = useState("");

  // =========================
  // DIETARY HABITS
  // =========================

  const [waterCups, setWaterCups] = useState("");
  const [mealsPerDay, setMealsPerDay] = useState("");

  const [eatingOut, setEatingOut] = useState("");
  const [fastFood, setFastFood] = useState("");
  const [sugaryDrinks, setSugaryDrinks] = useState("");
  const [softDrinks, setSoftDrinks] = useState("");
  const [caffeine, setCaffeine] = useState("");

  const [meat, setMeat] = useState("");
  const [poultry, setPoultry] = useState("");
  const [fish, setFish] = useState("");
  const [eggs, setEggs] = useState("");

  const [sweets, setSweets] = useState("");
  const [chocolate, setChocolate] = useState("");
  const [chips, setChips] = useState("");
  const [nuts, setNuts] = useState("");

  // =========================
  // DIET HISTORY
  // =========================

  const [previousDiet, setPreviousDiet] = useState(false);
  const [previousDietCount, setPreviousDietCount] =
    useState("");

  const [vegetarian, setVegetarian] = useState(false);
  const [vegan, setVegan] = useState(false);
  const [ketogenic, setKetogenic] = useState(false);
  const [intermittentFasting, setIntermittentFasting] =
    useState(false);
  const [lowCarb, setLowCarb] = useState(false);

  const [otherDietPattern, setOtherDietPattern] =
    useState("");

  const [dietSuccesses, setDietSuccesses] = useState("");
  const [dietDifficulties, setDietDifficulties] =
    useState("");

  const [therapeuticGoals, setTherapeuticGoals] =
    useState("");

  const [nutritionConcerns, setNutritionConcerns] =
    useState("");

  // =========================
  // 24-HOUR RECALL
  // =========================

  const [wakeUpTime, setWakeUpTime] = useState("");

  const [breakfastTime, setBreakfastTime] = useState("");
  const [breakfastFood, setBreakfastFood] = useState("");

  const [snack1Time, setSnack1Time] = useState("");
  const [snack1Food, setSnack1Food] = useState("");

  const [lunchTime, setLunchTime] = useState("");
  const [lunchFood, setLunchFood] = useState("");

  const [snack2Time, setSnack2Time] = useState("");
  const [snack2Food, setSnack2Food] = useState("");

  const [dinnerTime, setDinnerTime] = useState("");
  const [dinnerFood, setDinnerFood] = useState("");

  const [preSleepTime, setPreSleepTime] = useState("");
  const [preSleepFood, setPreSleepFood] = useState("");

  const [dailyBeverages, setDailyBeverages] = useState("");

  // =========================
  // SAVE
  // =========================

  async function handleSave() {
    if (!fullName.trim()) {
      setMessage("من فضلك أدخل اسم العميل.");
      setStep(0);
      return;
    }

    setLoading(true);
    setMessage("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { data: client, error: clientError } = await supabase
      .from("clients")
      .insert({
        professional_id: user.id,
        full_name: fullName,
        email: email || null,
        phone: phone || null,
        gender: gender || null,
        date_of_birth: dateOfBirth || null,
        country: country || null,
        city: city || null,
        goal: primaryGoal || null,
        height_cm: heightCm ? Number(heightCm) : null,
        weight_kg: weightKg ? Number(weightKg) : null,
      })
      .select()
      .single();

    if (clientError || !client) {
      setMessage(clientError?.message || "حدث خطأ أثناء حفظ العميل.");
      setLoading(false);
      return;
    }

    const { error: assessmentError } = await supabase
      .from("client_assessments")
      .insert({
        client_id: client.id,
        professional_id: user.id,

        weight_6_months_ago: weight6MonthsAgo
          ? Number(weight6MonthsAgo)
          : null,

        waist_cm: waistCm ? Number(waistCm) : null,
        hip_cm: hipCm ? Number(hipCm) : null,
        neck_cm: neckCm ? Number(neckCm) : null,

        body_fat_percentage: bodyFat
          ? Number(bodyFat)
          : null,

        muscle_mass_kg: muscleMass
          ? Number(muscleMass)
          : null,

        target_weight_kg: targetWeight
          ? Number(targetWeight)
          : null,

        primary_goal: primaryGoal || null,
        goal_description: goalDescription || null,

        target_timeframe_weeks: targetWeeks
          ? Number(targetWeeks)
          : null,

        chronic_diseases: chronicDiseases || null,
        autoimmune_diseases: autoimmuneDiseases || null,
        current_medications: medications || null,
        vitamins_supplements: supplements || null,
        previous_surgeries: previousSurgeries || null,

        wound_healing_skin_notes:
          woundSkinNotes || null,

        blood_glucose_control_notes:
          bloodGlucoseNotes || null,

        family_obesity_history: familyObesity,
        family_medical_history:
          familyMedicalHistory || null,

        diarrhea,
        constipation,
        vomiting,
        anemia,
        acid_reflux: acidReflux,

        headaches,
        hair_loss: hairLoss,
        fatigue,
        nail_changes: nailChanges,

        symptoms_notes: symptomsNotes || null,

        food_allergy: foodAllergy,
        food_allergy_details:
          foodAllergyDetails || null,

        lactose_intolerance: lactoseIntolerance,
        gluten_issue: glutenIssue,
        other_allergies: otherAllergies || null,

        medically_restricted_foods:
          restrictedFoods || null,

        disliked_foods: dislikedFoods || null,

        smoker,

        physical_activity_notes:
          physicalActivity || null,

        training_experience:
          trainingExperience || null,

        occupation: occupation || null,

        daily_sitting_hours: sittingHours
          ? Number(sittingHours)
          : null,

        sleep_hours: sleepHours
          ? Number(sleepHours)
          : null,

        insomnia,
        sleep_notes: sleepNotes || null,

        stress_level: stressLevel || null,
        stress_notes: stressNotes || null,

        water_cups_per_day: waterCups
          ? Number(waterCups)
          : null,

        meals_per_day: mealsPerDay
          ? Number(mealsPerDay)
          : null,

        eating_out_frequency: eatingOut || null,
        fast_food_frequency: fastFood || null,

        sugary_drinks_frequency:
          sugaryDrinks || null,

        soft_drinks_frequency:
          softDrinks || null,

        caffeine_servings_per_day: caffeine
          ? Number(caffeine)
          : null,

        meat_servings_week: meat
          ? Number(meat)
          : null,

        poultry_servings_week: poultry
          ? Number(poultry)
          : null,

        fish_servings_week: fish
          ? Number(fish)
          : null,

        eggs_servings_week: eggs
          ? Number(eggs)
          : null,

        sweets_servings_week: sweets
          ? Number(sweets)
          : null,

        chocolate_servings_week: chocolate
          ? Number(chocolate)
          : null,

        chips_servings_week: chips
          ? Number(chips)
          : null,

        nuts_servings_week: nuts
          ? Number(nuts)
          : null,

        previous_diet: previousDiet,

        previous_diet_count: previousDietCount
          ? Number(previousDietCount)
          : null,

        vegetarian,
        vegan,
        ketogenic,
        intermittent_fasting: intermittentFasting,
        low_carb: lowCarb,

        other_diet_pattern:
          otherDietPattern || null,

        previous_diet_successes:
          dietSuccesses || null,

        previous_diet_difficulties:
          dietDifficulties || null,

        therapeutic_nutrition_goals:
          therapeuticGoals || null,

        nutrition_concerns:
          nutritionConcerns || null,

        wake_up_time: wakeUpTime || null,

        breakfast_time: breakfastTime || null,
        breakfast_food: breakfastFood || null,

        snack_1_time: snack1Time || null,
        snack_1_food: snack1Food || null,

        lunch_time: lunchTime || null,
        lunch_food: lunchFood || null,

        snack_2_time: snack2Time || null,
        snack_2_food: snack2Food || null,

        dinner_time: dinnerTime || null,
        dinner_food: dinnerFood || null,

        pre_sleep_time: preSleepTime || null,
        pre_sleep_food: preSleepFood || null,

        daily_beverages: dailyBeverages || null,
      });

    if (assessmentError) {
      setMessage(
        "تم إنشاء العميل لكن حدث خطأ أثناء حفظ الـ Assessment: " +
          assessmentError.message
      );

      setLoading(false);
      return;
    }

    router.push("/professional/clients");
  }

  function nextStep() {
    setMessage("");
    setStep((current) =>
      Math.min(current + 1, steps.length - 1)
    );
  }

  function previousStep() {
    setMessage("");
    setStep((current) => Math.max(current - 1, 0));
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-950 text-white"
    >
      <header className="border-b border-white/10 bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <Link
            href="/professional/clients"
            className="text-sm text-slate-400 hover:text-white"
          >
            ← العودة للعملاء
          </Link>

          <h1 className="mt-2 text-2xl font-black">
            إضافة عميل جديد
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Assessment & Client Intake
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-8">
        {/* PROGRESS */}
        <div className="mb-8 rounded-2xl border border-white/10 bg-slate-900 p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-bold">
              الخطوة {step + 1} من {steps.length}
            </span>

            <span className="text-sm text-slate-400">
              {steps[step]}
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{
                width: `${
                  ((step + 1) / steps.length) * 100
                }%`,
              }}
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {steps.map((item, index) => (
              <button
                key={item}
                type="button"
                onClick={() => setStep(index)}
                className={`rounded-lg px-3 py-1.5 text-xs transition ${
                  index === step
                    ? "bg-blue-600 text-white"
                    : index < step
                    ? "bg-blue-500/15 text-blue-300"
                    : "bg-slate-800 text-slate-500"
                }`}
              >
                {index + 1}. {item}
              </button>
            ))}
          </div>
        </div>

        {/* FORM */}
        <div className="rounded-3xl border border-white/10 bg-slate-900 p-6 md:p-8">
          {step === 0 && (
            <FormSection title="البيانات الأساسية">
              <Input
                label="الاسم بالكامل *"
                value={fullName}
                onChange={setFullName}
              />

              <Input
                label="رقم الهاتف"
                value={phone}
                onChange={setPhone}
              />

              <Input
                label="البريد الإلكتروني"
                type="email"
                value={email}
                onChange={setEmail}
              />

              <Select
                label="النوع"
                value={gender}
                onChange={setGender}
                options={[
                  ["", "اختر"],
                  ["male", "ذكر"],
                  ["female", "أنثى"],
                ]}
              />

              <Input
                label="تاريخ الميلاد"
                type="date"
                value={dateOfBirth}
                onChange={setDateOfBirth}
              />

              <Input
                label="الدولة"
                value={country}
                onChange={setCountry}
                placeholder="مثال: مصر"
              />

              <Input
                label="المدينة"
                value={city}
                onChange={setCity}
              />
            </FormSection>
          )}

          {step === 1 && (
            <FormSection title="القياسات والهدف">
              <Input
                label="الطول (سم)"
                type="number"
                value={heightCm}
                onChange={setHeightCm}
              />

              <Input
                label="الوزن الحالي (كجم)"
                type="number"
                value={weightKg}
                onChange={setWeightKg}
              />

              <CalculatedField
                label="BMI"
                value={bmi || "-"}
              />

              <Input
                label="الوزن قبل 6 أشهر (كجم)"
                type="number"
                value={weight6MonthsAgo}
                onChange={setWeight6MonthsAgo}
              />

              <Input
                label="محيط الخصر (سم)"
                type="number"
                value={waistCm}
                onChange={setWaistCm}
              />

              <Input
                label="محيط الأرداف (سم)"
                type="number"
                value={hipCm}
                onChange={setHipCm}
              />

              <CalculatedField
                label="Waist / Hip Ratio"
                value={waistHipRatio || "-"}
              />

              <Input
                label="محيط الرقبة (سم)"
                type="number"
                value={neckCm}
                onChange={setNeckCm}
              />

              <Input
                label="نسبة الدهون %"
                type="number"
                value={bodyFat}
                onChange={setBodyFat}
              />

              <Input
                label="الكتلة العضلية (كجم)"
                type="number"
                value={muscleMass}
                onChange={setMuscleMass}
              />

              <Select
                label="الهدف الأساسي"
                value={primaryGoal}
                onChange={setPrimaryGoal}
                options={[
                  ["", "اختر الهدف"],
                  ["weight_loss", "خسارة وزن"],
                  ["fat_loss", "خسارة دهون"],
                  ["weight_gain", "زيادة وزن"],
                  ["muscle_gain", "زيادة عضلات"],
                  ["maintenance", "تثبيت الوزن"],
                  ["health", "تحسين الصحة"],
                  ["digestive_health", "تحسين الجهاز الهضمي"],
                  ["sports_performance", "تحسين الأداء الرياضي"],
                  ["lifestyle", "تحسين نمط الحياة"],
                  ["other", "أخرى"],
                ]}
              />

              <Input
                label="الوزن المستهدف (كجم)"
                type="number"
                value={targetWeight}
                onChange={setTargetWeight}
              />

              <Input
                label="المدة المستهدفة (بالأسابيع)"
                type="number"
                value={targetWeeks}
                onChange={setTargetWeeks}
              />

              <TextArea
                label="وصف الهدف / هدف الزيارة"
                value={goalDescription}
                onChange={setGoalDescription}
              />
            </FormSection>
          )}

          {step === 2 && (
            <FormSection title="التاريخ المرضي">
              <TextArea
                label="الأمراض المزمنة"
                value={chronicDiseases}
                onChange={setChronicDiseases}
              />

              <TextArea
                label="الأمراض المناعية"
                value={autoimmuneDiseases}
                onChange={setAutoimmuneDiseases}
              />

              <TextArea
                label="الأدوية الحالية"
                value={medications}
                onChange={setMedications}
              />

              <TextArea
                label="الفيتامينات والمكملات"
                value={supplements}
                onChange={setSupplements}
              />

              <TextArea
                label="العمليات الجراحية السابقة"
                value={previousSurgeries}
                onChange={setPreviousSurgeries}
              />

              <TextArea
                label="التئام الجروح وطبيعة الجلد"
                value={woundSkinNotes}
                onChange={setWoundSkinNotes}
              />

              <TextArea
                label="طبيعة التحكم في منسوب السكر"
                value={bloodGlucoseNotes}
                onChange={setBloodGlucoseNotes}
              />

              <Checkbox
                label="هل يوجد تاريخ سمنة في العائلة؟"
                checked={familyObesity}
                onChange={setFamilyObesity}
              />

              <TextArea
                label="التاريخ المرضي للعائلة"
                value={familyMedicalHistory}
                onChange={setFamilyMedicalHistory}
              />
            </FormSection>
          )}

          {step === 3 && (
            <div className="space-y-8">
              <FormSection title="الأعراض">
                <Checkbox
                  label="إسهال"
                  checked={diarrhea}
                  onChange={setDiarrhea}
                />

                <Checkbox
                  label="إمساك"
                  checked={constipation}
                  onChange={setConstipation}
                />

                <Checkbox
                  label="قيء / ترجيع"
                  checked={vomiting}
                  onChange={setVomiting}
                />

                <Checkbox
                  label="أنيميا"
                  checked={anemia}
                  onChange={setAnemia}
                />

                <Checkbox
                  label="ارتجاع المريء"
                  checked={acidReflux}
                  onChange={setAcidReflux}
                />

                <Checkbox
                  label="صداع متكرر أو مستمر"
                  checked={headaches}
                  onChange={setHeadaches}
                />

                <Checkbox
                  label="تساقط الشعر أو تغير طبيعته"
                  checked={hairLoss}
                  onChange={setHairLoss}
                />

                <Checkbox
                  label="خمول أو إرهاق"
                  checked={fatigue}
                  onChange={setFatigue}
                />

                <Checkbox
                  label="تغير في طبيعة أو لون الأظافر"
                  checked={nailChanges}
                  onChange={setNailChanges}
                />

                <TextArea
                  label="ملاحظات إضافية على الأعراض"
                  value={symptomsNotes}
                  onChange={setSymptomsNotes}
                />
              </FormSection>

              <FormSection title="الحساسية وعدم التحمل">
                <Checkbox
                  label="حساسية طعام"
                  checked={foodAllergy}
                  onChange={setFoodAllergy}
                />

                <TextArea
                  label="تفاصيل حساسية الطعام"
                  value={foodAllergyDetails}
                  onChange={setFoodAllergyDetails}
                />

                <Checkbox
                  label="عدم تحمل اللاكتوز"
                  checked={lactoseIntolerance}
                  onChange={setLactoseIntolerance}
                />

                <Checkbox
                  label="مشكلة مرتبطة بالجلوتين"
                  checked={glutenIssue}
                  onChange={setGlutenIssue}
                />

                <TextArea
                  label="حساسيات أخرى"
                  value={otherAllergies}
                  onChange={setOtherAllergies}
                />

                <TextArea
                  label="أطعمة ممنوعة طبيًا"
                  value={restrictedFoods}
                  onChange={setRestrictedFoods}
                />

                <TextArea
                  label="أطعمة لا يفضلها العميل"
                  value={dislikedFoods}
                  onChange={setDislikedFoods}
                />
              </FormSection>
            </div>
          )}

          {step === 4 && (
            <FormSection title="نمط الحياة">
              <Checkbox
                label="مدخن"
                checked={smoker}
                onChange={setSmoker}
              />

              <TextArea
                label="طبيعة النشاط البدني"
                value={physicalActivity}
                onChange={setPhysicalActivity}
              />

              <TextArea
                label="الخبرة التدريبية"
                value={trainingExperience}
                onChange={setTrainingExperience}
              />

              <Input
                label="الوظيفة / طبيعة العمل"
                value={occupation}
                onChange={setOccupation}
              />

              <Input
                label="عدد ساعات الجلوس يوميًا"
                type="number"
                value={sittingHours}
                onChange={setSittingHours}
              />

              <Input
                label="عدد ساعات النوم"
                type="number"
                value={sleepHours}
                onChange={setSleepHours}
              />

              <Checkbox
                label="يعاني من الأرق"
                checked={insomnia}
                onChange={setInsomnia}
              />

              <TextArea
                label="ملاحظات عن النوم"
                value={sleepNotes}
                onChange={setSleepNotes}
              />

              <Select
                label="مستوى الضغط النفسي"
                value={stressLevel}
                onChange={setStressLevel}
                options={[
                  ["", "اختر"],
                  ["low", "منخفض"],
                  ["moderate", "متوسط"],
                  ["high", "مرتفع"],
                  ["very_high", "مرتفع جدًا"],
                ]}
              />

              <TextArea
                label="ملاحظات عن الضغط النفسي والتوتر"
                value={stressNotes}
                onChange={setStressNotes}
              />
            </FormSection>
          )}

          {step === 5 && (
            <FormSection title="العادات الغذائية">
              <Input
                label="عدد أكواب المياه يوميًا"
                type="number"
                value={waterCups}
                onChange={setWaterCups}
              />

              <Input
                label="عدد الوجبات يوميًا"
                type="number"
                value={mealsPerDay}
                onChange={setMealsPerDay}
              />

              <Select
                label="الأكل خارج المنزل"
                value={eatingOut}
                onChange={setEatingOut}
                options={[
                  ["", "اختر"],
                  ["rare", "نادرًا"],
                  ["1_2_week", "1-2 مرات أسبوعيًا"],
                  ["3_5_week", "3-5 مرات أسبوعيًا"],
                  ["daily", "يوميًا تقريبًا"],
                ]}
              />

              <Select
                label="الوجبات السريعة"
                value={fastFood}
                onChange={setFastFood}
                options={[
                  ["", "اختر"],
                  ["rare", "نادرًا"],
                  ["1_2_week", "1-2 مرات أسبوعيًا"],
                  ["3_5_week", "3-5 مرات أسبوعيًا"],
                  ["daily", "يوميًا تقريبًا"],
                ]}
              />

              <Select
                label="المشروبات المحلاة"
                value={sugaryDrinks}
                onChange={setSugaryDrinks}
                options={[
                  ["", "اختر"],
                  ["rare", "نادرًا"],
                  ["sometimes", "أحيانًا"],
                  ["often", "بشكل متكرر"],
                  ["daily", "يوميًا"],
                ]}
              />

              <Select
                label="المشروبات الغازية"
                value={softDrinks}
                onChange={setSoftDrinks}
                options={[
                  ["", "اختر"],
                  ["rare", "نادرًا"],
                  ["sometimes", "أحيانًا"],
                  ["often", "بشكل متكرر"],
                  ["daily", "يوميًا"],
                ]}
              />

              <Input
                label="عدد حصص الكافيين يوميًا"
                type="number"
                value={caffeine}
                onChange={setCaffeine}
              />

              <Input
                label="لحم: حصص أسبوعيًا"
                type="number"
                value={meat}
                onChange={setMeat}
              />

              <Input
                label="دواجن: حصص أسبوعيًا"
                type="number"
                value={poultry}
                onChange={setPoultry}
              />

              <Input
                label="سمك: حصص أسبوعيًا"
                type="number"
                value={fish}
                onChange={setFish}
              />

              <Input
                label="بيض: حصص أسبوعيًا"
                type="number"
                value={eggs}
                onChange={setEggs}
              />

              <Input
                label="حلويات: حصص أسبوعيًا"
                type="number"
                value={sweets}
                onChange={setSweets}
              />

              <Input
                label="شوكولاتة: حصص أسبوعيًا"
                type="number"
                value={chocolate}
                onChange={setChocolate}
              />

              <Input
                label="شيبسي / سناكس: حصص أسبوعيًا"
                type="number"
                value={chips}
                onChange={setChips}
              />

              <Input
                label="مكسرات: حصص أسبوعيًا"
                type="number"
                value={nuts}
                onChange={setNuts}
              />
            </FormSection>
          )}

          {step === 6 && (
            <FormSection title="التاريخ الغذائي السابق">
              <Checkbox
                label="سبق له اتباع نظام غذائي"
                checked={previousDiet}
                onChange={setPreviousDiet}
              />

              <Input
                label="كم مرة تقريبًا؟"
                type="number"
                value={previousDietCount}
                onChange={setPreviousDietCount}
              />

              <Checkbox
                label="Vegetarian"
                checked={vegetarian}
                onChange={setVegetarian}
              />

              <Checkbox
                label="Vegan"
                checked={vegan}
                onChange={setVegan}
              />

              <Checkbox
                label="Ketogenic"
                checked={ketogenic}
                onChange={setKetogenic}
              />

              <Checkbox
                label="Intermittent Fasting"
                checked={intermittentFasting}
                onChange={setIntermittentFasting}
              />

              <Checkbox
                label="Low Carb"
                checked={lowCarb}
                onChange={setLowCarb}
              />

              <TextArea
                label="نمط غذائي آخر"
                value={otherDietPattern}
                onChange={setOtherDietPattern}
              />

              <TextArea
                label="ما الذي نجح في الأنظمة السابقة؟"
                value={dietSuccesses}
                onChange={setDietSuccesses}
              />

              <TextArea
                label="ما الذي كان صعبًا أو سبب الفشل؟"
                value={dietDifficulties}
                onChange={setDietDifficulties}
              />

              <TextArea
                label="أهداف التغذية العلاجية"
                value={therapeuticGoals}
                onChange={setTherapeuticGoals}
              />

              <TextArea
                label="استفسارات أو مخاوف غذائية"
                value={nutritionConcerns}
                onChange={setNutritionConcerns}
              />
            </FormSection>
          )}

          {step === 7 && (
            <div className="space-y-8">
              <FormSection title="24-Hour Dietary Recall">
                <Input
                  label="وقت الاستيقاظ"
                  type="time"
                  value={wakeUpTime}
                  onChange={setWakeUpTime}
                />

                <Input
                  label="وقت الإفطار"
                  type="time"
                  value={breakfastTime}
                  onChange={setBreakfastTime}
                />

                <TextArea
                  label="ماذا أكل في الإفطار؟ مع الكميات"
                  value={breakfastFood}
                  onChange={setBreakfastFood}
                />

                <Input
                  label="وقت Snack 1"
                  type="time"
                  value={snack1Time}
                  onChange={setSnack1Time}
                />

                <TextArea
                  label="Snack 1"
                  value={snack1Food}
                  onChange={setSnack1Food}
                />

                <Input
                  label="وقت الغداء"
                  type="time"
                  value={lunchTime}
                  onChange={setLunchTime}
                />

                <TextArea
                  label="الغداء مع الكميات"
                  value={lunchFood}
                  onChange={setLunchFood}
                />

                <Input
                  label="وقت Snack 2"
                  type="time"
                  value={snack2Time}
                  onChange={setSnack2Time}
                />

                <TextArea
                  label="Snack 2"
                  value={snack2Food}
                  onChange={setSnack2Food}
                />

                <Input
                  label="وقت العشاء"
                  type="time"
                  value={dinnerTime}
                  onChange={setDinnerTime}
                />

                <TextArea
                  label="العشاء مع الكميات"
                  value={dinnerFood}
                  onChange={setDinnerFood}
                />

                <Input
                  label="وقت الأكل قبل النوم"
                  type="time"
                  value={preSleepTime}
                  onChange={setPreSleepTime}
                />

                <TextArea
                  label="ماذا يأكل قبل النوم؟"
                  value={preSleepFood}
                  onChange={setPreSleepFood}
                />

                <TextArea
                  label="مشروبات اليوم بالكامل"
                  value={dailyBeverages}
                  onChange={setDailyBeverages}
                />
              </FormSection>
            </div>
          )}

          {step === 8 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-black">
                مراجعة وحفظ
              </h2>

              <div className="grid gap-5 md:grid-cols-2">
                <ReviewCard
                  title="العميل"
                  items={[
                    ["الاسم", fullName || "-"],
                    ["الهاتف", phone || "-"],
                    ["البريد", email || "-"],
                    ["النوع", gender || "-"],
                    ["الدولة", country || "-"],
                  ]}
                />

                <ReviewCard
                  title="القياسات"
                  items={[
                    ["الطول", heightCm ? `${heightCm} سم` : "-"],
                    ["الوزن", weightKg ? `${weightKg} كجم` : "-"],
                    ["BMI", bmi || "-"],
                    ["الهدف", primaryGoal || "-"],
                  ]}
                />
              </div>

              <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5 text-sm text-slate-300">
                بعد الحفظ سيتم إنشاء ملف العميل وربط الـ Assessment به.
                ويمكنك لاحقًا تعديل البيانات وإضافة قياسات ومتابعات
                وخطط غذائية وبرامج تدريبية.
              </div>
            </div>
          )}

          {message && (
            <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
              {message}
            </div>
          )}

          {/* ACTIONS */}
          <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={previousStep}
              disabled={step === 0}
              className="rounded-xl border border-white/10 px-5 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              السابق
            </button>

            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={nextStep}
                className="rounded-xl bg-blue-600 px-6 py-3 font-bold hover:bg-blue-500"
              >
                التالي ←
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSave}
                disabled={loading}
                className="rounded-xl bg-green-600 px-6 py-3 font-bold hover:bg-green-500 disabled:opacity-50"
              >
                {loading ? "جارٍ الحفظ..." : "حفظ العميل"}
              </button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

// =========================
// REUSABLE COMPONENTS
// =========================

function FormSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="mb-6 text-xl font-black">
        {title}
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        {children}
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm text-slate-300">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 outline-none transition placeholder:text-slate-600 focus:border-blue-500"
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="md:col-span-2">
      <label className="mb-2 block text-sm text-slate-300">
        {label}
      </label>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 outline-none transition focus:border-blue-500"
      />
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: [string, string][];
}) {
  return (
    <div>
      <label className="mb-2 block text-sm text-slate-300">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
      >
        {options.map(([optionValue, labelText]) => (
          <option
            key={optionValue}
            value={optionValue}
          >
            {labelText}
          </option>
        ))}
      </select>
    </div>
  );
}

function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-slate-950 p-4 transition hover:border-blue-500/40">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4"
      />

      <span className="text-sm">
        {label}
      </span>
    </label>
  );
}

function CalculatedField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm text-slate-300">
        {label}
      </label>

      <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 px-4 py-3 font-bold text-blue-300">
        {value}
      </div>
    </div>
  );
}

function ReviewCard({
  title,
  items,
}: {
  title: string;
  items: [string, string][];
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950 p-5">
      <h3 className="mb-4 font-bold">
        {title}
      </h3>

      <div className="space-y-3 text-sm">
        {items.map(([label, value]) => (
          <div
            key={label}
            className="flex justify-between gap-4"
          >
            <span className="text-slate-500">
              {label}
            </span>

            <span>{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}