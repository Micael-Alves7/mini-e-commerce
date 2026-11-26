import { useContext } from "react";
import { CarrinhoContext } from "../context/CarrinhoContext";

export default function UseCarrinho() {
  return useContext(CarrinhoContext);
}