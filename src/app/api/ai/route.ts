import type { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const prompt = body.prompt || 'default'

  // Example: return a dummy AI flow blueprint
  const flow = { id: 'flow-1', prompt, steps: [{ id: 's1', type: 'vision', params: {} }] }

  return new Response(JSON.stringify({ flow }), { status: 200 })
}
