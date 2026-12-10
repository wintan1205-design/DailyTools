import { CATEGORY_MAP } from '@/data/categories'
import type { Tool } from '@/data/tools'

/** Huruf kecil, tanpa aksen, dan spasi dirapikan. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9%/\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function scoreTool(tool: Tool, terms: string[], query: string): number {
  const name = normalize(tool.name)
  const desc = normalize(tool.description)
  const category = CATEGORY_MAP[tool.category]
  const cat = normalize(`${category.name} ${category.shortName}`)
  const keywords = tool.keywords.map(normalize)

  let score = 0
  if (name === query) score += 100
  else if (name.startsWith(query)) score += 60
  else if (name.includes(query)) score += 40

  for (const term of terms) {
    let matched = false
    if (name.split(' ').some((w) => w.startsWith(term))) { score += 12; matched = true }
    else if (name.includes(term)) { score += 8; matched = true }
    if (keywords.some((k) => k.includes(term))) { score += 6; matched = true }
    if (desc.includes(term)) { score += 3; matched = true }
    if (cat.includes(term)) { score += 2; matched = true }
    // Semua kata harus ditemukan di salah satu bagian.
    if (!matched) return 0
  }
  return score
}

/** Cari tools berdasarkan nama, deskripsi, kata kunci, dan kategori. */
export function searchTools(tools: Tool[], rawQuery: string, limit = 50): Tool[] {
  const query = normalize(rawQuery)
  if (!query) return []
  const terms = query.split(' ').filter(Boolean)
  return tools
    .map((tool) => ({ tool, score: scoreTool(tool, terms, query) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name, 'id'))
    .slice(0, limit)
    .map((r) => r.tool)
}
