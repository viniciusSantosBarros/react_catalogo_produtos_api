# Catálogo de Produtos

Aplicação web de catálogo de produtos desenvolvida com **React**, com integração à API [DummyJSON](https://dummyjson.com/) para obtenção e exibição dinâmica de informações.

A interface apresenta os produtos em cards individuais, com imagens, categorias, preços e disponibilidade em estoque, oferecendo uma experiência responsiva em diferentes dispositivos.

## Visão geral

O catálogo realiza a consulta dos produtos por meio de uma requisição HTTP à API e apresenta os dados dinamicamente na interface.

A aplicação também contempla estados de carregamento e tratamento de erros durante a comunicação com o serviço externo.

## Funcionalidades

- Consulta automática de produtos ao acessar a aplicação.
- Exibição dinâmica dos produtos em cards.
- Apresentação de imagens, nomes, categorias e preços.
- Formatação de valores monetários em Real (BRL).
- Indicação da disponibilidade em estoque.
- Feedback visual durante o carregamento dos dados.
- Tratamento de erros nas requisições HTTP.
- Layout responsivo para desktop, tablets e dispositivos móveis.

## Tecnologias

- **React** — construção da interface e gerenciamento de estados.
- **JavaScript (ES6+)** — lógica e manipulação dos dados.
- **Vite** — ferramenta de desenvolvimento e build.
- **CSS3** — estilização e responsividade.
- **Fetch API** — comunicação com a API externa.
- **DummyJSON** — fornecimento dos dados dos produtos.

## Integração com API

A aplicação utiliza a API DummyJSON para consultar os produtos disponíveis.

**Endpoint:**

```text
https://dummyjson.com/products
```

**Documentação:** [DummyJSON — Products](https://dummyjson.com/docs/products)

A integração utiliza requisições assíncronas com `async/await`, tratamento de respostas HTTP e interpretação dos dados em formato JSON.

## Executando o projeto localmente

**Pré-requisitos:**

- Node.js
- npm

**1. Clone o repositório**

```bash
git clone https://github.com/viniciusSantosBarros/react_catalogo_produtos_api.git
```

**2. Acesse o diretório**

```bash
cd react_catalogo_produtos_api
```

**3. Instale as dependências**

```bash
npm install
```

**4. Execute a aplicação**

```bash
npm run dev
```

O Vite disponibilizará um endereço local no terminal para acessar a aplicação pelo navegador.

## Estrutura da aplicação

A aplicação utiliza componentes React e gerenciamento de estados para organizar a consulta, o armazenamento e a apresentação dos dados recebidos da API.

O fluxo contempla a requisição HTTP, a validação da resposta, a atualização dos estados e a renderização dinâmica dos produtos.

---

**Desenvolvido por Vinicius Santos Barros**

[GitHub](https://github.com/viniciusSantosBarros)
