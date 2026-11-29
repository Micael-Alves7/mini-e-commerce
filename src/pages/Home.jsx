
import { useEffect, useState } from "react";

import { listarProdutos } from "../service/Api";
import ProdutoCard from "../components/ProdutoCard";
import StatusFeedback from "../components/StatusFeedback";

export default function Home() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarProdutos() {
    try {
      const dados = await listarProdutos();
      setProdutos(dados);
      setErro("");
    } catch (error) {
      setErro("Não foi possível carregar os produtos.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  if (carregando) {
    return <StatusFeedback mensagem="Carregando produtos..." />;
  }

  if (erro) {
    return <StatusFeedback mensagem={erro} tipo="erro" />;
  }

  if (produtos.length === 0) {
    return <StatusFeedback mensagem="Nenhum produto encontrado." />;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6">
        Nossa loja de jogos
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {produtos.map((produto) => (
          <ProdutoCard
            key={produto.id}
            produto={produto}
            atualizarProdutos={carregarProdutos}
          />
        ))}
      </div>
    </div>
  );
}
