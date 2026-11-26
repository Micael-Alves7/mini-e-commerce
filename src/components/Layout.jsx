import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      <header className="bg-blue-700 text-white p-4">
        <nav className="flex justify-between items-center max-w-6xl mx-auto">
          <Link to="/" className="text-2xl font-bold">
            Game Store
          </Link>

          <div className="flex gap-4">
            <Link to="/">Início</Link>
            <Link to="/cadastro">Cadastrar produto</Link>
            <Link to="/carrinho">Carrinho</Link>
          </div>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-4">
        <Outlet />
      </main>
    </div>
  );
}