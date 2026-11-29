
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { cadastrarProduto } from "../service/Api";
import ProdutoForm from "../components/ProdutoForm";

export default function ProdutoCadastro() {
  const navigate = useNavigate();

  const campoNome = useRef(null);
  const campoDescricao = useRef(null);
  const campoPreco = useRef(null);
  const campoImagem = useRef(null);
  const campoEstoque = useRef(null);
  const campoCategoria = useRef(null);

  const [produto, setProduto] = useState({
    nome: "",
    descricao: "",
    preco: "",
    imagem: "",
    estoque: "",
    categoria: ""
  });

  const [carregando, setCarregando] = useState(false);
  const [erros, setErros] = useState({});
  const [erroApi, setErroApi] = useState("");

  async function salvarProduto(event) {
    event.preventDefault();

    const novosErros = {};

    if (produto.nome.trim().length < 3) {
      novosErros.nome = "O nome deve ter pelo menos 3 caracteres.";
    }

    if (!produto.descricao.trim()) {
      novosErros.descricao = "Informe a descrição do jogo.";
    }

    if (produto.preco === "" || !Number.isFinite(Number(produto.preco)) || Number(produto.preco) <= 0) {
      novosErros.preco = "Informe um preço válido maior que zero.";
    }

    if (!/^https?:\/\/.+/i.test(produto.imagem.trim())) {
      novosErros.imagem = "Informe uma URL iniciada com http:// ou https://.";
    }

    if (produto.estoque === "" || !Number.isInteger(Number(produto.estoque)) || Number(produto.estoque) < 0) {
      novosErros.estoque = "Informe um estoque inteiro igual ou maior que zero.";
    }

    if (!produto.categoria) {
      novosErros.categoria = "Selecione uma categoria.";
    }

    setErros(novosErros);
    setErroApi("");

    if (Object.keys(novosErros).length > 0) {
      if (novosErros.nome) campoNome.current.focus();
      else if (novosErros.descricao) campoDescricao.current.focus();
      else if (novosErros.preco) campoPreco.current.focus();
      else if (novosErros.imagem) campoImagem.current.focus();
      else if (novosErros.estoque) campoEstoque.current.focus();
      else if (novosErros.categoria) campoCategoria.current.focus();

      return;
    }

    try {
      setCarregando(true);

      await cadastrarProduto({
        ...produto,
        nome: produto.nome.trim(),
        descricao: produto.descricao.trim(),
        imagem: produto.imagem.trim(),
        preco: Number(produto.preco),
        estoque: Number(produto.estoque)
      });

      alert("Jogo cadastrado com sucesso!");
      navigate("/");
    } catch (error) {
      setErroApi("Não foi possível cadastrar o jogo. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  }

  const estiloErro = "text-red-400 text-sm mt-1";

  return (
    <div className="max-w-2xl mx-auto bg-[#1B2838] border border-[#2A475E] rounded-xl p-6 shadow-lg">
      <h1 className="text-3xl font-bold text-white mb-6">
        Cadastrar novo jogo
      </h1>

      {erroApi && (
        <p className="text-red-400 mb-4" role="alert">
          {erroApi}
        </p>
      )}

      <ProdutoForm
        produto={produto}
        setProduto={setProduto}
        onSubmit={salvarProduto}
        carregando={carregando}
        campos={{
          nome: campoNome,
          descricao: campoDescricao,
          preco: campoPreco,
          imagem: campoImagem,
          estoque: campoEstoque,
          categoria: campoCategoria
        }}
        erros={erros}
        estiloErro={estiloErro}
      />
    </div>
  );
}
