# Instruções de desenvolvimento

## Escopo

- Execute somente a etapa ou entrega pedida. Leia apenas a seção correspondente de [PLANO-ASTRO.md](PLANO-ASTRO.md) ou [ROADMAP.md](ROADMAP.md), os arquivos afetados e os guias pertinentes.
- Confira o estado do Git e os scripts antes de executar comandos. Preserve alterações locais e o que já funciona. Evite reformatações alheias à tarefa.
- Revise o diff. Não automatize commits, tags ou publicações.

## Arquitetura

- Use Astro estático, TypeScript estrito, Tailwind 4 e HTML semântico. Adicione JavaScript apenas para interações que o exijam.
- Use PascalCase em componentes, pastas em minúsculas e `@/` para `src/`.
- Centralize dados públicos em `src/config/`. Para conteúdo editorial, use Content Collections com schemas e tipos derivados. Páginas consultam e ordenam dados. Seções recebem props tipadas.
- Reutilize componentes existentes. Use props para ajustes simples e variantes para estruturas distintas em `src/components/sections/<familia>/`. Compartilhe tipos, elementos e dados entre variantes. Evite abstrações especulativas e pastas vazias.
- Defina tokens semânticos de cor, tipografia e espaçamento em `@theme` de `src/styles/global.css`. Evite fixar valores de marca em componentes.
- Prefira recursos nativos e integrações oficiais compatíveis. Justifique novas dependências, use npm e preserve o lockfile. Evite atualizações gerais.

## Comandos e validação

- Para restaurar dependências, use `npm ci`. Inicie o servidor em segundo plano com `npm run dev -- --background` (`astro dev --background`). Gerencie com `npm run astro -- dev status`, `npm run astro -- dev logs` e `npm run astro -- dev stop`.
- Após mudar código, rode `npm run validate` (check, format:check e build). Se uma checagem interromper a sequência, execute as restantes separadamente, incluindo `npm run build`. Inspecione a saída com `npm run preview` quando necessário.
- Verifique os critérios da entrega. Para UI, teste responsividade, foco e teclado. Relate comandos, falhas anteriores e novas, limitações e pontos de revisão.

## Documentação

- Marque a etapa em `PLANO-ASTRO.md` só após validar os critérios. Registre pendências e decisões que afetem a v1.
- Mantenha em `ROADMAP.md` a referência à v1, prioridades futuras e ideias fora do escopo com benefício e condição para priorizar.
- Atualize `AGENTS.md` ao mudar convenções ou comandos e `README.md` ao mudar o uso ou a adaptação do starter. Evite duplicar decisões.
- Crie `CHANGELOG.md` na primeira mudança relevante para quem usa o starter. Registre apenas entregas implementadas em Unreleased e preserve o histórico por versão.

Antes de cada tarefa relacionada, consulte apenas os guias aplicáveis da [documentação do Astro](https://docs.astro.build/). Escolha entre [rotas e middleware](https://docs.astro.build/en/guides/routing/), [componentes Astro](https://docs.astro.build/en/basics/astro-components/), [frameworks](https://docs.astro.build/en/guides/framework-components/), [coleções](https://docs.astro.build/en/guides/content-collections/), [estilos e Tailwind](https://docs.astro.build/en/guides/styling/) e [idiomas](https://docs.astro.build/en/guides/internationalization/).
