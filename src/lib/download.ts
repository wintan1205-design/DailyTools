/**
 * Mengunduh isi canvas sebagai file PNG (dipakai QR Code Generator dan Barcode Generator).
 * Gambar dibuat di browser, tidak ada yang dikirim ke server.
 * Mengembalikan false jika browser gagal membuat file.
 */
export async function downloadCanvasPng(canvas: HTMLCanvasElement, filename: string): Promise<boolean> {
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) return false
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
  // Beri waktu browser (terutama Safari iPhone) memulai unduhan sebelum alamat sementara dihapus.
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000)
  return true
}
