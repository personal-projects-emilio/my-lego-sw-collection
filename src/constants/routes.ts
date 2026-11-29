import { boolean, number, object, string, union } from 'zod'

const textParam = union([string(), number()]).optional().catch(undefined)

const booleanParam = boolean().optional().catch(undefined)

export const filterSearchSchema = object({
  character: textParam,
  minifigId: textParam,
  off: textParam,
  owned: booleanParam,
  q: textParam,
  retired: booleanParam,
  setId: textParam,
  subtheme: textParam,
  tags: textParam,
  timeline: textParam,
})

export const addMinifigSearchSchema = object({
  duplicate: string().optional(),
})

export const addSetSearchSchema = object({
  duplicate: string().or(number()).optional(),
})
