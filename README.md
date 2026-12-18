# Portfólio — Melyssa Reis

Portfólio digital pessoal desenvolvido como projeto final da disciplina de Projeto Integrador II do curso Técnico em Desenvolvimento de Sistemas.

## Sobre

Este portfólio reúne apresentação pessoal, habilidades, projetos, objetivos (PDI) e contato. Foi construído com HTML, CSS e JavaScript puros, com identidade visual em tons de bordô/vermelho escuro, tipografia serifada nos títulos e layout responsivo mobile-first.

## Páginas

- `index.html` — página inicial com apresentação, foco atual e atalhos para o restante do site.
- `sobre.html` — trajetória, linha do tempo e status atual.
- `habilidades.html` — linguagens, ferramentas e soft skills com níveis honestos.
- `projetos.html` — TechPath (em andamento) e exercícios de lógica em Java (concluído).
- `pdi.html` — Plano de Desenvolvimento Individual e metas de curto e médio prazo.
- `contato.html` — canais de contato por e-mail, GitHub e LinkedIn.

## Estrutura

```text
portfolio/
├── index.html
├── sobre.html
├── habilidades.html
├── projetos.html
├── pdi.html
├── contato.html
├── css/style.css
├── js/script.js
├── assets/images/        (adicionar profile.jpg aqui)
└── docs/documentacao.md  (entrega separada)
```

## Recursos

- Layout responsivo mobile-first com breakpoints em 640px, 768px e 1024px.
- Menu de navegação acessível no mobile (fecha com Esc, clique fora ou ao selecionar um link).
- Foto de perfil com fallback para a inicial "M" enquanto `assets/images/profile.jpg` não estiver disponível.
- Links com foco visível, link para pular ao conteúdo e suporte a `prefers-reduced-motion`.
- JavaScript sem dependências: menu mobile, fallback da foto, rolagem suave, ano do rodapé e botão "voltar ao topo".

## Personalização

- Adicione a foto de perfil em `assets/images/profile.jpg`.
- Substitua os campos entre colchetes em `contato.html` pelo e-mail, GitHub e LinkedIn reais.
- Atualize os links dos repositórios em `projetos.html` quando estiverem publicados.

## Como visualizar

Abra o arquivo `index.html` no navegador ou sirva a pasta com um servidor local, por exemplo:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Status

Em desenvolvimento — entrega prevista: 23/12.

## Autora

Melyssa Reis
