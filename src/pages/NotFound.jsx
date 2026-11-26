import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center mt-16">
      <h1 className="text-6xl font-bold text-blue-600">
        404
      </h1>

      <h2 className="text-2xl font-bold mt-4">
        Página não encontrada
      </h2>

      <p className="text-gray-600 mt-2">
        A página que você está procurando não existe.
      </p>

      <Link
        to="/"
        className="inline-block bg-blue-700 text-white px-6 py-2 rounded mt-6"
      >
        Voltar para a loja
      </Link>
    </div>
  );
}