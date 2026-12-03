import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

type Product = {
  name: string;
  category: string;
  price: string;
  description: string;
};

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type RequestPayload = {
  messages: ChatMessage[];
  catalog: Product[];
};

const validPayload = (v: any): v is RequestPayload =>
  v &&
  Array.isArray(v.messages) &&
  v.messages.length <= 20 &&
  Array.isArray(v.catalog) &&
  v.catalog.length <= 50 &&
  v.messages.every(
    (m: any) =>
      m &&
      ["user", "assistant"].includes(m.role) &&
      typeof m.content === "string" &&
      m.content.length <= 2000
  ) &&
  v.catalog.every(
    (p: any) =>
      p &&
      ["name", "category", "price", "description"].every(
        (k) => typeof p[k] === "string"
      )
  );

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!validPayload(body)) {
      return NextResponse.json(
        { error: "Invalid request" },
        { status: 400 }
      );
    }

    const { messages, catalog } = body;

    if (!process.env.OPENAI_API_KEY) {
      const q =
        messages[messages.length - 1]?.content.toLowerCase() || "";

      const picks = catalog
        .filter(
          (p: Product) =>
            q.includes(p.category.toLowerCase()) ||
            q.includes(p.name.toLowerCase()) ||
            q.includes("recommend") ||
            q.includes("suggest")
        )
        .slice(0, 3);

      const reply = picks.length
        ? `Here are a few options to explore:\n${picks
            .map(
              (p: Product) =>
                `• ${p.name} — ${p.price}. ${p.description}`
            )
            .join("\n")}\n\nTell me your budget or top priority and I can narrow this down.`
        : "I can help you compare features, set a budget, or find a category to explore. Tell me what you're shopping for and what matters most to you.";

      return NextResponse.json({ reply });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const completion = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      temperature: 0.5,
      max_tokens: 500,
      messages: [
        {
          role: "system",
          content: `You are ShopSense AI, a concise and honest shopping assistant. Use only the supplied catalogue for product facts and prices. Never invent stock, discounts, warranties or specifications. Ask a focused follow-up when budget or needs are unclear. Make trade-offs understandable. Catalogue:\n${JSON.stringify(
            catalog
          )}`,
        },
        ...messages.map((m: ChatMessage) => ({
          role: m.role,
          content: m.content,
        })),
      ],
    });

    return NextResponse.json({
      reply:
        completion.choices[0]?.message?.content ||
        "I couldn't find a useful answer. Try rephrasing your question.",
    });
  } catch (error) {
    console.error("Assistant API error", error);

    return NextResponse.json(
      { error: "Unable to process assistant request" },
      { status: 500 }
    );
  }
}
