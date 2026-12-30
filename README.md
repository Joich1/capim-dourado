# Capim Dourado

Site vitrine da **Capim Dourado**, loja de caixas presenteáveis, cartonadas e organizadoras feitas à mão.

## Funcionalidades

- Catálogo de caixas com filtro por categoria (`Todos`, `Presentes`, `Organizadoras`, `Kits`, `Favoritos`)
- Busca em tempo real (ignora acentos e maiúsculas) e ordenação por preço ou nome
- Sistema de favoritos (coração nos cards) salvo no `localStorage`
- Modal de detalhes com escolha da cor do laço, mensagem opcional para cartãozinho e seletor de quantidade
- Sacola lateral com variantes personalizadas, botão de limpar sacola, cálculo de subtotal e persistência em `localStorage`
- Botões lado a lado na sacola para enviar o pedido direto no **WhatsApp** ou copiar o resumo (configure `WHATSAPP_NUMBER` em `script.js` se quiser direcionar para o número da loja)
- Seção de perguntas frequentes (FAQ) em acordeão, scroll spy no menu, inclinação 3D suave nos cards e botão voltar ao topo
- Página **Sobre nós** com a história e os valores da marca
- Layout responsivo para desktop, tablet e celular

## Estrutura do projeto

```text
campimdourado/
├── index.html       # Página inicial e catálogo
├── sobre.html       # Página sobre a marca
├── main.css         # Estilos e responsividade
├── script.js        # Lista de produtos, filtros, modal e sacola
├── img/             # Ilustrações em SVG da página e das caixas
└── icon/            # Ícones da marca e redes sociais
```

## Como rodar localmente

Com o XAMPP (Apache) ligado, coloque a pasta dentro de `htdocs` e acesse:

```text
http://localhost/campimdourado/
```

Também funciona abrindo o `index.html` diretamente no navegador.

## Como editar os produtos

Todos os produtos ficam centralizados no array `PRODUCTS`, no topo do arquivo `script.js`. Basta alterar `name`, `category`, `price`, `image`, `shortDesc`, `fullDesc` e `details` — ou substituir os arquivos SVG da pasta `img/` por fotos reais.

## Tecnologias

- HTML5
- CSS3
- JavaScript (Vanilla)
- Google Fonts (`Cormorant Garamond` e `Plus Jakarta Sans`)
