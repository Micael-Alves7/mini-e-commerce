import UseCarrinho from "../hooks/UseCarrinho";

export default function Carrinho() {
  const { carrinho, setCarrinho } = UseCarrinho();

  function removerProduto(id) {
    const novoCarrinho = carrinho.filter(
      (produto) => produto.id !== id
    );

    setCarrinho(novoCarrinho);
  }

  function alterarQuantidade(id, quantidade) {
    const novoCarrinho = carrinho.map((produto) => {
      if (produto.id === id) {
        return { ...produto, quantidade: quantidade };
      }

      return produto;
    });

    setCarrinho(novoCarrinho);
  }

  const total = carrinho.reduce(
    (soma, produto) => soma + produto.preco * produto.quantidade,
    0
  );

  if (carrinho.length === 0) {
    return (
      <h1 className="text-2xl font-bold text-center">
        Seu carrinho está vazio.
      </h1>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Meu carrinho
      </h1>

      <div className="space-y-4">
        {carrinho.map((produto) => (
          <div
            key={produto.id}
            className="border rounded-lg p-4 flex flex-col sm:flex-row justify-between gap-4"
          >
            <div>
              <h2 className="text-xl font-bold">
                {produto.nome}
              </h2>

              <p>Preço: R$ {produto.preco.toFixed(2)}</p>

              <p>Quantidade: {produto.quantidade}</p>

              <div className="flex gap-2 mt-2">
                <button
                  onClick={() =>
                    alterarQuantidade(
                      produto.id,
                      produto.quantidade - 1
                    )
                  }
                  disabled={produto.quantidade === 1}
                >
                  -
                </button>

                <button
                  onClick={() =>
                    alterarQuantidade(
                      produto.id,
                      produto.quantidade + 1
                    )
                  }
                  disabled={produto.quantidade >= produto.estoque}
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <p className="font-bold">
                Subtotal: R${" "}
                {(produto.preco * produto.quantidade).toFixed(2)}
              </p>

              <button
                onClick={() => removerProduto(produto.id)}
                className="text-red-600 mt-2"
              >
                Remover
              </button>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-6">
        Total: R$ {total.toFixed(2)}
      </h2>
    </div>
  );
}