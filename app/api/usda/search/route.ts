import { NextRequest, NextResponse } from "next/server";

const USDA_BASE_URL = "https://api.nal.usda.gov/fdc/v1";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const query = searchParams.get("q")?.trim();

    if (!query) {
      return NextResponse.json(
        {
          success: false,
          error: "Search query is required",
          foods: [],
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.USDA_API_KEY;

    if (!apiKey) {
      console.error("USDA_API_KEY is missing");

      return NextResponse.json(
        {
          success: false,
          error: "USDA API key is not configured",
          foods: [],
        },
        { status: 500 }
      );
    }

    const url = new URL(`${USDA_BASE_URL}/foods/search`);

    url.searchParams.set("api_key", apiKey);
    url.searchParams.set("query", query);
    url.searchParams.set("pageSize", "20");

    const response = await fetch(url.toString(), {
      cache: "no-store",
    });

    if (!response.ok) {
      const errorText = await response.text();

      console.error("USDA API error:", errorText);

      return NextResponse.json(
        {
          success: false,
          error: "Failed to search USDA",
          foods: [],
        },
        { status: response.status }
      );
    }

    const data = await response.json();

    const foods = (data.foods || []).map((food: any) => {
      const nutrients = food.foodNutrients || [];

      const getNutrient = (names: string[]) => {
        const nutrient = nutrients.find((item: any) => {
          const name = (item.nutrientName || "")
            .toLowerCase()
            .trim();

          return names.some((target) =>
            name.includes(target.toLowerCase())
          );
        });

        return nutrient?.value ?? 0;
      };

      return {
        id: String(food.fdcId),
        source: "usda",

        name: food.description || "",
        brand: food.brandOwner || food.brandName || null,

        dataType: food.dataType || null,

        calories: getNutrient(["Energy"]),
        protein: getNutrient(["Protein"]),
        carbs: getNutrient([
          "Carbohydrate, by difference",
          "Carbohydrate",
        ]),
        fat: getNutrient([
          "Total lipid (fat)",
          "Total Fat",
        ]),

        servingSize: food.servingSize || 100,
        servingUnit: food.servingSizeUnit || "g",

        externalId: String(food.fdcId),
      };
    });

    return NextResponse.json({
      success: true,
      source: "usda",
      query,
      totalHits: data.totalHits || foods.length,
      foods,
    });
  } catch (error) {
    console.error("USDA search route error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
        foods: [],
      },
      { status: 500 }
    );
  }
}