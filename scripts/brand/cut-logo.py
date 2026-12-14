"""Memotong ikon SakuKira (monogram SK + busur skala) dari gambar logo pemilik dan menghapus latar cream.

Pakai: python3 scripts/brand/cut-logo.py scripts/brand/logo-sakukira-sumber.jpg scripts/brand/logo-sakukira-master.png
- Kotak potong mengikuti posisi ikon di gambar sumber (2576x1405); teks dan watermark di pojok tidak ikut.
- Latar: metode "color to alpha" terhadap warna kertas cream, hanya piksel yang lebih gelap dari kertas
  yang dipertahankan, lalu tekstur kertas tipis (< 13%) dibuang agar tepi bersih.
"""
import sys
from PIL import Image; import numpy as np
src=Image.open(sys.argv[1]); im=np.asarray(src).astype(float)
x0,x1,y0,y1=1033,1543,321,798
pad=16; side=max(x1-x0,y1-y0)+2*pad
L=int(round((x0+x1)/2-side/2)); T=int(round((y0+y1)/2-side/2))
crop=im[T:T+side, L:L+side]/255
border=np.concatenate([crop[:6].reshape(-1,3),crop[-6:].reshape(-1,3),crop[:,:6].reshape(-1,3),crop[:,-6:].reshape(-1,3)])
b=np.median(border,axis=0)
a=np.clip((b-crop)/b,0,1).max(axis=2)
alpha=np.clip((a-0.13)/0.5,0,1)          # paper texture -> 0, solid ink -> 1
au=np.maximum(a,0.2)[...,None]
fg=np.clip((crop-b)/au+b,0,1); fg=np.minimum(fg,crop)
solid=(alpha>=0.999)[...,None]
fg=np.where(solid,crop,fg)               # solid strokes keep original color
rgba=np.dstack([fg*255,alpha*255]).round().astype(np.uint8)
Image.fromarray(rgba,'RGBA').save(sys.argv[2])
print(side, b*255)
