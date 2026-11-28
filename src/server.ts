import express, { Request, Response } from 'express';

const app = express();
const PORT = 3000;

// Middlewares obrigatórios
app.use(express.json());
app.use(express.static('.'));

// ==========================================
// TODO LIST
// ==========================================
export interface Tarefa {
  id: number;
  titulo: string;
  concluida: boolean;
}

export type CriarTarefaDTO = Omit<Tarefa, 'id'>;
export type AtualizarTarefaDTO = Partial<Omit<Tarefa, 'id'>>;

// Dados em memória com pelo menos 7 registros iniciais
let tarefas: Tarefa[] = [
  { id: 1, titulo: "Configurar TypeScript e Express", concluida: true },
  { id: 2, titulo: "Desenvolver API REST com métodos HTTP", concluida: true },
  { id: 3, titulo: "Testar minha API.", concluida: true },
  { id: 4, titulo: "Estudar inglês", concluida: false },
  { id: 5, titulo: "Fazer teste na API", concluida: false },
  { id: 6, titulo: "Fazer testes de segurança", concluida: false }
];

let proximoIdTarefa = tarefas.length +1;

// Rota GET /api/tarefas com delay artificial de 1 segundo (Loading visível)
app.get('/api/tarefas', (_req: Request, res: Response) => {
  setTimeout(() => {
    res.status(200).json(tarefas);
  }, 1000);
});

// Rota POST /api/tarefas com validação e DTO
app.post('/api/tarefas', (req: Request<{}, {}, CriarTarefaDTO>, res: Response) => {
  const { titulo, concluida } = req.body;

  if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
    return res.status(400).json({
      erro: "O campo 'titulo' é obrigatório e deve ser um texto preenchido."
    });
  }

  // Conversão segura de tipos booleanos
  const concluidaRaw = concluida as unknown;
  let concluidaBooleano = false;
  if (typeof concluidaRaw === 'boolean') {
    concluidaBooleano = concluidaRaw;
  } else if (typeof concluidaRaw === 'string') {
    concluidaBooleano = concluidaRaw.toLowerCase() === 'true' || concluidaRaw === '1';
  } else if (typeof concluidaRaw === 'number') {
    concluidaBooleano = concluidaRaw === 1;
  }

  const novaTarefa: Tarefa = {
    id: proximoIdTarefa++,
    titulo: titulo.trim(),
    concluida: concluidaBooleano
  };

  tarefas.push(novaTarefa);
  return res.status(201).json(novaTarefa);
});

// Rota PUT /api/tarefas/:id com atualização parcial
app.put('/api/tarefas/:id', (req: Request<{ id: string }, {}, AtualizarTarefaDTO>, res: Response) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ erro: "ID inválido. Deve ser um número." });
  }

  const tarefa = tarefas.find(t => t.id === id);
  if (!tarefa) {
    return res.status(404).json({ erro: `Tarefa com ID ${id} não encontrada.` });
  }

  const { titulo, concluida } = req.body;

  if (titulo !== undefined) {
    if (typeof titulo !== 'string' || titulo.trim() === '') {
      return res.status(400).json({ erro: "O campo 'titulo' não pode ser vazio." });
    }
    tarefa.titulo = titulo.trim();
  }

  if (concluida !== undefined) {
    const concluidaRaw = concluida as unknown;
    if (typeof concluidaRaw === 'boolean') {
      tarefa.concluida = concluidaRaw;
    } else if (typeof concluidaRaw === 'string') {
      tarefa.concluida = concluidaRaw.toLowerCase() === 'true' || concluidaRaw === '1';
    } else if (typeof concluidaRaw === 'number') {
      tarefa.concluida = concluidaRaw === 1;
    }
  }

  return res.status(200).json(tarefa);
});

// Rota DELETE /api/tarefas/:id com retorno 204
app.delete('/api/tarefas/:id', (req: Request<{ id: string }>, res: Response) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ erro: "ID inválido. Deve ser um número." });
  }

  const index = tarefas.findIndex(t => t.id === id);
  if (index === -1) {
    return res.status(404).json({ erro: `Tarefa com ID ${id} não encontrada.` });
  }

  tarefas.splice(index, 1);

  // Reenumera tudo a partir de 1 e reajusta o contador
  tarefas.forEach((t, i) => {
    t.id = i + 1;
  });
  proximoIdTarefa = tarefas.length > 0 
  ? Math.max(...tarefas.map(t => t.id)) + 1
  : 1;

  return res.status(204).send();
});

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ativo na porta ${PORT}: http://localhost:${PORT}`);
});
