# Portfólio Pessoal — João Pedro

Portfólio construído em **HTML5, CSS3 e JavaScript puro** seguindo a linguagem visual e os tokens do **Fluxora Design System**.

## Sobre o Autor
- **Nome:** João Pedro
- **Escolaridade:** 1º ano do Ensino Médio
- **Formação Atual:** Desenvolvimento de Sistemas
- **Cursos Complementares:** Mercado de Trabalho e Informática Básica

## Estrutura da Pasta

```text
portfolio-joao-pedro/
├── index.html                  # Página principal do portfólio
├── css/
│   ├── tokens.css              # Design tokens do Fluxora (cores, fontes, raios, sombras)
│   └── styles.css              # Layout, bento grid, animações e responsividade
├── js/
│   └── main.js                 # Menu mobile, animações ao rolar, showcase e habilidades interativas
├── assets/
│   └── img/
│       ├── hero-dev.jpg        # Imagem editorial do estudante/setup dark-blue
│       └── glass-sphere.jpg    # Arte 3D abstrata em estilo glassmorphism
├── design-system/
│   ├── index.html              # Guia local dos tokens e componentes Fluxora aplicados
│   └── art-direction.json      # Especificação JSON de direção de arte dos assets visuais
└── README.md                   # Guia rápido de uso e publicação
```

## Como testar no navegador

1. Abra o arquivo `index.html` diretamente no navegador (duplo clique), ou rode um servidor local dentro da pasta:
   ```bash
   python -m http.server 8000
   ```
   E acesse `http://localhost:8000`.

## Como publicar no GitHub + Vercel / Netlify (Entrega Final)

1. Edite seu e-mail e links reais de GitHub/LinkedIn no arquivo `index.html` (seção `#contato` e `footer`).
2. Crie um repositório no GitHub (ex.: `portfolio-joao-pedro`) e envie todos os arquivos desta pasta.
3. Conecte o repositório na **Vercel**, **Netlify** ou ative o **GitHub Pages** para gerar o link do site no ar.
4. Envie para o professor:
   - Link do site publicado
   - Link do repositório no GitHub (que já inclui a pasta `design-system/`)
