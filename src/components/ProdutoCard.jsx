
import { Link } from "react-router-dom";
import { excluirProduto } from "../service/Api";
import UseCarrinho from "../hooks/UseCarrinho";

export default function ProdutoCard({ produto, atualizarProdutos }) {
  const { carrinho, setCarrinho } = UseCarrinho();

  async function removerProduto() {
    const confirmar = window.confirm(
      `Deseja realmente excluir ${produto.nome}?`
    );

    if (!confirmar) {
      return;
    }

    try {
      await excluirProduto(produto.id);

      const novoCarrinho = carrinho.filter(
        (item) => item.id !== produto.id
      );

      setCarrinho(novoCarrinho);

      await atualizarProdutos();
    } catch (error) {
      alert("Não foi possível excluir o produto.");
    }
  }

  function imagemAlternativa(event) {
    event.currentTarget.onerror = null;
    event.currentTarget.src = "https://placehold.co/400x300?text=Sem+Imagem";
  }

  return (
    <div className="bg-[#1B2838] border border-[#2A475E] rounded-lg p-4 shadow-md hover:shadow-xl transition">
      <img
        src={produto.imagem || "https://placehold.co/400x300?text=Sem+Imagem"}
        alt={produto.nome}
        onError={imagemAlternativa}
        className="w-full h-48 object-cover rounded"
      />

      <h2 className="text-xl font-bold text-white mt-3">
        {produto.nome}
      </h2>

      <p className="text-[#66C0F4] font-semibold mt-2">
        R$ {produto.preco.toFixed(2)}
      </p>

      {produto.estoque === 0 && (
        <p className="text-red-400 font-bold mt-2">
          Produto esgotado
        </p>
      )}

      <Link
        to={`/produto/${produto.id}`}
        className="block text-center bg-[#2A475E] hover:bg-[#66C0F4] hover:text-[#171A21] text-white font-semibold p-2 rounded mt-4 transition"
      >
        Ver detalhes
      </Link>

      <button
        type="button"
        onClick={removerProduto}
        className="w-full bg-red-700 hover:bg-red-600 text-white font-semibold p-2 rounded mt-2 transition"
      >
        Excluir produto
      </button>
    </div>
  );
}
