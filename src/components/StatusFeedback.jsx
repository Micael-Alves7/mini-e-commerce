export default function StatusFeedback({ mensagem, tipo }) {
  let cor = "text-gray-600";

  if (tipo === "erro") {
    cor = "text-red-600";
  }

  return (
    <p className={`text-center p-4 ${cor}`}>
      {mensagem}
    </p>
  );
}