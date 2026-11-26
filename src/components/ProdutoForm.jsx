
export default function ProdutoForm({
  produto,
  setProduto,
  onSubmit,
  carregando,
  campos
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label>Nome do jogo</label>
        <input
          ref={campos.nome}
          type="text"
          value={produto.nome}
          onChange={(e) =>
            setProduto({ ...produto, nome: e.target.value })
          }
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <label>Descrição</label>
        <textarea
          ref={campos.descricao}
          value={produto.descricao}
          onChange={(e) =>
            setProduto({ ...produto, descricao: e.target.value })
          }
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <label>Preço</label>
        <input
          ref={campos.preco}
          type="number"
          step="0.01"
          value={produto.preco}
          onChange={(e) =>
            setProduto({ ...produto, preco: e.target.value })
          }
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <label>Imagem (URL)</label>
        <input
          type="url"
          value={produto.imagem}
          onChange={(e) =>
            setProduto({ ...produto, imagem: e.target.value })
          }
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <label>Estoque</label>
        <input
          ref={campos.estoque}
          type="number"
          value={produto.estoque}
          onChange={(e) =>
            setProduto({ ...produto, estoque: e.target.value })
          }
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <label>Categoria</label>
        <select
          ref={campos.categoria}
          value={produto.categoria}
          onChange={(e) =>
            setProduto({ ...produto, categoria: e.target.value })
          }
          className="w-full border p-2 rounded"
        >
          <option value="">Selecione uma categoria</option>
          <option value="PC">PC</option>
          <option value="PlayStation">PlayStation</option>
          <option value="Xbox">Xbox</option>
          <option value="Nintendo Switch">Nintendo Switch</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={carregando}
        className="bg-blue-700 text-white px-6 py-2 rounded disabled:bg-gray-400"
      >
        {carregando ? "Cadastrando..." : "Cadastrar jogo"}
      </button>
    </form>
  );
}
