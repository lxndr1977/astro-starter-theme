# Starter Astro · Roadmap

## Em andamento

**v1.0.0 · Base reutilizável** — consulte o [plano de desenvolvimento](PLANO-ASTRO.md) para executar e acompanhar a primeira versão. O diagnóstico do projeto é o ponto de partida.

## Próxima entrega sugerida

**Variações de Hero** · Prioridade proposta para depois da v1. As versões futuras ficam em aberto até a seleção do escopo.

- [ ] HERO-01 · Criar HeroCentered reutilizando a estrutura de conteúdo de HeroSplit. Validar título longo, CTA opcional, foco e exibição em 360 e 1440 px. Adicionar exemplo ao catálogo.
- [ ] HERO-02 · Avaliar HeroBackground em um site real. Se aprovado, validar contraste com imagens claras e escuras e conteúdo legível sem a imagem.

## Backlog

As ideias abaixo são sugestões. Escolha conforme a demanda dos projetos.

| ID      | Ideia                          | Quando priorizar                                               |
| ------- | ------------------------------ | -------------------------------------------------------------- |
| SEC-01  | TestimonialsFeatured           | Quando um cliente tiver um depoimento principal                |
| SEC-02  | ServicesList                   | Quando a grade dificultar a leitura de descrições longas       |
| BLOG-01 | Paginação                      | Quando a listagem crescer além de uma página confortável       |
| BLOG-02 | Páginas de categorias          | Quando houver artigos suficientes por assunto                  |
| BLOG-03 | Busca estática                 | Quando navegar pelas categorias já não for suficiente          |
| UI-01   | Extrair Carousel compartilhado | Quando uma segunda família precisar do comportamento           |
| SEO-01  | BreadcrumbList                 | Quando houver navegação hierárquica visível                    |
| SEO-02  | LocalBusiness                  | Quando um cliente tiver dados públicos locais adequados        |
| INT-01  | Envio de formulários           | Quando um provedor e os campos necessários estiverem definidos |

## Como manter

- Registre ideias novas com ID único, objetivo e situação em que seriam úteis.
- Mova o item escolhido para Em andamento e acrescente critérios de conclusão. Evite duplicar itens entre seções.
- Para funcionalidades complexas, vincule uma especificação em docs/features/ com escopo, API e testes.
- Após validar, retire o item ativo e registre a mudança em CHANGELOG.md, na seção Unreleased. O Git preserva o histórico.
- Ao fechar cada versão, revise prioridades com base nos projetos reais. Não atribua datas ou versões automaticamente.

## Prompts para o Codex

**Registrar uma ideia**

> Adicione ao backlog uma seção Timeline para apresentar a história de uma empresa. Verifique se já existe algo equivalente. Registre o benefício e quando priorizar. Não implemente.

**Planejar uma entrega**

> Prepare HERO-01 no ROADMAP.md. Inspecione a família Hero, identifique o que pode ser reutilizado e refine os critérios de conclusão. Atualize somente o planejamento.

**Implementar uma entrega**

> Execute apenas HERO-01 do ROADMAP.md. Siga AGENTS.md. Valide os critérios, atualize o catálogo e informe os testes realizados. Se tudo passar, atualize ROADMAP.md e CHANGELOG.md. Preserve as demais tarefas.

**Retomar uma conversa**

> Consulte AGENTS.md e a seção Em andamento do ROADMAP.md. Confira o estado do Git e indique o próximo passo com base no trabalho já feito. Não altere arquivos.
