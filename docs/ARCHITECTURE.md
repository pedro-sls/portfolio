# Arquitetura

## Visão geral

O portfólio é um site de uma página ("/"), em português e inglês, mais um painel
privado em `/vault`. Usa Next.js com App Router, TypeScript estrito e deploy na
Vercel. A identidade visual e o movimento estão em
[0002-visual-identity.md](DECISIONS/0002-visual-identity.md).

```mermaid
flowchart LR
  page["app/page.tsx (servidor)"] --> data["data: textos e fatos"]
  page --> server["lib/locale (IO)"]
  home --> github["lib/github (IO), só em LatestCode"]
  page --> home["components/home"]
  home --> data
  home -->|depois de abrir| weather["app/api/weather"]
  weather --> meteo["lib/open-meteo (IO)"]
  weather --> pure
  home --> pure["lib pura: day, weather, visitor, budget, reservation, flow, juggle, format, i18n, text"]
  vault["app/vault e app/api"] --> private["lib/vault-auth e lib/featured-projects"]
  private --> github
```

Regras de dependência:

- A lógica pura não importa React, Next.js, `data` nem componentes, e não lê
  relógio, DOM ou rede. Exceção: `getLocalHour` usa a hora atual quando não
  recebe uma data.
- Componentes cliente nunca importam valores de `lib/locale.ts` ou
  `lib/github.ts`, que são de servidor. O tipo `Locale` vem de `lib/i18n.ts`.
- A página não importa nada do painel, e o painel não importa nada da página.

## Estrutura

```txt
src/
  app/
    page.tsx                  escolhe o idioma e ordena as seções
    layout.tsx                html, metadados, viewport e fontes globais
    fonts.ts                  carregamento das fontes
    globals.css               Tailwind, cores da identidade e estilos de base
    opengraph-image.tsx       imagem de compartilhamento
    robots.ts, sitemap.ts
    vault/layout.tsx          fundo escuro e viewport próprios do painel
    api/weather/              clima de João Pessoa e de quem visita
    vault/page.tsx, api/      painel privado
  assets/fonts/               Anybody estática (e licença OFL) para a imagem
  components/
    home/
      ui.module.css           botão, link e medidas comuns às seções
      demo.module.css         moldura das demonstrações
      motion.ts               preferência de movimento reduzido
      Hero.tsx                guarda a hora escolhida e compõe o topo
      HeroTitle.tsx           título na fonte variável
      use-letter-wave.ts      onda nas letras do título, direto no DOM
      SkyScene.tsx            céu, sol ou lua, mar e jangada
      Cliff.tsx               falésia, farol e coqueiros
      Waves.tsx               faixa de ondas reutilizável
      HourControl.tsx         controle acessível da hora e troca de céu
      use-weather.ts          busca o clima depois que a página abre
      Flow.tsx                mede a área e monta o fluxo
      FlowNode.tsx            um bloco: link ou botão
      FlowWires.tsx           ligações e pacotes de dados
      use-flow-run.ts         execução do fluxo: estados, cancelamento, repetição
      use-node-drag.ts        arraste por ponteiro e teclado
      Thread.tsx              trecho do fio de uma seção
      use-thread-tip.ts       revela o fio conforme a rolagem
      Projects.tsx            lista de projetos e a demonstração de cada um
      SaldoDemo.tsx, AtlasDemo.tsx, SiraDemo.tsx
      use-demo-intro.ts       apresentação única, que para na interação
      use-in-view.ts          informa se o elemento está na tela
      About.tsx               história do Pedro, com a foto na praia
      BeachBall.tsx           bola de embaixadinhas e placar
      use-juggle.ts           quadro a quadro da bola e estado do placar
      Experience.tsx, Course.tsx, ToolMap.tsx, Contact.tsx
      LatestCode.tsx          último envio ao GitHub, carregado depois da página
    SecretAvatar.tsx          foto que abre o painel com 10 cliques
    VaultDashboard.tsx, VaultLogin.tsx
  data/
    copy/pt.ts                textos em português; define o tipo Copy
    copy/en.ts                textos em inglês, obrigados a seguir Copy
    copy/index.ts             escolhe os textos pelo idioma
    portfolio.ts              fatos sem idioma: ids, links, cargos, ferramentas
    profile.ts                nome, foto, e-mail e redes
    site.ts                   metadados e URL pública
    projects.ts               padrões do painel (não é a lista da página)
  lib/
    i18n.ts                   Locale, códigos de idioma e leitura do cabeçalho
    locale.ts                 idioma da requisição (servidor)
    day.ts                    hora local, momento do dia, posição do sol e da lua
    weather.ts                tipos de tempo e leitura do código WMO
    visitor.ts                lugar aproximado, pelos cabeçalhos da Vercel
    open-meteo.ts             cliente do Open-Meteo (servidor)
    budget.ts                 gasto diário
    reservation.ts            conflito e horário de funcionamento
    flow.ts                   grafo, posições e caminhos do fluxo e do fio
    juggle.ts                 física da bola
    format.ts                 moeda e data por idioma
    text.ts                   preenche marcadores dos textos
    github.ts                 cliente do GitHub, com o último envio
    featured-projects.ts, vault-auth.ts   painel privado
    *.test.ts                 testes ao lado do módulo
  types/project.ts
vitest.config.mts
```

Cada componente com estilo próprio tem um `Nome.module.css` ao lado, exceto
`FlowNode` e `FlowWires`, que dividem `Flow.module.css`. Um arquivo novo só se
justifica por responsabilidade nova, não para completar a árvore.

`getFeaturedProjects` está sem consumidor desde a página nova. Ela é mantida de
propósito: o painel ainda grava os destaques, e removê-la ou religá-la é uma
decisão à parte.

## Contratos

### Hora do dia: `src/lib/day.ts`

```ts
export const dayMoments = ["dawn", "day", "dusk", "night"] as const;
export type DayMoment = (typeof dayMoments)[number];
export type CelestialBody = {
  kind: "sun" | "moon";
  progress: number; // 0 ao nascer, 1 ao se pôr
  altitude: number; // 0 no horizonte, 1 no ponto mais alto
};

/** Hora decimal em America/Fortaleza, de 0 até menos de 24. */
export function getLocalHour(now?: Date): number;
export function getDayMoment(hour: number): DayMoment;
export function getCelestialBody(hour: number): CelestialBody;
```

Limites: amanhecer `[5, 7)`, dia `[7, 16)`, entardecer `[16, 18)`, noite no
restante. O sol vai de 5 a 18 e a lua de 18 a 5, com
`altitude = sin(π × progress)`.

O servidor passa ao cliente somente `initialHour: number`. O momento e a posição
são sempre derivados dela. `Hero` inicia o estado com esse valor e não lê o
relógio ao hidratar, portanto o HTML inicial já tem o céu certo. O CSS escolhe
as faixas por `data-moment`.

### Clima: `src/app/api/weather/route.ts`

```ts
export type WeatherReport = {
  local: Weather | null;
  visitor: { city: string; weather: Weather; nearby: boolean } | null;
};
```

A cena abre com João Pessoa e recebe o clima depois, sem atrasar a página. O
botão troca para a hora do aparelho e o clima de quem visita; some quando a
pessoa já está na Grande João Pessoa (`nearby`) ou quando não há localização.

- A Vercel estima a cidade pela conexão (`x-vercel-ip-*`). A posição é
  arredondada para uma casa decimal, cerca de 11 km, antes de ir ao Open-Meteo.
  O portfólio não grava IP nem cidade. A resposta da rota é `private, no-store`;
  só o clima de cada posição arredondada fica em cache, por 15 minutos.
- Falha, demora acima de 3 segundos ou código desconhecido resultam em `null`, e
  a cena fica como sem clima.
- O Open-Meteo é gratuito para uso não comercial, sem anúncios nem assinatura, e
  exige o crédito com link ao lado do dado. O limite conta por IP, e os da
  Vercel são compartilhados, então recusas ocasionais são esperadas.
- Localmente os cabeçalhos não existem: aparece só o clima de João Pessoa.

### Demonstrações: `src/lib/budget.ts` e `src/lib/reservation.ts`

```ts
export type BudgetInput = {
  income: number;
  spent: number;
  bills: number;
  days: number;
};
export type DailyBudget = {
  free: number; // nunca negativo
  daily: number;
  shares: { spent: number; bills: number; free: number }; // 0 a 100
};
export function calculateDailyBudget(input: BudgetInput): DailyBudget;

export type Interval = { start: number; end: number }; // fim exclusivo
export function findConflict<T extends Interval>(
  request: Interval,
  bookings: readonly T[],
): T | undefined;
export function fitsOpeningHours(
  request: Interval,
  openingHours: Interval,
): boolean;
```

As porcentagens usam `max(income, spent + bills, 1)` como total. `days` menor
que 1 conta como 1.

### Fluxo e fio: `src/lib/flow.ts`

```ts
export type Point = { x: number; y: number };
export type Size = { width: number; height: number };
export type FlowLayout = "wide" | "narrow";
export const flowNodeIds = [
  "visit", "pedro", "choice",
  "projects", "experience", "course", "contact",
] as const;
export type FlowNodeId = (typeof flowNodeIds)[number];
export type FlowEdge = {
  id: `${FlowNodeId}-${FlowNodeId}`;
  from: FlowNodeId;
  to: FlowNodeId;
};

export const flowEdges: readonly FlowEdge[];
export const flowStages: readonly (readonly FlowNodeId[])[];
/** Frações de 0 a 1 da área do fluxo. */
export const flowPositions: Record<FlowLayout, Record<FlowNodeId, Point>>;

export function getFlowLayout(width: number): FlowLayout; // narrow abaixo de 820
export function clampPosition(position: Point): Point;
/** Recebe posições em fração e devolve o atributo "d" em pixels. */
export function getEdgePath(
  from: Point,
  to: Point,
  size: Size,
  layout: FlowLayout,
): string;
/** Trecho do fio em um viewBox 0 0 100 100, sempre descendo. */
export function getThreadPath(fromX: number, toX: number): string;
```

Os blocos são renderizados no servidor, posicionados por porcentagem em CSS nas
duas disposições. O CSS usa consulta de contêiner no mesmo limite de 820 px, e
não a largura da janela. As ligações são decorativas e aparecem após medir a
área. Assim, os links dos blocos existem sem JavaScript.

### Idioma, textos e formatos

```ts
// src/lib/i18n.ts
export type Locale = "en" | "pt";
export const languageTags: Record<Locale, "en-US" | "pt-BR">;
export function getHtmlLang(locale: Locale): "en" | "pt-BR";
export function parsePreferredLocale(acceptLanguage: string | null): Locale;

// src/lib/locale.ts (servidor)
export function getPreferredLocale(): Promise<Locale>;

// src/data/copy/pt.ts, en.ts e index.ts
export const pt = { /* textos */ };
export type Copy = typeof pt;
export const en: Copy = { /* textos */ };
export function getCopy(locale: Locale): Copy;

// src/lib/text.ts
export function fillTemplate(
  template: string,
  values: Record<string, string | number>,
): string;

// src/lib/format.ts
export function formatMoney(
  value: number,
  locale: Locale,
  fractionDigits?: number, // padrão 0, sempre em BRL
): string;
/** Dia e mês por extenso, em America/Fortaleza. */
export function formatDayMonth(isoDate: string, locale: Locale): string;
```

`pt` é declarado sem `as const`, para que o tipo exija as mesmas chaves e não as
mesmas frases. Chave faltando ou sobrando em `en` é erro de compilação. Coleções
ligadas a ids usam objeto com `satisfies Record<Id, ...>`, não lista paralela.
Listas de texto podem variar de tamanho sem erro do compilador, por isso
`src/lib/copy.test.ts` compara tamanhos e marcadores dos dois idiomas.

`Copy` contém somente dados serializáveis, sem funções, porque passa do servidor
para componentes cliente. Partes variáveis usam marcadores como `{start}`. Cada
componente recebe só a sua fatia, por exemplo `copy: Copy["contact"]`, para o
navegador não baixar os dois idiomas. Componentes que formatam valores recebem
também `locale`.

### Último envio: `src/lib/github.ts`

```ts
export type LastPush = { name: string; url: string; pushedAt: string }; // ISO 8601
export function getLastPush(username: string): Promise<LastPush | null>;
```

Reaproveita `requestGitHub`, com cache de 30 minutos e limite de 2 segundos.
Falha, demora, lista vazia ou data ausente resultam em `null`, e a página omite
a frase. As demais funções do arquivo mantêm o comportamento.

### Página, topo e fontes

```ts
// src/components/home/Hero.tsx
type HeroProps = { copy: Copy["hero"]; locale: Locale; initialHour: number };
// src/components/home/Contact.tsx
type ContactProps = { copy: Copy["contact"]; locale: Locale };
// src/app/fonts.ts
export const rootFontVariables: string;  // Geist e Anybody, usado em app/layout.tsx
```

## Decisões técnicas

- **Fio da página sem GSAP:** `use-thread-tip.ts` lê a rolagem, publica a ponta
  em variáveis CSS (`--tip`, `--tip-x`) e o CSS revela cada trecho por
  `clip-path`. Funciona sem depender de `animation-timeline`; sem JavaScript ou
  com movimento reduzido, o fio aparece inteiro.
- **Tempos do fluxo em um lugar só:** `flowTimings`, em `use-flow-run.ts`, vale
  para as esperas e, via variáveis CSS, para as animações.
- **CSS Modules na página, Tailwind no painel:** a cena, os estados por
  atributo e as animações ficam mais legíveis em CSS isolado por componente,
  enquanto reescrever o painel não traria ganho.
- **Vitest 4 em ambiente Node:** entende TypeScript e o atalho `@/` com
  configuração mínima e cobre a lógica pura sem simular navegador.
- **Conteúdo em TypeScript:** textos e fatos versionados em `src/data`, com o
  compilador conferindo os idiomas.

Condição para rever o GSAP: o fio precisar de uma sequência fixada na tela ou
sincronizada entre seções, o que um hook simples não resolve bem.

O trecho do fio não deve combinar `vector-effect: non-scaling-stroke` com
`pathLength`, pois o tracejado passa a ser medido em pixels da tela. Por isso a
revelação é por `clip-path`.

## Dependências

Gerar o `package-lock.json` por cima de um `node_modules` existente pode omitir
dependências opcionais de outras plataformas e quebrar o `npm ci`. Para
acrescentar ou atualizar pacotes, copie `package.json` e `package-lock.json`
para uma pasta vazia e rode:

```bash
npm install --package-lock-only <pacote>@<versão>
npm audit --package-lock-only
```

Copie os dois arquivos de volta e rode `npm ci` com o servidor local parado. O
Vitest 5 exige `@types/node` 22 ou superior; o projeto usa a versão 20.

## SEO e compartilhamento

Os metadados ficam em `src/data/site.ts` e são aplicados pelo
`generateMetadata` do layout principal. A URL pública usa esta prioridade:

1. `NEXT_PUBLIC_SITE_URL`, quando definida.
2. `VERCEL_URL`, quando o deploy estiver na Vercel.
3. `http://localhost:3000`, para desenvolvimento local.

O projeto também gera `opengraph-image`, `robots.txt` e `sitemap.xml`. A imagem
de compartilhamento é única para os dois idiomas e lê a fonte de
`src/assets/fonts/`.

## Internacionalização

A página escolhe o idioma pelo cabeçalho `Accept-Language`: `pt-*` recebe
português e os demais recebem inglês. Os dois idiomas dividem a mesma URL, então
buscadores tendem a indexar só o inglês. Se SEO nos dois idiomas for necessário,
a evolução natural são as rotas `/en` e `/pt`.

## Painel privado

`/vault` seleciona projetos em destaque, guardados no Redis. A foto da seção
sobre o Pedro abre o painel com 10 cliques. A seleção não alimenta mais a página
inicial, que apresenta projetos escolhidos no código. O painel depende de fundo
escuro, agora garantido por `src/app/vault/layout.tsx`.

## Qualidade

- Componentes pequenos, com responsabilidade clara, e nomes explícitos.
- Dados separados da interface e regras separadas do React.
- Requisitos de acessibilidade e movimento da decisão 0002.
- Testes obrigatórios: limites de cada momento do dia e virada da meia-noite,
  gasto maior que a receita, reservas encostadas sem conflito, caminhos do fluxo
  nas duas disposições, leitura do idioma, falha do GitHub e paridade dos textos.
- Tipos, lint, testes e build antes do merge.
