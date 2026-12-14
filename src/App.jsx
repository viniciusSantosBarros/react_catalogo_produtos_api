
import { useEffect, useState } from "react";
import "./App.css";

function App() {

  /* Use States */
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  /* UseEffect */
  useEffect(() => {

    async function buscarProdutos() {

      try {

        /* Requisição HTTP */
        const response = await fetch("https://dummyjson.com/products");

        /* Verificação do retorno HTTP */
        if (!response.ok) {
          throw new Error("Erro: " + response.status);
        }

        /* Leitura e interpretação JSON */
        const data = await response.json();

        /* Armazenamento dos produtos */
        setProdutos(data.products);

      } catch (error) {
        setErro(error.message);

      } finally {
        setCarregando(false);
      }
    }

    buscarProdutos();

  }, []);

  /* Formatação dos preços */
  const formatarPreco = (preco) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(preco);
  };

  /* Mapeamento dos produtos */
  const mapearProdutos = produtos.map((produto) => (
    <article className="card-produto" key={produto.id}>

      <div className="imagem-produto">
        <img
          src={produto.thumbnail}
          alt={produto.title}
          loading="lazy"
        />
      </div>

      <div className="informacoes-produto">

        <span className="categoria-produto">
          {produto.category}
        </span>

        <h2>{produto.title}</h2>

        <p className="preco-produto">
          {formatarPreco(produto.price)}
        </p>

        <p className="estoque-produto">
          {produto.stock > 0
            ? `${produto.stock} unidades em estoque`
            : "Produto indisponível"
          }
        </p>

      </div>

    </article>
  ));

  return (
    <main className="container-principal">

      <header className="cabecalho">
        <span className="subtitulo">NOSSO CATÁLOGO</span>
        <h1>Produtos</h1>
        <p>Explore nossa seleção de produtos.</p>
      </header>

      {carregando && (
        <p className="mensagem-status">
          Carregando produtos...
        </p>
      )}

      {erro && (
        <p className="mensagem-erro">
          Erro ao carregar produtos: {erro}
        </p>
      )}

      {!carregando && !erro && produtos.length === 0 && (
        <p className="mensagem-status">
          Nenhum produto encontrado.
        </p>
      )}

      {!carregando && !erro && produtos.length > 0 && (
        <section className="container-produtos">
          {mapearProdutos}
        </section>
      )}

    </main>
  );
}

export default App;
