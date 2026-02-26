export type Step = { id: string; type: string; params: Record<string, any> }
export type Flow = { id: string; prompt: string; steps: Step[] }
