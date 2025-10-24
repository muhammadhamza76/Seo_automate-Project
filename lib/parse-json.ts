/**
 * Parse JSON from AI responses that may be wrapped in markdown code blocks
 */
export function parseAIJSON<T>(text: string): T {
  let jsonText = text.trim()

  const jsonMatch = jsonText.match(/```(?:json)?\s*([\s\S]*?)```/)
  if (jsonMatch) {
    jsonText = jsonMatch[1].trim()
  }

  return JSON.parse(jsonText)
}
