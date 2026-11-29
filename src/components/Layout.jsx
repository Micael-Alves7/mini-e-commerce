
import { Link, Outlet } from "react-router-dom";
import UseCarrinho from "../hooks/UseCarrinho";

export default function Layout() {
  const { carrinho } = UseCarrinho();

  const quantidadeItens = carrinho.reduce(
    (total, produto) => total + produto.quantidade,
    0
  );

  return (
    <div className="min-h-screen bg-[#171A21]">
      <header className="bg-[#1B2838] border-b border-[#2A475E]">
        <nav className="flex flex-col sm:flex-row justify-between items-center gap-4 max-w-7xl mx-auto p-5">
          <Link
            to="/"
            className="text-2xl font-bold text-[#66C0F4] hover:text-white transition"
          >
            Game Store
          </Link>

          <div className="flex flex-wrap justify-center gap-5">
            <Link
              to="/"
              className="text-[#C7D5E0] hover:text-[#66C0F4] transition"
            >
              Início
            </Link>

            <Link
              to="/cadastro"
              className="text-[#C7D5E0] hover:text-[#66C0F4] transition"
            >
              Cadastrar jogo
            </Link>

            <Link
              to="/carrinho"
              className="text-[#C7D5E0] hover:text-[#66C0F4] transition"
            >
              Carrinho ({quantidadeItens})
            </Link>
          </div>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
}
