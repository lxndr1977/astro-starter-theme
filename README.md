# Starter Theme

Base para sites institucionais estáticos em português com Astro, TypeScript e Tailwind CSS 4. A v1 está em desenvolvimento. Por enquanto, o build gera apenas a página inicial.

## Executar localmente

Use Node.js 22.23.4 ou superior e npm 9.6.5 ou superior. Na raiz de uma cópia nova do projeto, instale as versões do lockfile e inicie o servidor em segundo plano.

```sh
npm ci
npm run dev -- --background
```

Abra o endereço indicado pelo Astro, normalmente [localhost:4321](http://localhost:4321).

| Comando                       | Uso                                        |
| ----------------------------- | ------------------------------------------ |
| `npm run astro -- dev status` | Conferir o estado e o endereço do servidor |
| `npm run astro -- dev logs`   | Consultar os logs                          |
| `npm run astro -- dev stop`   | Encerrar o servidor em segundo plano       |

## Validar e visualizar

| Comando                | Uso                                                                                |
| ---------------------- | ---------------------------------------------------------------------------------- |
| `npm run check`        | Verificar tipos e diagnósticos do Astro                                            |
| `npm run format:check` | Conferir a formatação sem editar arquivos                                          |
| `npm run format`       | Reescrever os arquivos do projeto com Prettier                                     |
| `npm run build`        | Gerar o site estático em `dist/`                                                   |
| `npm run preview`      | Servir localmente o último build                                                   |
| `npm run validate`     | Executar `check`, `format:check` e `build` em sequência, parando na primeira falha |

## Configurar um cliente

Os dados de exemplo em `src/config/` são públicos. Substitua-os antes de publicar e mantenha credenciais e dados privados fora desses arquivos.

- Em `company.ts`, altere `name` uma vez para atualizar o nome fantasia, a razão social de exemplo e o SEO padrão. Ajuste a razão social separadamente se necessário. Revise CNPJ, endereço, horários, contatos e logotipo. O exemplo reutiliza o favicon.
- Em `phone` e `whatsapp`, informe primeiro os dígitos com código do país e DDD, depois o texto de exibição. Passe a mensagem opcional do WhatsApp em texto simples. A função faz a codificação.
- Em `site.ts`, defina `site.url` com a URL pública HTTPS. O Astro e o sitemap usam esse valor. Revise também `lang` e `seo`.
- Em `navigation.ts`, mantenha links para páginas existentes. Em `social.ts`, substitua o endereço de exemplo pelo perfil público.

Use `[]` para listas vazias e omita campos opcionais sem conteúdo. A amostra usa o nome da empresa, o primeiro e-mail e os horários. Sem e-mail ou horários, ela oculta o controle correspondente.

## Onde editar

- `src/pages/index.astro` define a página inicial.
- `src/styles/global.css` importa o Tailwind. A página inicial carrega os tokens de `@theme`. Altere `--color-primary` para trocar a cor principal e `--spacing-section` para ajustar o espaçamento vertical das seções. Confira o contraste após mudar a paleta.
- Em `src/components/ui/`, `Section` já inclui `Container`, que limita a largura e define as margens. `SectionHeading` usa `h2` por padrão e aceita `as="h1"` ou `as="h3"`. Use `ButtonLink` com `href` para navegação e `Button` para ações.
- `public/` contém os arquivos copiados sem transformação para o site.
- `astro.config.mjs` configura o plugin do Tailwind e a integração de sitemap. O build gera `dist/sitemap-index.xml`.

Use `@/` para importar arquivos de `src/`. Consulte o [plano da v1](PLANO-ASTRO.md) para acompanhar as etapas, o [roadmap](ROADMAP.md) para prioridades futuras e o [AGENTS.md](AGENTS.md) para convenções de desenvolvimento.
