# Portfólio

Portfólio pessoal de Pedro Sales: uma página, em português e inglês, que se
apresenta como um fluxo de automação sobre uma paisagem de João Pessoa. O céu
segue a hora local, um fio liga as seções conforme a rolagem e cada projeto tem
uma demonstração que dá para usar.

## Stack

- Next.js 16 com App Router e React 19.
- TypeScript estrito.
- CSS Modules na página e Tailwind CSS no painel privado.
- lucide-react para ícones.
- Vitest para a lógica pura.
- Deploy na Vercel.

Detalhes em [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) e na
[decisão de identidade visual](docs/DECISIONS/0002-visual-identity.md).

## Desenvolvimento local

Instale as dependências:

```bash
npm install
```

Copie o exemplo de ambiente se quiser validar metadados com uma URL própria:

```bash
cp .env.example .env.local
```

Execute o servidor de desenvolvimento:

```bash
npm run dev
```

Valide o projeto antes de abrir Pull Request:

```bash
npm run lint
npm test
npm run build
```

## Fluxo de branches

- `main`: versão estável e pronta para produção.
- `develop`: integração das próximas entregas.
- `feature/*`: desenvolvimento de novas funcionalidades.
- `fix/*`: correções pontuais.
- `hotfix/*`: correções urgentes a partir de produção.

Toda mudança relevante deve sair de uma branch de trabalho e passar por Pull
Request antes de entrar em `develop` ou `main`.

## Padrão de commits

O projeto segue Conventional Commits:

```txt
feat: adiciona nova funcionalidade
fix: corrige comportamento existente
docs: altera documentação
style: altera formatação/estilo sem mudar comportamento
refactor: melhora estrutura sem alterar comportamento
test: adiciona ou ajusta testes
chore: tarefas de manutenção
ci: altera pipelines e automações
build: altera build, dependências ou empacotamento
```

Exemplo:

```txt
feat: add hero section
```

## Links

- GitHub: https://github.com/pedro-sls
- LinkedIn: https://www.linkedin.com/in/pedro-sls/
- Instagram: https://www.instagram.com/eusales07
