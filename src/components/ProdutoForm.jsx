
export default function ProdutoForm({
  produto,
  setProduto,
  onSubmit,
  carregando,
  campos,
  erros,
  estiloErro
}) {
  const estiloInput = "w-full bg-[#171A21] border border-[#2A475E] text-white p-3 rounded-lg mt-1 focus:outline-none focus:border-[#66C0F4] focus:ring-1 focus:ring-[#66C0F4]";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="nome" className="text-[#C7D5E0]">
          Nome do jogo
        </label>
        <input
          id="nome"
          ref={campos.nome}
          type="text"
          value={produto.nome}
          onChange={(e) =>
            setProduto({ ...produto, nome: e.target.value })
          }
          className={estiloInput}
        />
        {erros.nome && (
          <p className={estiloErro} role="alert">{erros.nome}</p>
        )}
      </div>

      <div>
        <label htmlFor="descricao" className="text-[#C7D5E0]">
          Descrição
        </label>
        <textarea
          id="descricao"
          ref={campos.descricao}
          value={produto.descricao}
          onChange={(e) =>
            setProduto({ ...produto, descricao: e.target.value })
          }
          className={estiloInput}
          rows="4"
        />
        {erros.descricao && (
          <p className={estiloErro} role="alert">{erros.descricao}</p>
        )}
      </div>

      <div>
        <label htmlFor="preco" className="text-[#C7D5E0]">
          Preço
        </label>
        <input
          id="preco"
          ref={campos.preco}
          type="number"
          min="0"
          step="0.01"
          value={produto.preco}
          onChange={(e) =>
            setProduto({ ...produto, preco: e.target.value })
          }
          className={estiloInput}
        />
        {erros.preco && (
          <p className={estiloErro} role="alert">{erros.preco}</p>
        )}
      </div>

      <div>
        <label htmlFor="imagem" className="text-[#C7D5E0]">
          Imagem (URL)
        </label>
        <input
          id="imagem"
          ref={campos.imagem}
          type="url"
          value={produto.imagem}
          onChange={(e) =>
            setProduto({ ...produto, imagem: e.target.value })
          }
          className={estiloInput}
        />
        {erros.imagem && (
          <p className={estiloErro} role="alert">{erros.imagem}</p>
        )}
      </div>

      <div>
        <label htmlFor="estoque" className="text-[#C7D5E0]">
          Estoque
        </label>
        <input
          id="estoque"
          ref={campos.estoque}
          type="number"
          min="0"
          step="1"
          value={produto.estoque}
          onChange={(e) =>
            setProduto({ ...produto, estoque: e.target.value })
          }
          className={estiloInput}
        />
        {erros.estoque && (
          <p className={estiloErro} role="alert">{erros.estoque}</p>
        )}
      </div>

      <div>
        <label htmlFor="categoria" className="text-[#C7D5E0]">
          Categoria
        </label>
        <select
          id="categoria"
          ref={campos.categoria}
          value={produto.categoria}
          onChange={(e) =>
            setProduto({ ...produto, categoria: e.target.value })
          }
          className={estiloInput}
        >
          <option value="">Selecione uma categoria</option>
          <option value="PC">PC</option>
          <option value="PlayStation">PlayStation</option>
          <option value="Xbox">Xbox</option>
          <option value="Nintendo Switch">Nintendo Switch</option>
        </select>
        {erros.categoria && (
          <p className={estiloErro} role="alert">{erros.categoria}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={carregando}
        className="bg-[#2A475E] hover:bg-[#66C0F4] hover:text-[#171A21] text-white font-bold px-6 py-3 rounded-lg transition disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-[#66C0F4]"
      >
        {carregando ? "Cadastrando..." : "Cadastrar jogo"}
      </button>
    </form>
  );
}
