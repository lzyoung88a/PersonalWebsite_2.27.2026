"""Crop individual figures from portfolio spreads for the Mind-Adaptive Space page.

Spreads are 2993x2115. Coordinates below are defined on the 1000x707 downsampled
view and scaled up by 2993/1000.
"""

from PIL import Image
import os

SRC = 'public/img/projects'
DST = 'public/img/projects/mind-adaptive-space'
os.makedirs(DST, exist_ok=True)

S = 2993 / 1000  # scale factor from preview coords to original px


def crop(spread, name, x0, y0, x1, y1):
    img = Image.open(f'{SRC}/Portfolio_Zhengyang Li_0116(1)_{spread}.png')
    box = (int(x0 * S), int(y0 * S), int(x1 * S), int(y1 * S))
    out = img.crop(box)
    out.save(f'{DST}/{name}.png', optimize=True)
    print(f'{name}: {out.size}')


# --- Spread 03: intro / theory / devices / pipeline / testees ---
crop('03', 'intro-comic', 30, 50, 462, 198)
crop('03', 'cl-theory', 28, 205, 462, 530)
crop('03', 'devices', 488, 33, 985, 182)
crop('03', 'pipeline', 488, 193, 985, 378)
crop('03', 'testees', 488, 378, 985, 665)

# --- Spread 04: variables / eeg samples / test env / interaction ---
crop('04', 'four-variables', 25, 28, 495, 338)
crop('04', 'eeg-samples', 500, 25, 985, 378)
crop('04', 'test-env', 25, 395, 495, 668)
crop('04', 'interaction', 500, 385, 985, 668)

# --- Spread 05: data processing ---
crop('05', 'eeg-waveforms', 55, 40, 382, 668)
crop('05', 'cl-calculation', 643, 12, 985, 568)

# --- Spread 06: parametric modeling ---
crop('06', 'gh-nodes', 12, 45, 495, 648)
crop('06', 'parametric-grid', 498, 15, 985, 495)
crop('06', 'room-extremes', 498, 495, 985, 668)

# --- Spread 07: VR platform ---
crop('07', 'vr-low-load', 68, 50, 496, 648)
crop('07', 'vr-high-load', 500, 50, 925, 648)
