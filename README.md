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

## Onde editar

- `src/pages/index.astro` define a página inicial.
- `src/styles/global.css` importa o Tailwind. A página inicial ainda não carrega esse arquivo.
- `public/` contém os arquivos copiados sem transformação para o site.
- `astro.config.mjs` configura o plugin do Tailwind e a integração de sitemap. Enquanto a URL pública (`site`) estiver ausente, o build emitirá um aviso e omitirá o sitemap.

Use `@/` para importar arquivos de `src/`. Consulte o [plano da v1](PLANO-ASTRO.md) para acompanhar as etapas, o [roadmap](ROADMAP.md) para prioridades futuras e o [AGENTS.md](AGENTS.md) para convenções de desenvolvimento.
