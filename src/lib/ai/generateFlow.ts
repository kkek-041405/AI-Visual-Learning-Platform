export type Flow = {
  id: string
  prompt: string
  steps: Array<{ id: string; type: string; params: Record<string, any> }>
}

export function generateFlow(prompt: string): Flow {
  return {
    id: `flow-${Date.now()}`,
    prompt,
    steps: [{ id: 's1', type: 'vision', params: { confidence: 0.9 } }],
  }
}
