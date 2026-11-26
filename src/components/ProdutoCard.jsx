import { Link } from "react-router-dom";
import { excluirProduto } from "../service/Api";

export default function ProdutoCard({ produto, atualizarProdutos }) {

  async function removerProduto() {
    const confirmar = window.confirm(
      `Deseja realmente excluir ${produto.nome}?`
    );

    if (!confirmar) {
      return;
    }

    try {
      await excluirProduto(produto.id);
      atualizarProdutos();
    } catch (error) {
      alert("Não foi possível excluir o produto.");
    }
  }

  return (
    <div className="border rounded-lg p-4 shadow-sm">
      <img
        src={produto.imagem || "https://placehold.co/400x300?text=Sem+Imagem"}
        alt={produto.nome}
        className="w-full h-48 object-cover rounded"
      />

      <h2 className="text-xl font-bold mt-3">
        {produto.nome}
      </h2>

      <p className="text-gray-600 mt-2">
        R$ {produto.preco.toFixed(2)}
      </p>

      {produto.estoque === 0 && (
        <p className="text-red-600 font-bold mt-2">
          Produto esgotado
        </p>
      )}

      <Link
        to={`/produto/${produto.id}`}
        className="block text-center bg-blue-700 text-white p-2 rounded mt-4"
      >
        Ver detalhes
      </Link>

      <button
        onClick={removerProduto}
        className="w-full bg-red-600 text-white p-2 rounded mt-2"
      >
        Excluir produto
      </button>
    </div>
  );
}