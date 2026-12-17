# Starter Astro · Plano de desenvolvimento com Codex

Objetivo da v1 — criar sites institucionais estáticos em português, com identidade visual substituível, seções reutilizáveis, blog e SEO. Partir do projeto Astro com Tailwind já iniciado. Usar npm.

## Como trabalhar

Coloque PLANO-ASTRO.md e ROADMAP.md na raiz do projeto existente. Se já houver arquivos com esses nomes, integre as instruções preservando o histórico. Comece pela etapa 00. Cada bloco em destaque é um prompt que pode ser enviado separadamente. Depois da etapa 01, basta pedir pelo número.

> Execute apenas a etapa 02 de PLANO-ASTRO.md. Consulte as instruções locais e os arquivos relevantes. Valide o resultado, atualize o progresso e resuma o que devo revisar.

Para retomar em outra conversa, indique o número da etapa. Em tarefas grandes, faça uma entrega por vez. Revise o diff antes de criar um commit por entrega. Se uma etapa já estiver implementada, confira os critérios e preserve o que funciona.

**Regra de conclusão** — marque uma etapa somente após verificar os critérios. Registre limitações na seção de progresso. A partir da etapa 02, execute o build e as verificações relevantes disponíveis após mudanças de código. Informe o que foi executado, erros anteriores e erros novos. Preserve alterações locais e evite reformatações fora do escopo.

## Onde registrar cada informação

| Arquivo        | Uso                                         | Quando atualizar                                                   |
| -------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| PLANO-ASTRO.md | Etapas e pendências da v1                   | Ao validar uma etapa                                               |
| ROADMAP.md     | Ideias futuras e prioridades                | Quando surgir uma ideia ou mudar a prioridade                      |
| AGENTS.md      | Instruções permanentes do Codex             | Quando mudar uma convenção ou comando                              |
| README.md      | Como usar e adaptar o starter               | Quando mudar o uso do projeto                                      |
| CHANGELOG.md   | Mudanças relevantes para quem usa o starter | Em Unreleased durante o desenvolvimento e por versão no lançamento |

A v1 é controlada pelo checklist deste plano. Mantenha no roadmap apenas uma referência à v1. Se surgir uma melhoria fora do escopo durante uma entrega, registre-a no backlog. Corrija na própria etapa os defeitos que impedem sua conclusão.

## Etapas

### 00 · Diagnóstico do projeto

> Trabalhe em modo de leitura. Examine as instruções locais, o estado do Git, package.json, lockfile, configurações do Astro e TypeScript, estilos e estrutura de src. Identifique versões de Astro e Tailwind, como o CSS entra nas páginas, aliases, integrações e scripts disponíveis. Confira a compatibilidade com este plano. Liste o que aproveitar, o que falta e quais decisões dependem de mim. Não instale pacotes, não rode scripts que escrevam arquivos e não edite o projeto.

**Concluída quando** houver um inventário curto, uma lista de incompatibilidades reais e uma recomendação de primeira alteração. A marcação de 00 fica para a etapa 01.

### 01 · Orientações para o Codex e validação inicial

> Crie ou complemente AGENTS.md sem apagar instruções existentes. Registre os comandos reais, convenções abaixo, limites de cada tarefa e critérios de conclusão. Mantenha o arquivo curto e aponte para o plano. Confira os scripts antes de executar. Se precisar restaurar dependências, respeite o lockfile e use npm. Rode o build inicial e as checagens disponíveis. Registre a situação inicial, sem misturar correções amplas com documentação.

> Confira o ROADMAP.md. Crie ou ajuste o README com os comandos verificados. Inclua no AGENTS.md a divisão de responsabilidades dos documentos. Crie CHANGELOG.md na primeira mudança relevante para quem usa o starter e registre apenas mudanças implementadas em Unreleased. Preserve o histórico existente. Não automatize commits, tags ou publicações.

**Convenções permanentes**

- Usar Astro estático, TypeScript, Tailwind existente e HTML semântico. Adicionar JavaScript apenas para interações que precisem dele.
- Usar PascalCase em componentes e nomes de pasta em minúsculas. Respeitar aliases já configurados.
- Configurações públicas em src/config. Conteúdo editorial em Content Collections. Páginas consultam os dados e seções recebem props.
- Organizar variantes por família em src/components/sections. Compartilhar tipos e elementos repetidos. Usar props para ajustes simples.
- Preferir recursos nativos e integrações oficiais compatíveis com a versão instalada. Justificar novas dependências. Evitar atualizações gerais.
- Documentar decisões estáveis uma única vez. Ler apenas documentação relacionada à tarefa. Não criar pastas vazias nem componentes especulativos.

**Concluída quando** os comandos estiverem documentados e o resultado inicial for conhecido. Se o build falhar, isole a correção em uma tarefa curta antes de avançar.

### 02 · Configuração de um cliente

> Implemente src/config/company.ts, site.ts, navigation.ts e social.ts com dados fictícios tipados. Centralize nome fantasia, razão social, CNPJ, logotipo, endereço, horários, telefones, WhatsApp e e-mails em company. Separe valores de discagem e exibição. Suporte listas vazias e campos opcionais. Defina idioma, URL pública e SEO padrão em site. Reutilize os dados da empresa e mantenha uma única origem para a URL usada pelo Astro. Crie funções de formatação somente onde forem usadas.

**Concluída quando** trocar o nome ou domínio exigir editar um único valor de cada tipo. Links de telefone e WhatsApp devem ser válidos e mensagens devem usar codificação de URL. Excluir credenciais e dados privados.

### 03 · Identidade visual e componentes básicos

> Preserve a integração Tailwind encontrada. Organize tokens de cores semânticas, fontes, escala tipográfica, largura, margens, espaçamento vertical, raios e foco. Se o projeto usar Tailwind 4, aproveite @theme. Instale @lucide/astro se necessário e compatível. Faça apenas Container, Section, SectionHeading, Button e ButtonLink. Monte uma amostra com título, texto, link e ícone para revisar visualmente.

**Concluída quando** mudar a cor principal e o espaçamento de seção no tema atualizar a amostra. Confira contraste, foco por teclado, textos longos e largura de 360 px. Use links para navegação e botões para ações.

### 04 · Estrutura das páginas

> Implemente BaseLayout para documento, idioma, CSS e metadados. Crie PageLayout com link para pular ao conteúdo, HeaderDefault, navegação móvel, main e FooterDefault. Consuma os dados da etapa 02. Crie uma home mínima e página 404. Inclua título, descrição, canonical e Open Graph por página com valores padrão. Evite links para páginas inexistentes.

**Concluída quando** a home funcionar em celular e desktop, o menu puder ser operado por teclado e os contatos ausentes não deixarem espaços ou links vazios.

### 05 · Depoimentos em grade

> Implemente a primeira família completa. Use Content Collections com um JSON de depoimentos e schema compatível com o Astro instalado. Inclua id estável, nome, texto, cargo, empresa, nota opcional de 1 a 5, destaque e ordem. A página deve consultar e ordenar os dados. Em sections/testimonials crie TestimonialCard e TestimonialsGrid. Derive o tipo dos dados da coleção e compartilhe as props de título, descrição e itens. Use exemplos fictícios com comprimentos variados.

**Concluída quando** zero itens ocultarem a seção, um item ficar bem apresentado e vários itens formarem uma grade responsiva. Teste temporariamente uma nota inválida, confirme a falha de validação e restaure os dados.

### 06 · Segunda variante e catálogo visual

> Crie TestimonialsCarousel usando as mesmas props, o mesmo card e os mesmos registros da grade. Comece com CSS Scroll Snap, controles nativos e JavaScript local para navegação. Sem reprodução automática. Trate teclado, movimento reduzido, várias instâncias e ausência de JavaScript. Mostre as duas variantes em um catálogo local com exemplos de uso. Use uma estratégia que exclua as rotas de demonstração do build final.

**Concluída quando** a troca entre variantes preservar a consulta e os dados, os controles funcionarem de forma independente e o catálogo estiver ausente do diretório de saída e do sitemap quando ativado.

**Ponto de revisão** — confirme a ergonomia das props e a composição visual antes de criar mais famílias. Extraia um Carousel genérico quando uma segunda família precisar do mesmo comportamento.

### 07 · Seções institucionais

Execute um pedido por vez. Aplique o padrão validado nos depoimentos.

- **07A** — Crie HeroSplit, ImageText e CTACentered. Use imagens locais otimizadas, alt adequado e links configuráveis. Monte a home e a página Sobre.
- **07B** — Crie a coleção de serviços em Markdown, ServiceCard e ServicesGrid. Monte a listagem de serviços e inclua um recorte na home. Só crie páginas individuais se houver conteúdo próprio para elas.
- **07C** — Crie FAQAccordion com coleção JSON e details/summary. Implemente ContactSplit usando os dados públicos da empresa e monte a página Contato. Use links diretos de contato enquanto não houver serviço de envio.

**Concluída quando** a navegação refletir as páginas existentes, as seções puderem ser reordenadas e o catálogo mostrar as novas variantes. Revise a home sem uma das seções.

### 08 · Blog estático

> Crie a coleção blog com Markdown, título, descrição, data de publicação, atualização opcional, autor, tags, capa opcional e rascunho. Implemente PostLayout, PostCard, LatestPostsGrid, listagem e rota estática de artigo. Centralize o filtro de publicados e a ordenação por data. Reutilize essa consulta na home, no blog e no RSS da próxima etapa. Inclua dois artigos publicados e um rascunho de teste.

**Concluída quando** as páginas publicadas abrirem corretamente, as datas mantiverem o dia editorial e o rascunho ficar fora das listagens e das rotas geradas. Teste também o blog vazio.

### 09 · SEO, sitemap e RSS

> Revise os metadados do BaseLayout. Adicione @astrojs/sitemap e o endpoint RSS com @astrojs/rss se ainda faltarem. Use a mesma URL pública para canonical, imagens sociais, sitemap, robots.txt e feed. Adicione descoberta do RSS no head. Gere JSON-LD de Organization e Article quando houver dados adequados. Remova dados fictícios do JSON-LD em projetos reais.

**Concluída quando** o HTML final tiver um canonical por página indexável, as URLs forem absolutas e o feed contiver somente os artigos publicados. Verifique a saída gerada para 404, rascunhos e catálogo.

### 10 · Teste de reutilização e entrega

> Faça um build limpo e revise a saída local. Verifique links, imagens, navegação, foco e comportamento em 360, 768 e 1440 px. Em cópia temporária, simule outro cliente alterando marca, domínio, cores, contatos e conteúdo. Remova um telefone e alterne a variante de depoimentos. Registre os pontos que ainda exigem editar componentes. Documente no README como iniciar outro site, trocar a marca, publicar um artigo, criar uma variante e remover blog e RSS juntos. Prepare o projeto para uso como template sem publicar nada externamente.

**Concluída quando** a troca de cliente puder ser feita por configuração, conteúdo, tema e composição das páginas. Registre testes manuais pendentes caso o ambiente não tenha navegador.

### 11 · Preparar a versão 1.0.0

> Verifique se 00 a 10 estão concluídas, incluindo 07A a 07C. Revise o diff, rode as verificações finais, confira o README e apresente a proposta de notas da versão a partir de Unreleased. Informe incompatibilidades e pendências. Não altere versão, arquive o plano ou publique nesta etapa.

**Concluída quando** houver evidências de validação e notas revisáveis, sem pendências que impeçam a v1. Uma verificação que não pôde ser executada continua pendente até ser confirmada.

## Encerramento da v1

Use somente ao decidir lançar a versão. Substitua a data pela data real.

> Finalize localmente a versão 1.0.0 em AAAA-MM-DD. Confira a etapa 11. Mova Unreleased para a seção da versão no CHANGELOG e abra um novo Unreleased vazio. Sincronize a versão do pacote e o lockfile se o projeto adotar esse versionamento. Arquive PLANO-ASTRO.md em docs/archive/, ajuste os caminhos no AGENTS.md, README e ROADMAP e passe o planejamento ativo para ROADMAP.md. Confira links e build. Mostre o diff resumido. Deixe commit, tag e publicação para pedidos separados.

## Manutenção após a v1

1. Registre a ideia no backlog com o benefício esperado. Selecione uma entrega e defina como testá-la.
2. Mova o item para a seção Em andamento. Para mudanças grandes, registre escopo, API, riscos e testes em docs/features/nome.md e vincule o arquivo ao item.
3. Implemente e valide o item. Atualize exemplos, catálogo e documentação afetados. Registre o resultado em Unreleased e retire a tarefa concluída da lista ativa.
4. Ao lançar, agrupe as mudanças por versão. Use correção para ajustes compatíveis, versão menor para recursos compatíveis e versão maior para mudanças incompatíveis na API pública.

**Documentação sob demanda** — crie docs/architecture.md, docs/design-system.md, docs/components.md ou docs/content.md apenas quando houver decisões que mereçam uma referência própria. Evite copiar o catálogo visual ou repetir exemplos já mantidos no código.

**Prompt de revisão**

> Revise o diff da entrega atual contra seus critérios de conclusão. Liste falhas por impacto, arquivo e forma de reproduzir. Diferencie o que foi testado do que segue pendente. Não faça alterações.

## Progresso

- [x] 00 · Diagnóstico
- [x] 01 · Instruções e validação inicial
- [x] 02 · Configurações
- [x] 03 · Tema e UI
- [ ] 04 · Layouts
- [ ] 05 · Depoimentos em grade
- [ ] 06 · Carrossel e catálogo
- [ ] 07A · Home e Sobre
- [ ] 07B · Serviços
- [ ] 07C · FAQ e Contato
- [ ] 08 · Blog
- [ ] 09 · SEO e feeds
- [ ] 10 · Reutilização e documentação
- [ ] 11 · Preparação da versão 1.0.0

**Validação inicial (01)** — Node.js 24.18.0 e npm 12.2.3. O Astro passou sem diagnósticos e gerou uma página estática. O Prettier apontou duas tabelas no plano e no roadmap, corrigidas nesta etapa. O sitemap foi ignorado por falta de `site`. Verificar novamente após configurar a URL pública na etapa 02.

**Validação (02)** — `npm run validate` passou. O build gerou o índice e o sitemap da página inicial com a URL de `site.ts`, resolvendo o aviso da etapa 01. Foram conferidos o uso do nome no SEO, os links de telefone e WhatsApp e a codificação da mensagem.

## Registro de decisões e pendências

Acrescente apenas decisões que mudem o plano ou verificações que precisem ser retomadas. Use uma linha por registro com número da etapa, decisão e motivo.
