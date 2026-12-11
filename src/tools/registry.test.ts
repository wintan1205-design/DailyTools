import { describe, expect, it } from 'vitest'
import { TOOL_MAP, TOOLS } from '@/data/tools'
import { TOOL_PAGES } from './registry'

describe('registry halaman tools', () => {
  const pageSlugs = TOOL_PAGES.map((p) => p.content.slug)

  it('setiap halaman terdaftar di data tools', () => {
    for (const slug of pageSlugs) expect(TOOL_MAP[slug], slug).toBeDefined()
  })

  it('status "available" sama persis dengan halaman yang sudah dibuat (sisanya tetap Segera hadir)', () => {
    const available = TOOLS.filter((t) => t.status === 'available').map((t) => t.slug)
    expect(available.sort()).toEqual([...pageSlugs].sort())
  })

  it('tidak ada slug ganda', () => {
    expect(new Set(pageSlugs).size).toBe(pageSlugs.length)
  })

  it('setiap tools punya isi halaman lengkap dan unik', () => {
    const titles = new Set<string>()
    const descriptions = new Set<string>()
    for (const { content: c } of TOOL_PAGES) {
      expect(c.seoTitle.length, c.slug).toBeGreaterThan(10)
      expect(c.seoDescription.length, c.slug).toBeGreaterThanOrEqual(110)
      expect(c.seoDescription.length, c.slug).toBeLessThanOrEqual(165)
      expect(c.howTo.length, c.slug).toBeGreaterThanOrEqual(3)
      expect(c.examples.length, c.slug).toBeGreaterThanOrEqual(2)
      expect(c.faqs.length, c.slug).toBeGreaterThanOrEqual(3)
      expect(c.related.length, c.slug).toBeGreaterThanOrEqual(3)
      for (const r of c.related) {
        expect(TOOL_MAP[r], `${c.slug} → ${r}`).toBeDefined()
        expect(r).not.toBe(c.slug)
      }
      titles.add(c.seoTitle)
      descriptions.add(c.seoDescription)
    }
    expect(titles.size).toBe(TOOL_PAGES.length)
    expect(descriptions.size).toBe(TOOL_PAGES.length)
  })
})
