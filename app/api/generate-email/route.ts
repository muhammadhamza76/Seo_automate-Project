import { generateText } from "ai"
import { parseAIJSON } from "@/lib/parse-json"

export async function POST(request: Request) {
  try {
    const { prospect, campaign, tone = "professional" } = await request.json()

    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      prompt: `You are an expert SEO outreach specialist. Generate a compelling, personalized outreach email for a backlink collaboration.

PROSPECT INFORMATION:
- Domain: ${prospect.domain}
- Domain Authority: ${prospect.authority}
- Relevance Score: ${(prospect.relevance * 100).toFixed(0)}%

CAMPAIGN DETAILS:
- Target Niche: ${campaign.niche}
- Your Website: ${campaign.website}
- Your Linkable Asset: ${campaign.linkableAsset}
- Tone: ${tone}

REQUIREMENTS:
1. Subject line should be compelling and specific (not generic)
2. Opening should reference something specific about their site or content
3. Explain why your asset is valuable for their audience
4. Keep it concise (3-4 paragraphs max)
5. Include a clear call-to-action
6. Sound natural and personable, not robotic
7. Avoid being too salesy

Return ONLY valid JSON with exactly these fields:
{
  "subject": "subject line here",
  "body": "email body here"
}

Do not include any other text or markdown.`,
    })

    const email = parseAIJSON<{ subject: string; body: string }>(text)
    return Response.json(email)
  } catch (error) {
    console.error("Email generation error:", error)
    return Response.json(
      { error: "Failed to generate email. Please ensure your Vercel account has AI Gateway credits enabled." },
      { status: 500 },
    )
  }
}
