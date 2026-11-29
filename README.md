# Game Store – Mini E-commerce

## Sobre o projeto

O Game Store é um mini e-commerce desenvolvido como atividade acadêmica da disciplina de Aplicações Front-end da ULBRA Torres.

O sistema permite visualizar jogos, consultar detalhes, cadastrar novos produtos, excluir jogos e gerenciar um carrinho de compras, com controle de estoque.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- Tailwind CSS
- React Router DOM
- Context API
- JSON Server
- HTML e CSS

## Funcionalidades

- Listagem de jogos cadastrados.
- Visualização dos detalhes de cada jogo.
- Cadastro de novos jogos com validação dos campos.
- Exclusão de produtos com confirmação.
- Carrinho de compras utilizando Context API.
- Adição e remoção de produtos do carrinho.
- Controle de quantidade conforme o estoque disponível.
- Cálculo do subtotal e valor total.
- Aviso de produto esgotado.
- Tratamento de erros e estados de carregamento.
- Página para rotas não encontradas.

## Como executar o projeto

### 1. Instalar as dependências

```bash
npm install
```

### 2. Iniciar o servidor da API

```bash
npm run server
```

A API será executada em:

`http://localhost:3000`

### 3. Iniciar o projeto React

Em outro terminal, execute:

```bash
npm run dev
```

O projeto será disponibilizado em:

`http://localhost:5173`

## Estrutura do projeto

```text
mini-ecommerce/
├── screenshots/
│   ├── home.png
│   ├── home-mobile.png
│   ├── detalhes.png
│   ├── cadastro.png
│   ├── validacoes.png
│   ├── exclusao.png
│   ├── carrinho.png
│   ├── estoque-maximo.png
│   ├── erro-api.png
│   └── pagina-404.png
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── service/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── db.json
├── package.json
├── .env
└── README.md
```

- **components:** componentes reutilizáveis da aplicação.
- **context:** gerenciamento global do carrinho.
- **hooks:** hook personalizado para acessar o carrinho.
- **pages:** páginas do sistema.
- **service:** funções responsáveis pelas requisições à API.

## API

O projeto utiliza JSON Server para simular uma API REST.

| Método | Rota | Descrição |
|---|---|---|
| GET | `/produtos` | Lista os produtos |
| GET | `/produtos/:id` | Busca um produto |
| POST | `/produtos` | Cadastra um produto |
| DELETE | `/produtos/:id` | Exclui um produto |

## Validações

O formulário de cadastro possui validações para:

- Nome obrigatório, com pelo menos 3 caracteres.
- Descrição obrigatória.
- Preço maior que zero.
- URL da imagem iniciada com HTTP ou HTTPS.
- Estoque inteiro e igual ou maior que zero.

Quando ocorre algum erro, o sistema apresenta uma mensagem ao usuário e direciona o foco para o primeiro campo inválido.

## Carrinho de compras

O carrinho utiliza Context API para compartilhar os dados entre os componentes.

Também possui controle de quantidade, respeitando o estoque disponível de cada produto, além do cálculo dos subtotais e do valor total.

## Capturas de tela

### Página inicial

![Página inicial](screenshots/home.png)

### Página inicial em dispositivo móvel

![Página inicial mobile](screenshots/home-mobile.png)

### Detalhes do produto

![Detalhes do produto](screenshots/detalhes.png)

### Cadastro de produto

![Cadastro de produto](screenshots/cadastro.png)

### Validações do cadastro

![Validações do cadastro](screenshots/validacoes.png)

### Exclusão de produto

![Confirmação de exclusão](screenshots/exclusao.png)

### Carrinho de compras

![Carrinho de compras](screenshots/carrinho.png)

### Limite de estoque

![Estoque máximo](screenshots/estoque-maximo.png)

### Erro na API

![Erro na API](screenshots/erro-api.png)

### Página não encontrada

![Página 404](screenshots/pagina-404.png)

## Utilização de inteligência artificial

A inteligência artificial foi utilizada como ferramenta de apoio durante o desenvolvimento do projeto, auxiliando na estilização das páginas, na organização e criação do README, na compreensão de conceitos, na identificação de erros e na organização do código. Também foi utilizada para esclarecer dúvidas durante a implementação das funcionalidades.

## Autor

Desenvolvido por **Micael Alves Evaldt**.

Projeto acadêmico – ULBRA Torres.