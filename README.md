# PJBL 1 - Experiência Criativa 5 - CRUD para Sistema de Inventário de Instrumentos Musicais

Projeto para gerenciamento de um Sistema de Inventário de Instrumentos Musicais feito com as tecnologias REACT e NODE.

## Bibliotecas
  * Frontend: React, Tailwind CSS, Vite
  * Backend: Node, Express, Cors, MySQL, React Router DOM, Axios

## Instalação

### Database
1. Navegue até o diretório do banco de dados:
   ```bash
   cd .\backend\
   ```
2. Utilize o arquivo database.sql para importar o banco de dados no MySQL.

### Backend
1. Dentro do diretório do backend execute o seguinte comando para a instalação das dependências:
   ```bash
   npm install
   ```
2. Acesse o arquivo `db.js` e configure com as suas credencias do MySQL.
3. Inicie o servidor. O servidor rodará em: http://localhost:3000
   ```bash
   npm start
   ```

### Frontend
1. Navegue até o diretório do frontend:
   ```bash
   cd .\frontend\frontend\
   ```
2. Execute o comando para a instalação das dependências:
   ```bash
   npm install
   ```
3. Inicie o frontend. Ele rodará em: http://localhost:5173/
   ```bash
   npm run dev
   ```

## Rotas

### API
A Api é responsável por disponibilizar rotas para a interação entre o frontend e backend para as operações CRUD (Create, Read, Update, Delete) dos instrumentos musicais.

### Endpoints

| Método | Rota                                | Descrição                                                     |
|--------|-------------------------------------|---------------------------------------------------------------|
| GET    | /api/instrumentos                   | Retorna todos os instrumentos cadastrados                     |
| POST   | /api/instrumentos                   | Cadastra um novo instrumento                                  |
| GET    | /api/instrumentos/:idinstrumentos   | Retorna um instrumento específico através do ID               |
| PUT    | /api/instrumentos/:idinstrumentos   | Atualiza os dados de um instrumento cadastrado                |
| DELETE | /api/instrumentos/:idinstrumentos   | Remove um instrumento do sistema                              |

### Páginas
Rotas disponíveis no frontend da aplicação:

| Rota            | Descrição                                                                 |
|-----------------|--------------------------------------------------------------------------|
| /               | Página inicial que lista todos os instrumentos e permite a navegação do sistema     |
| /novo           | Página com formulário para cadastro de um novo instrumento                  |
| /editar/:idinstrumentos     | Página para edição dos dados de um instrumento já cadastrado                    |
| /detalhes/:idinstrumentos   | Página que exibe as informações detalhadas de um instrumento cadastrado                |

### Funcionalidades
   * Listagem Geral (`/`): Visualização de instrumentos com suporte a paginação (5 itens por página).

   * Visualização Detalhada (`/detalhes/:idinstrumentos`): Tela específica para consultar todos os dados de um instrumento via ID.

   * Cadastro de Instrumentos (`/novo`): Formulário validado para inserção de novos itens no banco de dados.

   * Edição (Update) (`/editar/:idinstrumentos`): Recuperação de dados existentes para atualização dinâmica.

   * Exclusão (Delete): Remoção de registros com alerta de confirmação para segurança do usuário.
