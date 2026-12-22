#!/usr/bin/env python3
"""生成主屏幕图标：燕麦底色上九个地点，其中一个被大家选中（第 1 间“谢林点的形成”的画面），和其他几个 app 的图标同一风格。
用法：python3 tools/icons.py  → icons/apple-touch-icon.png（180）、icon-192.png、icon-512.png"""
import pathlib
from PIL import Image, ImageDraw

BG = (242, 237, 229)      # --bg 燕麦
INK = (126, 100, 71)      # --accent
S = 2048                  # 先画大图再缩小，边缘更平滑
out = pathlib.Path(__file__).resolve().parent.parent / 'icons'
out.mkdir(exist_ok=True)

img = Image.new('RGB', (S, S), BG)
d = ImageDraw.Draw(img)
u = S / 180               # 以 180 像素的设计稿为单位

def circle(x, y, r, **kw):
    d.ellipse([round((x - r) * u), round((y - r) * u), round((x + r) * u), round((y + r) * u)], **kw)

for row in range(3):
    for col in range(3):
        x, y = 48 + col * 42, 48 + row * 42
        if (row, col) == (1, 2):
            circle(x, y, 13, fill=INK)                                   # 被选中的地点
        else:
            circle(x, y, 8.5, outline=INK, width=round(4 * u))

for name, size in (('apple-touch-icon.png', 180), ('icon-192.png', 192), ('icon-512.png', 512)):
    img.resize((size, size), Image.LANCZOS).save(out / name, optimize=True)
    print(out / name)
