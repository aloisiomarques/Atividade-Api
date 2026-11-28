/*=======================================================
== Api typescript
=========================================================
*/

export interface Tarefa {
  id: number;
  titulo: string;
  concluida: boolean;
}

export type CriarTarefaDTO = Omit<Tarefa, 'id'>;
export type AtualizarTarefaDTO = Partial<Omit<Tarefa, 'id'>>;

const BASE_URL = '/api/tarefas';

/*
  Busca todas as tarefas cadastradas no servidor.
  Dispara novo Error caso a resposta HTTP não seja ok (res.ok = false).
*/
export async function listar(): Promise<Tarefa[]> {
  const res = await fetch(BASE_URL);

  if (!res.ok) {
    const detalhe = await obterMensagemErro(res, 'Não foi possível carregar as tarefas');
    throw new Error(detalhe);
  }

  return (await res.json()) as Tarefa[];
}

/*
   Cadastra uma nova tarefa na API enviando os dados em formato JSON.
*/
export async function criar(dados: CriarTarefaDTO): Promise<Tarefa> {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(dados)
  });

  if (!res.ok) {
    const detalhe = await obterMensagemErro(res, 'Não foi possível cadastrar a tarefa');
    throw new Error(detalhe);
  }

  return (await res.json()) as Tarefa;
}

/*
  Atualiza parcialmente uma tarefa existente via método PUT (Desafio Bônus).
 */
export async function atualizar(id: number, dados: AtualizarTarefaDTO): Promise<Tarefa> {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(dados)
  });

  if (!res.ok) {
    const detalhe = await obterMensagemErro(res, `Não foi possível atualizar a tarefa #${id}`);
    throw new Error(detalhe);
  }

  return (await res.json()) as Tarefa;
}

/*
   Remove uma tarefa pelo seu identificador único (:id).
 */
export async function deletar(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE'
  });

  if (!res.ok) {
    const detalhe = await obterMensagemErro(res, `Não foi possível excluir a tarefa #${id}`);
    throw new Error(detalhe);
  }
}

/*
   Extrai mensagem de erro formatada retornada pelo servidor (JSON ou status HTTP).
 */
async function obterMensagemErro(res: Response, fallback: string): Promise<string> {
  try {
    const erroJson = (await res.json()) as { erro?: string; message?: string };
    return erroJson.erro || erroJson.message || `${fallback} (Código HTTP ${res.status})`;
  } catch {
    return `${fallback} (Código HTTP ${res.status} ${res.statusText})`;
  }
}
