import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { transcript } = await req.json();

    if (!transcript || typeof transcript !== "string") {
      return NextResponse.json({ error: "Transcript is required" }, { status: 400 });
    }

    const text = transcript.toLowerCase();

    // 1. Amount Extraction (Numbers, e.g. 18500 or 18,500 or "eighteen thousand")
    let amount: number | null = null;
    const numberMatch = text.match(/(\d[\d,]*)/);
    if (numberMatch) {
      const cleaned = numberMatch[1].replace(/,/g, "");
      const parsed = parseFloat(cleaned);
      if (!isNaN(parsed) && parsed > 0) {
        amount = parsed;
      }
    }

    // 2. Category Extraction
    let category = "OTHER";
    if (text.includes("fertilizer") || text.includes("urea") || text.includes("dap") || text.includes("khad")) {
      category = "FERTILIZER";
    } else if (text.includes("labor") || text.includes("labour") || text.includes("worker") || text.includes("mazdoori")) {
      category = "LABOR";
    } else if (text.includes("seed") || text.includes("seeds") || text.includes("beej")) {
      category = "SEEDS";
    } else if (text.includes("equipment") || text.includes("tractor") || text.includes("thresher") || text.includes("machinery")) {
      category = "EQUIPMENT";
    } else if (text.includes("pesticide") || text.includes("dawai") || text.includes("spray")) {
      category = "PESTICIDE";
    } else if (text.includes("irrigation") || text.includes("water") || text.includes("paani") || text.includes("pump")) {
      category = "IRRIGATION";
    } else if (text.includes("transport") || text.includes("mandi") || text.includes("freight")) {
      category = "TRANSPORT";
    }

    // 3. Crop Extraction
    let crop = "Rice";
    if (text.includes("wheat") || text.includes("gehun")) {
      crop = "Wheat";
    } else if (text.includes("rice") || text.includes("paddy") || text.includes("dhan")) {
      crop = "Rice";
    } else if (text.includes("cotton")) {
      crop = "Cotton";
    } else if (text.includes("maize") || text.includes("corn") || text.includes("makka")) {
      crop = "Maize";
    } else if (text.includes("sugarcane")) {
      crop = "Sugarcane";
    }

    // 4. Season Extraction
    let seasonType = "KHARIF";
    if (text.includes("rabi")) {
      seasonType = "RABI";
    } else if (text.includes("zaid")) {
      seasonType = "ZAID";
    } else if (text.includes("kharif")) {
      seasonType = "KHARIF";
    }

    return NextResponse.json({
      parsed: {
        amount: amount || 0,
        category,
        crop,
        seasonType,
        seasonYear: 2025,
        note: transcript,
      },
    });
  } catch (error) {
    console.error("Voice parse error:", error);
    return NextResponse.json({ error: "Failed to parse speech" }, { status: 500 });
  }
}
