import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(request) {
  try {
    const { topic, platform, postType, aiSource } = await request.json();
    if (!topic) return NextResponse.json({ error: "Missing topic" }, { status: 400 });

    const sebStyle = `You write LinkedIn/X posts in the style of Seb Johnson (@sebjohnson on LinkedIn) — a UK startup/fintech content creator known for:
- Data-led breakdowns with hard metrics (revenue, growth %, funding amounts)
- Short punchy sentences. Line breaks between every 1-2 sentences.
- CAPS for emphasis on key phrases (like "BREAKING:", "THE NUMBERS:", "HERE'S WHAT YOU NEED TO KNOW:")
- Heavy use of emojis as bullet points (🚀 ❌ ✅ 📊 💰 🔥 📉 📈)
- Bold contrarian takes backed by numbers
- Always tags relevant companies
- Ends with a hashtag block (#startups #fintech #growth etc.)
- Professional but punchy — no fluff, no generic advice
- The tone is: "I dug through the data so you don't have to"`;

    const platformGuide = platform === "linkedin"
      ? `Write a LinkedIn post (800-1500 characters). Use line breaks generously. Start with a hook line that stops scrolling. Use emojis as bullet markers. End with relevant hashtags.`
      : `Write an X/Twitter post (max 280 chars) OR a thread of 3-5 tweets (each max 280 chars). If thread, separate tweets with ---TWEET---. Punchy, data-driven.`;

    const typeGuides = {
      "data-breakdown": "Focus on specific numbers, percentages, revenue figures. Structure: HOOK → KEY METRIC → BREAKDOWN → TAKEAWAY.",
      "case-study": "Deep dive into one company. Structure: WHAT THEY DID → THE NUMBERS → WHY IT WORKED → THE LESSON.",
      "hot-take": "Start with a contrarian claim. Back it with 3-4 data points. Challenge conventional wisdom.",
      "thread": "Create a 4-5 part thread. Part 1: Hook. Parts 2-4: Evidence. Part 5: Takeaway.",
      "news-break": "Start with BREAKING: or JUST IN: followed by headline. Quick bullet points.",
    };

    const sourceContext = aiSource === "notebooklm" ? "NotebookLM (deep document analysis)" : aiSource === "chatgpt" ? "ChatGPT (versatile analysis)" : "Gemini (multi-source synthesis)";

    const systemPrompt = `${sebStyle}\n\n${platformGuide}\n\nPost type: ${typeGuides[postType] || typeGuides["data-breakdown"]}\n\nAI Source: ${sourceContext}\n\nReturn ONLY valid JSON (no markdown, no backticks):\n{"posts":[{"content":"post text with \\n for line breaks","hook":"first line","metrics_highlighted":["stat1","stat2"],"hashtags":["#tag1"],"companies_tagged":["Company1"],"estimated_engagement":"high","post_type":"${postType}","platform":"${platform}"}]}\n\nGenerate exactly 2 variations — one bolder, one more analytical.`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 3000,
      system: systemPrompt,
      messages: [{ role: "user", content: `Topic: ${topic}` }],
    });

    const text = message.content.filter(b => b.type === "text").map(b => b.text).join("");
    const clean = text.replace(/```json|```/g, "").trim();
    const result = JSON.parse(clean);

    return NextResponse.json(result);
  } catch (err) {
    console.error("Generation error:", err);
    return NextResponse.json({ error: "Failed to generate" }, { status: 500 });
  }
}
