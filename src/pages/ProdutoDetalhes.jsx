import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { buscarProduto } from "../service/Api";
import StatusFeedback from "../components/StatusFeedback";
import UseCarrinho from "../hooks/UseCarrinho";

export default function ProdutoDetalhes() {
  const { id } = useParams();
  const { carrinho, setCarrinho } = UseCarrinho();

  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarProduto() {
      try {
        const dados = await buscarProduto(id);
        setProduto(dados);
      } catch (error) {
        setErro("Produto não encontrado.");
      } finally {
        setCarregando(false);
      }
    }

    carregarProduto();
  }, [id]);

  function adicionarCarrinho() {
    const produtoExistente = carrinho.find(
      (item) => item.id === produto.id
    );

    if (produtoExistente) {
      if (produtoExistente.quantidade >= produto.estoque) {
        alert("Quantidade máxima em estoque atingida.");
        return;
      }

      const novoCarrinho = carrinho.map((item) => {
        if (item.id === produto.id) {
          return { ...item, quantidade: item.quantidade + 1 };
        }

        return item;
      });

      setCarrinho(novoCarrinho);
      return;
    }

    setCarrinho([
      ...carrinho,
      { ...produto, quantidade: 1 }
    ]);

    alert("Produto adicionado ao carrinho!");
  }

  if (carregando) {
    return <StatusFeedback mensagem="Carregando produto..." />;
  }

  if (erro) {
    return <StatusFeedback mensagem={erro} tipo="erro" />;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <img
          src={produto.imagem}
          alt={produto.nome}
          className="w-full rounded-lg"
        />

        <div>
          <h1 className="text-3xl font-bold">
            {produto.nome}
          </h1>

          <p className="text-gray-600 mt-4">
            {produto.descricao}
          </p>

          <p className="text-2xl font-bold mt-6">
            R$ {produto.preco.toFixed(2)}
          </p>

          <p className="mt-3">
            Estoque disponível: {produto.estoque}
          </p>

          <button
            onClick={adicionarCarrinho}
            disabled={produto.estoque === 0}
            className="bg-blue-700 text-white px-6 py-3 rounded mt-6 disabled:bg-gray-400"
          >
            {produto.estoque === 0
              ? "Produto esgotado"
              : "Adicionar ao carrinho"}
          </button>
        </div>
      </div>
    </div>
  );
}