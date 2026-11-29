
import { Link } from "react-router-dom";
import UseCarrinho from "../hooks/UseCarrinho";

export default function Carrinho() {
  const { carrinho, setCarrinho } = UseCarrinho();

  function removerProduto(id) {
    setCarrinho(carrinho.filter((produto) => produto.id !== id));
  }

  function alterarQuantidade(id, quantidade) {
    const novoCarrinho = carrinho.map((produto) => {
      if (produto.id === id) {
        return { ...produto, quantidade };
      }

      return produto;
    });

    setCarrinho(novoCarrinho);
  }

  function limparCarrinho() {
    const confirmar = window.confirm(
      "Deseja realmente limpar o carrinho?"
    );

    if (confirmar) {
      setCarrinho([]);
    }
  }

  const total = carrinho.reduce(
    (soma, produto) => soma + produto.preco * produto.quantidade,
    0
  );

  if (carrinho.length === 0) {
    return (
      <div className="text-center bg-[#1B2838] border border-[#2A475E] rounded-xl p-10">
        <h1 className="text-3xl font-bold text-white">
          Seu carrinho está vazio
        </h1>

        <p className="text-[#C7D5E0] mt-3">
          Adicione alguns jogos para continuar.
        </p>

        <Link
          to="/"
          className="inline-block bg-[#2A475E] hover:bg-[#66C0F4] hover:text-[#171A21] text-white font-bold px-6 py-3 rounded-lg mt-6 transition"
        >
          Voltar para a loja
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold text-white">
          Meu carrinho
        </h1>

        <button
          type="button"
          onClick={limparCarrinho}
          className="bg-red-700 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition"
        >
          Limpar carrinho
        </button>
      </div>

      <div className="space-y-4">
        {carrinho.map((produto) => (
          <div
            key={produto.id}
            className="bg-[#1B2838] border border-[#2A475E] rounded-lg p-4 flex flex-col sm:flex-row gap-4 justify-between"
          >
            <div className="flex gap-4">
              <img
                src={produto.imagem || "https://placehold.co/400x300?text=Sem+Imagem"}
                alt={produto.nome}
                className="w-28 h-32 object-cover rounded"
              />

              <div>
                <h2 className="text-xl font-bold text-white">
                  {produto.nome}
                </h2>

                <p className="text-[#C7D5E0] mt-2">
                  Preço unitário: R$ {produto.preco.toFixed(2)}
                </p>

                <p className="text-[#C7D5E0] mt-1">
                  Estoque máximo: {produto.estoque}
                </p>

                <div className="flex items-center gap-3 mt-3">
                  <button
                    type="button"
                    onClick={() =>
                      alterarQuantidade(produto.id, produto.quantidade - 1)
                    }
                    disabled={produto.quantidade === 1}
                    className="bg-[#2A475E] text-white px-3 py-1 rounded disabled:opacity-40"
                  >
                    -
                  </button>

                  <span className="text-white font-semibold">
                    {produto.quantidade}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      alterarQuantidade(produto.id, produto.quantidade + 1)
                    }
                    disabled={produto.quantidade >= produto.estoque}
                    className="bg-[#2A475E] text-white px-3 py-1 rounded disabled:opacity-40"
                  >
                    +
                  </button>
                </div>

                {produto.quantidade >= produto.estoque && (
                  <p className="text-yellow-400 text-sm font-semibold mt-2" role="alert">
                    Estoque máximo atingido.
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between sm:items-end">
              <p className="text-[#66C0F4] font-bold text-lg">
                Subtotal: R$ {(produto.preco * produto.quantidade).toFixed(2)}
              </p>

              <button
                type="button"
                onClick={() => removerProduto(produto.id)}
                className="text-red-400 hover:text-red-300 mt-3"
              >
                Remover
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#1B2838] border border-[#2A475E] rounded-xl p-6 mt-6">
        <h2 className="text-2xl font-bold text-white">
          Total: R$ {total.toFixed(2)}
        </h2>
      </div>
    </div>
  );
}
