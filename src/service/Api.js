const API_URL = import.meta.env.VITE_API_URL;

export async function listarProdutos() {
  const resposta = await fetch(`${API_URL}/produtos`);

  if (!resposta.ok) {
    throw new Error("Erro ao buscar produtos");
  }

  return await resposta.json();
}

export async function buscarProduto(id) {
  const resposta = await fetch(`${API_URL}/produtos/${id}`);

  if (!resposta.ok) {
    throw new Error("Produto não encontrado");
  }

  return await resposta.json();
}

export async function cadastrarProduto(produto) {
  const resposta = await fetch(`${API_URL}/produtos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(produto)
  });

  if (!resposta.ok) {
    throw new Error("Erro ao cadastrar produto");
  }

  return await resposta.json();
}

export async function excluirProduto(id) {
  const resposta = await fetch(`${API_URL}/produtos/${id}`, {
    method: "DELETE"
  });

  if (!resposta.ok) {
    throw new Error("Erro ao excluir produto");
  }
}