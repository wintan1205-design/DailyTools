import { describe, expect, it } from 'vitest'
import { calculateFinalScore, MAX_COMPONENTS, sumWeights, validateComponentRows, weightStatus } from './calc'

describe('calculateFinalScore', () => {
  it('contoh di halaman: Tugas 85 (30%), UTS 78 (30%), UAS 90 (40%) → 84,90 (B)', () => {
    const r = calculateFinalScore([
      { name: 'Tugas', score: 85, weight: 30 },
      { name: 'UTS', score: 78, weight: 30 },
      { name: 'UAS', score: 90, weight: 40 },
    ])
    expect(r.finalScore).toBe(84.9)
    expect(r.lines.map((l) => l.contribution)).toEqual([25.5, 23.4, 36])
    expect(r).toMatchObject({ letter: 'B', weight: 3, predicate: 'Baik' })
  })

  it('contoh empat komponen → 77,00', () => {
    expect(
      calculateFinalScore([
        { name: 'Kehadiran', score: 100, weight: 10 },
        { name: 'Tugas', score: 80, weight: 20 },
        { name: 'UTS', score: 70, weight: 30 },
        { name: 'UAS', score: 75, weight: 40 },
      ]).finalScore,
    ).toBe(77)
  })

  it('nilai huruf di setiap batas skala umum', () => {
    const grade = (score: number) => calculateFinalScore([{ name: '', score, weight: 100 }]).letter
    expect(grade(100)).toBe('A')
    expect(grade(85)).toBe('A')
    expect(grade(84.99)).toBe('B')
    expect(grade(70)).toBe('B')
    expect(grade(69.99)).toBe('C')
    expect(grade(55)).toBe('C')
    expect(grade(54.99)).toBe('D')
    expect(grade(40)).toBe('D')
    expect(grade(39.99)).toBe('E')
    expect(grade(0)).toBe('E')
  })

  it('bobot desimal 33,333 + 33,333 + 33,334 diterima', () => {
    const r = calculateFinalScore([
      { name: '', score: 90, weight: 33.333 },
      { name: '', score: 90, weight: 33.333 },
      { name: '', score: 90, weight: 33.334 },
    ])
    expect(r.finalScore).toBe(90)
  })

  it('hasil dibatasi 0–100 walau total bobot 100,001', () => {
    const r = calculateFinalScore([
      { name: '', score: 100, weight: 50.001 },
      { name: '', score: 100, weight: 50 },
    ])
    expect(r.finalScore).toBe(100)
  })

  it('menolak total bobot bukan 100% dan angka tidak sah (pengaman)', () => {
    expect(() => calculateFinalScore([{ name: '', score: 80, weight: 90 }])).toThrow(RangeError)
    expect(() => calculateFinalScore([])).toThrow(RangeError)
    expect(() => calculateFinalScore([{ name: '', score: 101, weight: 100 }])).toThrow(RangeError)
    expect(() => calculateFinalScore([{ name: '', score: 80, weight: 0 }, { name: '', score: 80, weight: 100 }])).toThrow(RangeError)
    expect(() => calculateFinalScore([{ name: '', score: Number.NaN, weight: 100 }])).toThrow(RangeError)
    expect(() => calculateFinalScore(Array.from({ length: 16 }, () => ({ name: '', score: 80, weight: 6.25 })))).toThrow(RangeError)
  })

  it('15 komponen (batas maksimal)', () => {
    const list = Array.from({ length: MAX_COMPONENTS }, (_, i) => ({ name: '', score: 80, weight: i === 0 ? 16 : 6 }))
    const r = calculateFinalScore(list)
    expect(r.finalScore).toBe(80)
    expect(Number.isFinite(r.finalScore)).toBe(true)
  })
})

describe('sumWeights & weightStatus', () => {
  it('menjumlah bobot yang sah, mengabaikan kosong/tidak sah', () => {
    expect(sumWeights([{ weight: '30' }, { weight: '30,5' }, { weight: '' }, { weight: 'abc' }, null, {}])).toBe(60.5)
    expect(sumWeights(null)).toBe(0)
    expect(sumWeights(undefined)).toBe(0)
  })

  it('status kurang, lebih, dan pas (toleransi 0,001)', () => {
    expect(weightStatus(90)).toEqual({ ok: false, text: 'kurang 10% dari 100%' })
    expect(weightStatus(105)).toEqual({ ok: false, text: 'lebih 5% dari 100%' })
    expect(weightStatus(100).ok).toBe(true)
    expect(weightStatus(100.001).ok).toBe(true)
    expect(weightStatus(99.999).ok).toBe(true)
    expect(weightStatus(99.998).ok).toBe(false)
  })

  it('galat floating-point tidak menggagalkan total 100%', () => {
    expect(sumWeights([{ weight: '33,3' }, { weight: '33,3' }, { weight: '33,4' }])).toBe(100)
    expect(sumWeights([{ weight: '0.1' }, { weight: '0.2' }, { weight: '99.7' }])).toBe(100)
  })
})

describe('validateComponentRows', () => {
  it('input sah', () => {
    expect(
      validateComponentRows([
        { name: 'Tugas', score: '85', weight: '30' },
        { name: 'UTS', score: '78', weight: '30' },
        { name: 'UAS', score: '90', weight: '40' },
      ]),
    ).toEqual({
      ok: true,
      components: [
        { name: 'Tugas', score: 85, weight: 30 },
        { name: 'UTS', score: 78, weight: 30 },
        { name: 'UAS', score: 90, weight: 40 },
      ],
    })
  })

  it('total bobot kurang dari 100% memberi selisih yang jelas', () => {
    const r = validateComponentRows([
      { score: '80', weight: '30' },
      { score: '80', weight: '60' },
    ])
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.formError).toBe('Total bobot harus tepat 100%. Saat ini 90%, kurang 10% dari 100%.')
  })

  it('total bobot lebih dari 100% memberi selisih yang jelas', () => {
    const r = validateComponentRows([
      { score: '80', weight: '60' },
      { score: '80', weight: '50,5' },
    ])
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.formError).toMatch(/Saat ini 110,5%, lebih 10,5% dari 100%/)
  })

  it('kosong, null, undefined', () => {
    for (const v of [null, undefined, []]) {
      const r = validateComponentRows(v)
      expect(r.ok).toBe(false)
      if (!r.ok) expect(r.formError).toMatch(/minimal 1 komponen/)
    }
    const r = validateComponentRows([{ name: 'UTS' }, { score: null, weight: undefined }])
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.rowErrors[0].score).toBe('Masukkan Nilai "UTS".')
      expect(r.rowErrors[1].weight).toBe('Masukkan Bobot komponen 2.')
    }
  })

  it('nilai > 100, negatif, bobot 0, bobot > 100, bukan angka', () => {
    const r = validateComponentRows([
      { score: '100,01', weight: '0' },
      { score: '-5', weight: '100,5' },
      { score: 'delapan', weight: 'x' },
      { score: '85,555', weight: '33,3333' },
    ])
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.rowErrors[0].score).toMatch(/maksimal 100/)
      expect(r.rowErrors[0].weight).toMatch(/lebih dari 0%/)
      expect(r.rowErrors[1].score).toMatch(/negatif/)
      expect(r.rowErrors[1].weight).toMatch(/maksimal 100%/)
      expect(r.rowErrors[2].score).toMatch(/hanya boleh berisi angka/)
      expect(r.rowErrors[2].weight).toMatch(/hanya boleh berisi angka/)
      expect(r.rowErrors[3].score).toMatch(/2 angka/)
      expect(r.rowErrors[3].weight).toMatch(/3 angka/)
      expect(r.formError).toBeUndefined()
    }
  })

  it('lebih dari 15 komponen dan nama terlalu panjang', () => {
    const many = validateComponentRows(Array.from({ length: 16 }, () => ({ score: '80', weight: '6,25' })))
    expect(many.ok).toBe(false)
    if (!many.ok) expect(many.formError).toMatch(/Maksimal 15/)
    const long = validateComponentRows([{ name: 'x'.repeat(41), score: '80', weight: '100' }])
    expect(long.ok).toBe(false)
  })
})
