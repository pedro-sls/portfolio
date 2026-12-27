import styles from "./Cliff.module.css";

// Halo e miolo do facho. Passam muito da borda do desenho para sair da cena
// também em telas largas, sem mostrar onde terminam.
const beams = [
  "M180 50 L-1420 -90 L-1420 150 Z",
  "M180 50 L-1420 -20 L-1420 90 Z",
];

const fronds =
  "M0 0C-16 -18 -36 -16 -48 0 -30 -8 -14 -4 0 0ZM0 0C-6 -26 -24 -34 -44 -30 -24 -26 -10 -16 0 0ZM0 0C10 -24 30 -30 48 -20 28 -20 14 -12 0 0ZM0 0C18 -12 38 -6 46 12 30 0 16 -2 0 0Z";
const upperFrond = "M0 0C2 -20 12 -34 28 -40 18 -26 10 -14 0 0Z";

type PalmProps = {
  transform: string;
  trunk: string;
  crown: string;
  leaves: string;
};

function Palm({ transform, trunk, crown, leaves }: PalmProps) {
  return (
    <g transform={transform}>
      <path className={styles.trunk} d={trunk} />
      <g transform={crown}>
        <path className={styles.fronds} d={leaves} />
      </g>
    </g>
  );
}

/** Barreira do Cabo Branco, com o farol no alto. */
export function Cliff() {
  return (
    <svg
      className={styles.cliff}
      viewBox="0 0 600 340"
      preserveAspectRatio="xMaxYMax meet"
      aria-hidden="true"
    >
      <g className={styles.beam}>
        {beams.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <path
        className={styles.face}
        d="M0 340 46 292 74 286 104 214 138 196 160 138 214 122 300 128 352 104 436 108 484 76 556 82 600 66V340Z"
      />
      <path
        className={styles.gullies}
        d="M118 208 132 300 148 200ZM182 130 196 262 222 126ZM262 126 270 214 290 128ZM344 110 372 302 392 106ZM470 90 480 236 508 80ZM552 84 562 196 576 80Z"
      />
      <path
        className={styles.layer}
        d="M62 290 150 268 232 284 330 262 420 280 520 252 600 266V292L520 280 420 308 330 290 232 312 150 296 46 316Z"
      />
      <path
        className={styles.scrub}
        d="M150 146 160 132 186 122 214 112 240 124 268 116 300 122 326 108 352 98 380 108 410 98 436 102 462 86 484 68 512 78 536 68 556 76 580 60 600 58V84L556 96 484 92 436 124 352 120 300 144 214 138Z"
      />
      <path className={styles.sand} d="M0 340 46 310 180 322 330 306 470 322 600 308V340Z" />

      {/* Farol do Cabo Branco: torre com três aletas na base. */}
      <g>
        <path className={styles.fin} d="M172 126 141 130 176 94ZM188 126 219 130 184 94Z" />
        <path className={styles.tower} d="M167 126 175 56H185L193 126Z" />
        <path className={styles.fin} d="M180 92 171 130H189Z" />
        <path className={styles.lantern} d="M173 56V44L180 36 187 44V56Z" />
      </g>

      <Palm
        transform="translate(486 80)"
        trunk="M0 0C-2 -26 4 -48 14 -66"
        crown="translate(14 -66)"
        leaves={fronds + upperFrond}
      />
      <Palm
        transform="translate(546 76) scale(0.72)"
        trunk="M0 0C4 -24 0 -46 -10 -62"
        crown="translate(-10 -62)"
        leaves={fronds}
      />
    </svg>
  );
}
