import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CarrinhoProvider } from "./context/CarrinhoContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Carrinho from "./pages/Carrinho";
import NotFound from "./pages/NotFound";
import ProdutoCadastro from "./pages/ProdutoCadastro";
import ProdutoDetalhes from "./pages/ProdutoDetalhes";

export default function App() {
  return (
    <CarrinhoProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="carrinho" element={<Carrinho />} />
            <Route path="cadastro" element={<ProdutoCadastro />} />
            <Route path="produto/:id" element={<ProdutoDetalhes />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CarrinhoProvider>
  );
}
