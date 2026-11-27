# Portfólio · mariazinatto.dev

Site estático em português, feito a partir do guia de identidade visual, do brief do site e do currículo da Maria Eduarda Zinatto. Inclui uma home responsiva com as sete seções solicitadas e páginas de case para Lumine, Clarus e FitFoco. Os arquivos estão organizados para publicação estática em serviços como Vercel ou GitHub Pages.

## Abrir localmente

Abra `index.html` no navegador. Para testar links relativos e publicar, sirva a pasta como site estático com qualquer servidor local simples.

## Publicar

1. Envie o conteúdo desta pasta para um repositório Git.
2. Importe o repositório na Vercel e mantenha o diretório raiz do projeto.
3. Não é necessário comando de build para esta versão estática. O arquivo de entrada é `index.html`.
4. Depois de configurar um domínio, atualize os metadados de compartilhamento em `index.html` com a URL pública.

## Antes de publicar

- Os links de LinkedIn e GitHub já foram atualizados com os endereços enviados.
- No formulário em `index.html`, preencher `data-formspree-endpoint` no elemento `#contact-form` com o endpoint Formspree. Sem endpoint, o formulário abre um rascunho de e-mail como alternativa.
- Confirmar se `mariaedzinattoo@gmail.com` é o e-mail público desejado.
- A foto enviada foi adicionada à seção Sobre.
- As capturas reais de Lumine e Clarus estão em `assets/screenshots/`. FitFoco usa uma capa editorial, sem tela fictícia nem vídeo. Lumine está identificado como em publicação.
- Para Lumine, incluir os links dos repositórios de front-end e back-end e imagens/vídeo após a aprovação do TCC.
- Para Clarus, revisar a descrição do problema, explicar a interpretação de lançamentos em linguagem natural e preencher feedback e próximos passos, caso existam. O link do site já foi incluído a partir do brief.
- Para FitFoco, confirmar a dor do usuário, sua contribuição individual, decisões de interface, resultado desejado e próximos passos.
- Revisar a escrita do período acadêmico (2024–2026, 6º semestre) na data de publicação.
- A interface usa Bagel Fat One nos títulos e Inter nos textos, links e elementos técnicos; em modo offline haverá fontes substitutas.

## Estrutura

- `index.html`, `styles.css`, `script.js`: home e interações acessíveis.
- `projetos/lumine/`, `projetos/clarus/`, `projetos/fitfoco/`: páginas dos cases.
- `assets/brand/`: arquivos originais da identidade visual e foto profissional.
- `assets/posts/`: peças visuais fornecidas para mostrar o playground da marca.
- `assets/docs/`: cópia do currículo para download.
- `assets/screenshots/`: capturas de tela reais de Lumine e Clarus.

As capturas de Lumine e Clarus já estão incluídas. FitFoco tem uma capa editorial. Algumas respostas marcadas como `[preencher]` no brief ainda aguardam confirmação.
