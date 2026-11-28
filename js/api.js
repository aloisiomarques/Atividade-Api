/*=======================================================
== Api typescript
=========================================================
*/
const BASE_URL = '/api/tarefas';
/*
  Busca todas as tarefas cadastradas no servidor.
  Dispara novo Error caso a resposta HTTP não seja ok (res.ok = false).
*/
export async function listar() {
    const res = await fetch(BASE_URL);
    if (!res.ok) {
        const detalhe = await obterMensagemErro(res, 'Não foi possível carregar as tarefas');
        throw new Error(detalhe);
    }
    return (await res.json());
}
/*
   Cadastra uma nova tarefa na API enviando os dados em formato JSON.
*/
export async function criar(dados) {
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
    return (await res.json());
}
/*
  Atualiza parcialmente uma tarefa existente via método PUT (Desafio Bônus).
 */
export async function atualizar(id, dados) {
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
    return (await res.json());
}
/*
   Remove uma tarefa pelo seu identificador único (:id).
 */
export async function deletar(id) {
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
async function obterMensagemErro(res, fallback) {
    try {
        const erroJson = (await res.json());
        return erroJson.erro || erroJson.message || `${fallback} (Código HTTP ${res.status})`;
    }
    catch {
        return `${fallback} (Código HTTP ${res.status} ${res.statusText})`;
    }
}
