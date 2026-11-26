
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { cadastrarProduto } from "../service/Api";
import ProdutoForm from "../components/ProdutoForm";

export default function ProdutoCadastro() {
  const navigate = useNavigate();

  const campoNome = useRef(null);
  const campoDescricao = useRef(null);
  const campoPreco = useRef(null);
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
  const [erro, setErro] = useState("");

  async function salvarProduto(event) {
    event.preventDefault();

    if (!produto.nome.trim()) {
      setErro("Informe o nome do jogo.");
      campoNome.current.focus();
      return;
    }

    if (!produto.descricao.trim()) {
      setErro("Informe a descrição do jogo.");
      campoDescricao.current.focus();
      return;
    }

    if (Number(produto.preco) <= 0 || produto.preco === "") {
      setErro("Informe um preço válido.");
      campoPreco.current.focus();
      return;
    }

    if (produto.estoque === "" || Number(produto.estoque) < 0) {
      setErro("Informe uma quantidade válida para o estoque.");
      campoEstoque.current.focus();
      return;
    }

    if (!produto.categoria) {
      setErro("Selecione uma categoria.");
      campoCategoria.current.focus();
      return;
    }

    try {
      setCarregando(true);
      setErro("");

      await cadastrarProduto({
        ...produto,
        preco: Number(produto.preco),
        estoque: Number(produto.estoque)
      });

      alert("Jogo cadastrado com sucesso!");
      navigate("/");
    } catch (error) {
      setErro("Não foi possível cadastrar o jogo. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Cadastrar novo jogo
      </h1>

      {erro && (
        <p className="text-red-600 mb-4" role="alert">
          {erro}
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
          estoque: campoEstoque,
          categoria: campoCategoria
        }}
      />
    </div>
  );
}
