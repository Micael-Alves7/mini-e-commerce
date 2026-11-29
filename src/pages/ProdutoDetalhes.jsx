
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
        setCarregando(true);
        setErro("");
        setProduto(null);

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

  function imagemAlternativa(event) {
    event.currentTarget.onerror = null;
    event.currentTarget.src = "https://placehold.co/400x300?text=Sem+Imagem";
  }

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
      alert("Quantidade atualizada no carrinho!");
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
    <div className="max-w-5xl mx-auto bg-[#1B2838] border border-[#2A475E] rounded-xl p-6 shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <img
          src={produto.imagem || "https://placehold.co/400x300?text=Sem+Imagem"}
          alt={produto.nome}
          onError={imagemAlternativa}
          className="w-full h-80 object-cover rounded-lg"
        />

        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-white">
            {produto.nome}
          </h1>

          <p className="text-[#C7D5E0] mt-4 leading-relaxed">
            {produto.descricao}
          </p>

          <p className="text-[#66C0F4] text-3xl font-bold mt-6">
            R$ {produto.preco.toFixed(2)}
          </p>

          <p className="text-[#C7D5E0] mt-4">
            Categoria: {produto.categoria}
          </p>

          <p className={`mt-2 font-semibold ${
            produto.estoque === 0
              ? "text-red-400"
              : "text-green-400"
          }`}>
            {produto.estoque === 0
              ? "Produto esgotado"
              : `Estoque disponível: ${produto.estoque}`}
          </p>

          <button
            type="button"
            onClick={adicionarCarrinho}
            disabled={produto.estoque === 0}
            className="bg-[#2A475E] hover:bg-[#66C0F4] hover:text-[#171A21] text-white font-semibold px-6 py-3 rounded-lg mt-6 transition disabled:bg-gray-600 disabled:text-gray-300 disabled:cursor-not-allowed"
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
