<script setup lang="ts">
/**
 * Schematische Karte der Euregio Aachen–Maastricht–Lüttich.
 * Die Geometrie stammt aus echten Koordinaten (vereinfachte equirektangulare Projektion,
 * x = (Länge − 5,45°) · 1000 · cos 50,8°, y = (51,12° − Breite) · 1000), ist aber bewusst vereinfacht.
 * Beim Laden zeichnen sich Wege und Flüsse einmal nach; Herzogenrath erscheint zuletzt.
 */
defineProps<{ label: string }>();

const places = [
  { name: 'Aachen', x: 400, y: 344, dx: 14, dy: 22, major: true },
  { name: 'Heinsberg', x: 409, y: 57, dx: 14, dy: 6 },
  { name: 'Würselen', x: 429, y: 301, dx: 12, dy: 4 },
  { name: 'Jülich', x: 576, y: 198, dx: 12, dy: 6 },
  { name: 'Düren', x: 653, y: 316, dx: -24, dy: 30, major: true },
  { name: 'Stolberg', x: 495, y: 349, dx: 12, dy: 20 },
  { name: 'Eupen', x: 370, y: 490, dx: 14, dy: 6 },
  { name: 'Monschau', x: 502, y: 564, dx: 14, dy: 6 },
  { name: 'Maastricht', x: 152, y: 269, dx: -36, dy: -14, major: true },
  { name: 'Lüttich', x: 76, y: 487, dx: -8, dy: 30, major: true },
] as const;

const contours = [
  'M300 640 C340 590 420 600 470 560 S600 520 700 560',
  'M350 640 C390 610 450 620 500 590 S610 560 700 600',
  'M250 640 C300 560 390 570 450 520 S590 470 700 500',
  'M200 640 C260 530 360 540 430 480 S580 420 700 440',
  'M420 640 C450 625 500 630 540 615 S640 600 700 625',
  'M20 210 C90 190 150 220 230 190 S330 120 420 130',
  'M20 120 C110 100 160 140 250 110 S360 40 430 50',
];
</script>

<template>
  <svg class="map" viewBox="20 0 700 640" role="img" :aria-label="label">
    <g class="map__contours">
      <path v-for="(d, i) in contours" :key="i" :d="d" />
    </g>

    <g class="map__water">
      <path class="draw" pathLength="1" d="M44 560 L76 487 L107 400 L152 269 L183 140 L221 0" />
      <path class="draw" pathLength="1" d="M502 564 L537 460 L613 380 L653 316 L576 198 L506 130 L423 40 L348 -30" />
    </g>

    <g class="map__borders">
      <path d="M361 366 L367 320 L392 270 L398 220 L367 160 L386 100 L455 20" />
      <path d="M361 366 L417 400 L449 460 L468 540 L518 620" />
      <path d="M361 366 L284 370 L190 360 L152 360 L120 320 L196 220" />
    </g>

    <g class="map__roads">
      <path class="draw" pathLength="1" d="M400 344 L316 400 L209 440 L76 487" />
      <path class="draw" pathLength="1" d="M400 344 L506 320 L653 316" />
      <path class="draw" pathLength="1" d="M400 344 L297 300 L152 269" />
      <path class="draw" pathLength="1" d="M400 344 L417 300 L407 250 L430 170 L409 57" />
    </g>

    <g class="map__reach">
      <circle cx="404" cy="300" r="118" />
      <text x="404" y="168" text-anchor="middle">vor Ort</text>
    </g>

    <g class="map__places">
      <g v-for="place in places" :key="place.name">
        <circle :cx="place.x" :cy="place.y" :r="place.major ? 6 : 4" />
        <text
          :x="place.x + place.dx"
          :y="place.y + place.dy"
          :class="{ 'is-major': place.major, 'is-minor': !place.major }"
        >
          {{ place.name }}
        </text>
      </g>
    </g>

    <g class="map__home">
      <circle class="map__halo" cx="407" cy="250" r="26" />
      <circle class="map__pin" cx="407" cy="250" r="10" />
      <text x="380" y="222">Herzogenrath</text>
    </g>

    <g class="map__countries" aria-hidden="true">
      <text x="150" y="560">Belgien</text>
      <text x="150" y="150">Niederlande</text>
      <text x="560" y="110">Deutschland</text>
    </g>
  </svg>
</template>

<style scoped>
.map {
  width: 100%;
  height: auto;
  overflow: visible;
  font-family: var(--font);
  /* Die Karte läuft weich aus, statt an einer Kante abzubrechen */
  mask-image: radial-gradient(closest-side, #000 78%, transparent 100%);
  mask-size: 120% 118%;
  mask-position: center;
  mask-repeat: no-repeat;
}

/* Beschriftungen bekommen einen Papierrand, damit Flüsse und Wege sie nicht durchkreuzen */
.map text {
  paint-order: stroke;
  stroke: var(--paper);
  stroke-width: 5px;
  stroke-linejoin: round;
}

.map__reach circle {
  fill: rgba(46, 94, 78, 0.06);
  stroke: var(--moss);
  stroke-width: 1.5;
}

.map__reach text {
  font-size: 14px;
  font-weight: 500;
  fill: var(--moss);
}

.map__contours path {
  fill: none;
  stroke: var(--contour);
  stroke-width: 1.2;
}

.map__water path {
  fill: none;
  stroke: var(--water);
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.map__borders path {
  fill: none;
  stroke: var(--moss);
  stroke-width: 1.5;
  stroke-dasharray: 3 7;
  opacity: 0.7;
}

.map__roads path {
  fill: none;
  stroke: var(--road);
  stroke-width: 3.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.map__places circle {
  fill: var(--forest);
}

.map__places text {
  font-size: 15px;
  fill: var(--text-soft);
}

.map__places text.is-major {
  font-size: 18px;
  font-weight: 500;
  fill: var(--forest);
}

.map__halo {
  fill: rgba(224, 122, 63, 0.18);
}

.map__pin {
  fill: var(--road);
  stroke: var(--paper);
  stroke-width: 3;
}

.map__home text {
  font-size: 20px;
  font-weight: 700;
  fill: var(--forest);
}

.map__countries text {
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  fill: var(--muted);
  opacity: 0.8;
}

@media (max-width: 40rem) {
  .map__places text.is-minor {
    display: none;
  }

  .map__places text.is-major,
  .map__reach text {
    font-size: 28px;
  }

  .map__home text {
    font-size: 32px;
  }

  .map__countries {
    display: none;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .draw {
    stroke-dasharray: 1;
    animation: draw 1.6s var(--ease-out) 0.2s backwards;
  }

  .map__roads .draw {
    animation-delay: 0.6s;
  }

  .map__home {
    animation: arrive 0.8s var(--ease-out) 1.6s backwards;
    transform-origin: 407px 250px;
  }

  @keyframes draw {
    from {
      stroke-dashoffset: 1;
    }
    to {
      stroke-dashoffset: 0;
    }
  }

  @keyframes arrive {
    from {
      opacity: 0;
      transform: scale(0.6);
    }
  }
}
</style>
