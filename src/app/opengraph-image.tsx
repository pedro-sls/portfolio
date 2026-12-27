import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

// Uma imagem para os dois idiomas: a descrição segue o texto dela, em inglês.
export const alt = `${profile.name}, Software Engineering Portfolio`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// Cores da identidade (docs/DECISIONS/0002-visual-identity.md). O gerador de
// imagem não lê o CSS da página, por isso elas se repetem aqui.
const ink = "#10264A";
const sea = "#00707A";
const cliff = "#C4432B";
const sun = "#FFC233";
const foam = "#F3FAF8";
const skyBands = ["#4FB8E8", "#86D0EE", "#C3E8F2"];

const stack = ["TypeScript", "Node.js", "NestJS", "Next.js", "Python", "n8n"];

// Anybody, a fonte dos títulos do site (licença OFL ao lado dos arquivos). O
// gerador só aceita instâncias estáticas, uma por peso.
const fontWeights = [
  { file: "Anybody-ExtraBold.ttf", weight: 800 },
  { file: "Anybody-Medium.ttf", weight: 500 },
] as const;

function loadFonts() {
  return Promise.all(
    fontWeights.map(async ({ file, weight }) => ({
      name: "Anybody",
      data: await readFile(join(process.cwd(), "src/assets/fonts", file)),
      weight,
      style: "normal" as const,
    })),
  );
}

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          position: "relative",
          width: "100%",
          height: "100%",
          color: ink,
          fontFamily: "Anybody",
          fontWeight: 500,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            height: "100%",
          }}
        >
          {skyBands.map((color) => (
            <div
              key={color}
              style={{ display: "flex", height: 150, background: color }}
            />
          ))}
          <div style={{ display: "flex", height: 180, background: sea }} />
        </div>

        <svg
          width={size.width}
          height={size.height}
          viewBox="0 0 1200 630"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <circle cx="1040" cy="130" r="72" fill={sun} />
          <path d="M760 630 L850 390 L930 360 L1200 330 L1200 630 Z" fill={cliff} />
          <path d="M850 390 L930 360 L1200 330 L1200 350 L935 380 Z" fill={ink} />
        </svg>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            position: "absolute",
            top: 72,
            left: 72,
            width: 780,
          }}
        >
          <div style={{ display: "flex", fontSize: 30 }}>
            Software Engineering Portfolio
          </div>
          <div style={{ display: "flex", marginTop: 16, fontSize: 104, fontWeight: 800, letterSpacing: -2 }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 30 }}>
            Web development, automation and integrations
          </div>
        </div>

        <div
          style={{
            display: "flex",
            position: "absolute",
            bottom: 56,
            left: 72,
            gap: 12,
          }}
        >
          {stack.map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                background: foam,
                padding: "10px 16px",
                border: `3px solid ${ink}`,
                borderRadius: 999,
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: await loadFonts() },
  );
}
