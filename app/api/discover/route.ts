import { generateText } from "ai"
import { parseAIJSON } from "@/lib/parse-json"

export async function POST(request: Request) {
  try {
    const { niche, targetAuthority, targetRelevance } = await request.json()

    // Use AI to generate realistic prospect data based on the niche
    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      prompt: `Generate a JSON array of 5 realistic SEO prospect websites for the niche: "${niche}". 
      
      Each prospect should have:
      - domain: realistic domain name
      - authority: number between ${targetAuthority} and 100
      - relevance: decimal between ${targetRelevance} and 1.0
      - contactEmail: realistic contact email
      
      Return ONLY valid JSON array, no other text. Example format:
      [{"domain":"example.com","authority":45,"relevance":0.85,"contactEmail":"contact@example.com"}]`,
    })

    const prospects =
      parseAIJSON<Array<{ domain: string; authority: number; relevance: number; contactEmail: string }>>(text)

    // Calculate scores based on authority and relevance
    const scoredProspects = prospects.map((p, idx) => ({
      id: idx + 1,
      ...p,
      status: "pending",
      score: Math.round((p.authority / 100) * 40 + p.relevance * 60),
    }))

    return Response.json(scoredProspects)
  } catch (error) {
    console.error("Discovery error:", error)
    return Response.json(
      { error: "Failed to discover prospects. Please ensure your Vercel account has AI Gateway credits enabled." },
      { status: 500 },
    )
  }
}
