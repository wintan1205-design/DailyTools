/**
 * Angka acak yang aman secara kriptografis (Web Crypto API), untuk Password Generator dan UUID Generator.
 * Tidak memakai Math.random() karena hasilnya bisa ditebak.
 */

export type RandomFill = (bytes: Uint32Array) => Uint32Array

/** Sumber acak bawaan: crypto.getRandomValues (tersedia di semua browser modern dan Node 19+). */
export const cryptoFill: RandomFill = (bytes) => globalThis.crypto.getRandomValues(bytes)

/**
 * Bilangan bulat acak 0 ≤ n < max tanpa bias (rejection sampling):
 * angka di atas kelipatan terbesar dari max dibuang, agar setiap hasil punya peluang yang sama persis.
 */
export function randomInt(max: number, fill: RandomFill = cryptoFill): number {
  if (!Number.isInteger(max) || max <= 0 || max > 2 ** 32) throw new RangeError('max harus 1 sampai 2^32')
  const limit = Math.floor(2 ** 32 / max) * max
  const buf = new Uint32Array(1)
  for (;;) {
    fill(buf)
    if (buf[0] < limit) return buf[0] % max
  }
}

/** Mengacak urutan array (Fisher–Yates) dengan sumber acak aman. Mengembalikan array yang sama. */
export function secureShuffle<T>(items: T[], fill: RandomFill = cryptoFill): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const j = randomInt(i + 1, fill)
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}
