# FazAí — Gerenciador de Tarefas

Uma aplicação Full Stack desenvolvida com **TypeScript, Node.js e Express**, que permite gerenciar tarefas por meio de uma API REST integrada a uma interface web.

O projeto foi desenvolvido como atividade prática da **SoulCode**, com o objetivo de aplicar conceitos de desenvolvimento de APIs, comunicação cliente-servidor, manipulação do DOM e operações HTTP.

## Funcionalidades

- **Listar tarefas:** consulta todas as tarefas cadastradas.
- **Cadastrar tarefas:** permite adicionar novas tarefas.
- **Editar tarefas:** atualiza o título e o status de uma tarefa.
- **Concluir tarefas:** permite marcar ou desmarcar tarefas como concluídas.
- **Excluir tarefas:** remove tarefas cadastradas.
- **Contadores dinâmicos:** apresenta o total de tarefas e quantas foram concluídas.
- **Tema claro e escuro:** permite alternar a aparência da aplicação.
- **Tratamento de erros:** apresenta mensagens quando ocorre alguma falha na comunicação com a API.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| HTML5 | Estrutura da aplicação |
| CSS3 | Estilização e responsividade |
| TypeScript | Desenvolvimento da lógica |
| Node.js | Ambiente de execução |
| Express | Criação da API REST |
| TSX | Execução de arquivos TypeScript |
| Fetch API | Comunicação entre frontend e backend |
| npm | Gerenciamento de dependências |

## Pré-requisitos

Antes de executar o projeto, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão LTS recomendada).
- npm (instalado junto com o Node.js).
- Git.

Para verificar se as ferramentas estão instaladas, execute:

```bash
node -v
npm -v
git --version
```

## Como executar o projeto

Siga as etapas abaixo para baixar e executar a aplicação em sua máquina.

### 1. Clonar o repositório

Abra o terminal e execute:

```bash
git clone https://github.com/aloisiomarques/Atividade-Api.git
```

### 2. Acessar a pasta do projeto

```bash
cd Atividade-Api
```

### 3. Instalar as dependências

Execute o comando:

```bash
npm install
```

Esse comando instalará todas as dependências necessárias, incluindo Express, TypeScript e TSX, conforme definido no `package.json`.

### 4. Compilar os arquivos TypeScript

Execute:

```bash
npm run build
```

Esse comando utiliza o compilador TypeScript (`tsc`) para transformar os arquivos `.ts` em arquivos JavaScript, que serão gerados na pasta `js`, conforme a configuração do `tsconfig.json`.

### 5. Iniciar o servidor

Após a compilação, execute:

```bash
npm start
```

Se tudo estiver funcionando corretamente, o terminal apresentará uma mensagem semelhante a:

```text
🚀 Servidor ativo na porta 3000:
http://localhost:3000
```

### 6. Acessar a aplicação

Abra seu navegador e acesse:

**http://localhost:3000**

Pronto! A aplicação estará disponível para utilização.

## Executando em modo desenvolvimento

Caso queira modificar o código e acompanhar as alterações durante o desenvolvimento, utilize:

```bash
npm run dev
```

Esse comando inicia o servidor com o recurso de monitoramento do TSX, reiniciando a aplicação quando os arquivos do servidor são modificados.

**Observação:** para refletir alterações feitas nos arquivos TypeScript do frontend (`script.ts` ou `api.ts`), execute novamente `npm run build`, pois o navegador utiliza os arquivos JavaScript compilados.

## Endpoints da API REST

A aplicação disponibiliza os seguintes endpoints:

| Método HTTP | Endpoint | Descrição |
|---|---|---|
| GET | `/api/tarefas` | Lista todas as tarefas |
| POST | `/api/tarefas` | Cadastra uma nova tarefa |
| PUT | `/api/tarefas/:id` | Atualiza uma tarefa existente |
| DELETE | `/api/tarefas/:id` | Exclui uma tarefa |

### Exemplo de estrutura de uma tarefa

Os dados são enviados e recebidos no formato JSON:

```json
{
  "id": 1,
  "titulo": "Estudar TypeScript",
  "concluida": false
}
```

### Exemplo de requisição POST

Para cadastrar uma tarefa:

```json
{
  "titulo": "Estudar Node.js",
  "concluida": false
}
```

### Exemplo de requisição PUT

Para atualizar uma tarefa:

```json
{
  "titulo": "Estudar TypeScript avançado",
  "concluida": true
}
```

## Estrutura do projeto

```text
Atividade-Api/
│
├── css/
│   └── style.css
│
├── src/
│   ├── api.ts
│   ├── script.ts
│   └── server.ts
│
├── js/                  # Gerada após a compilação
│   ├── api.js
│   └── script.js
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── .gitignore
```

### Responsabilidade dos principais arquivos

- `server.ts`: configura o servidor Express e implementa os endpoints da API REST.
- `api.ts`: centraliza as requisições HTTP realizadas pelo frontend.
- `script.ts`: controla a interface, os eventos e a manipulação do DOM.
- `index.html`: estrutura da interface da aplicação.
- `style.css`: define a aparência visual da aplicação.
- `tsconfig.json`: configura a compilação do TypeScript.
- `package.json`: gerencia as dependências e os scripts de execução.

## Observações importantes

- Os dados das tarefas são armazenados em memória no servidor, não sendo utilizado banco de dados nesta versão.
- Ao reiniciar o servidor, as alterações realizadas nas tarefas serão perdidas e os registros iniciais serão restaurados.
- A API utiliza a porta `3000` por padrão.
- A pasta `js` é gerada durante a compilação do TypeScript.

## Autor

**Aloisio Marques**

- GitHub: [@aloisiomarques](https://github.com/aloisiomarques)

---

Desenvolvido como atividade prática de Full Stack TypeScript — SoulCode Academy.
