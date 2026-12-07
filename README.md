# Site do Viva Você Pilates e Fisioterapia

Página única, em HTML, CSS e JavaScript puro (sem instalar nada).

## Como ver no computador
Dê dois cliques em `iniciar-site.bat` (na pasta acima desta). Ele abre `http://localhost:8000`. Feche a janela preta para parar. Não abra o `index.html` direto no navegador: a política de segurança do site exige servidor.

## O que é cada arquivo
- `index.html`: a página inteira (cabeçalho, seções, rodapé).
- `privacidade.html` e `404.html`: páginas simples.
- `css/style.css`: cores, fontes e tamanhos (no topo, em `:root`), cabeçalho e hero.
- `css/sections.css`: as demais seções.
- `js/main.js`: comportamento e o bloco `CONFIG` no topo (telefone, mensagem do WhatsApp, horários, preços).
- `fonts/`: fontes locais. `img/`: imagens WebP, ícones e og-image. `svg/`: lótus.
- `site.webmanifest`, `robots.txt`, `sitemap.xml`, `llms.txt`, `favicon.ico`: arquivos técnicos.

## Ordem das seções
Início, faixa de palavras, Quem somos, diferenciais, manifesto, Nossas aulas (e fisioterapia), Estrutura, Planos, Equipe, Depoimentos, Perguntas frequentes, Como chegar, rodapé.

## Edições comuns
- **Telefone e mensagem do WhatsApp:** `js/main.js`, bloco `CONFIG.whatsapp`. Os links `wa.me` dentro do `index.html` são um reserva; troque também com localizar-e-substituir `5571999502787`.
- **Preços dos planos:** `js/main.js`, `CONFIG.plans`.
- **Horários:** `js/main.js`, `CONFIG.hours`. Atualize também o JSON-LD no `<head>` do `index.html`, `llms.txt` e o texto do FAQ.
- **Cores e fontes:** `css/style.css`, bloco `:root`.
- **Textos:** direto no `index.html`.
- **Depoimentos com foto:** simulados, no `index.html` (seção `#depoimentos`). As avaliações do Google são reais e literais.
- **Trocar uma foto:** gere o WebP com `tools/build-imagens.py` (coloque o PNG em `originais/` com o mesmo nome).

## Endereço do site (trocar em um só passo)
Hoje: `https://siteslab1.github.io/viva-voce-pilates/`. Troque com localizar-e-substituir em: `index.html` (canonical, Open Graph, Twitter, JSON-LD), `robots.txt`, `sitemap.xml`, `llms.txt`, `404.html` (caminho `/viva-voce-pilates/`).

## Antes de publicar de verdade
- Trocar `noindex, nofollow` por `index, follow` no `index.html` e `privacidade.html` e liberar o `robots.txt` (`Allow: /`).
- Confirmar com a Jaide: Total Pass, turmas até 7 e o uso dos nomes das avaliações do Google.
- Cabeçalhos HTTP de segurança dependem do servidor; o GitHub Pages não permite configurá-los (a CSP está no `<meta>`).
