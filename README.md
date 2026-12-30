# Capim Dourado

Site vitrine da **Capim Dourado**, loja de caixas presenteáveis, cartonadas e organizadoras feitas à mão.

## Funcionalidades

- Catálogo de caixas com filtro por categoria (`Todos`, `Presentes`, `Organizadoras`, `Kits`)
- Modal de detalhes do produto com seletor de quantidade
- Sacola lateral com adição/remoção de itens, cálculo de subtotal e persistência em `localStorage`
- Botão para copiar o resumo do pedido pronto para enviar pelo Instagram (`@Capim_douorado`)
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
