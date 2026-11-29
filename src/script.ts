// importe da api.js traz as funcionalidades. 
import { listar, criar, deletar, atualizar, type Tarefa } from './api.js';

// Referências aos elementos do DOM
const formCadastro = document.getElementById('form-cadastro') as HTMLFormElement | null;
const inputTitulo = document.getElementById('input-titulo') as HTMLInputElement | null;
const checkConcluida = document.getElementById('check-concluida') as HTMLInputElement | null;
const btnCadastrar = document.getElementById('btn-cadastrar') as HTMLButtonElement | null;

const containerLoading = document.getElementById('estado-loading') as HTMLElement | null;
const containerSucesso = document.getElementById('estado-sucesso') as HTMLElement | null;
const containerErro = document.getElementById('estado-erro') as HTMLElement | null;
const msgErroTexto = document.getElementById('msg-erro-texto') as HTMLElement | null;
const btnTentarNovamente = document.getElementById('btn-tentar-novamente') as HTMLButtonElement | null;

const listaTarefas = document.getElementById('lista-tarefas') as HTMLUListElement | null;
const avisoVazio = document.getElementById('aviso-vazio') as HTMLElement | null;
const totalTarefasEl = document.getElementById('total-tarefas') as HTMLElement | null;
const totalConcluidasEl = document.getElementById('total-concluidas') as HTMLElement | null;

// Elementos do Modal de Edição (Desafio Bônus)
const modalEditar = document.getElementById('modal-editar') as HTMLElement | null;
const formEditar = document.getElementById('form-editar') as HTMLFormElement | null;
const editIdInput = document.getElementById('edit-id') as HTMLInputElement | null;
const editTituloInput = document.getElementById('edit-titulo') as HTMLInputElement | null;
const editConcluidaInput = document.getElementById('edit-concluida') as HTMLInputElement | null;
const modalIdLabel = document.getElementById('modal-id-label') as HTMLElement | null;
const btnCancelarEdicao = document.getElementById('btn-cancelar-edicao') as HTMLButtonElement | null;

// Elementos do Modal de Exclusão
const modalExcluir = document.getElementById('modal-excluir') as HTMLElement | null;
const excluirIdInput = document.getElementById('excluir-id') as HTMLInputElement | null;
const modalExcluirIdLabel = document.getElementById('modal-excluir-id-label') as HTMLElement | null;
const btnCancelarExclusao = document.getElementById('btn-cancelar-exclusao') as HTMLButtonElement | null;
const btnConfirmarExclusao = document.getElementById('btn-confirmar-exclusao') as HTMLButtonElement | null;

// Alternância de Tema: Modo Claro & Modo Escuro
const btnThemeToggle = document.getElementById('btn-theme-toggle') as HTMLButtonElement | null;
const themeIcon = btnThemeToggle ? (btnThemeToggle.querySelector('.theme-icon') as HTMLElement | null) : null;
const themeText = btnThemeToggle ? (btnThemeToggle.querySelector('.theme-text') as HTMLElement | null) : null;

type EstadoUI = 'loading' | 'success' | 'error';

/*
  Alterna a visibilidade dos 3 Estados Obrigatórios da Tela:
  - loading: Exibe indicador de carregamento
  - success: Exibe a lista ou o aviso de lista vazia
  - error: Exibe mensagem de erro e botão "Tentar novamente"
*/
function exibirEstado(estado: EstadoUI): void {
  containerLoading?.classList.toggle('oculto', estado !== 'loading');
  containerSucesso?.classList.toggle('oculto', estado !== 'success');
  containerErro?.classList.toggle('oculto', estado !== 'error');
}

/*
  Carrega as tarefas através do serviço api.ts
*/
async function carregarTarefas(): Promise<void> {
  exibirEstado('loading');
  try {
    const tarefas = await listar();
    renderizarLista(tarefas);
    exibirEstado('success');
  } catch (erro: unknown) {
    console.error('Falha ao carregar tarefas:', erro);
    if (msgErroTexto) {
      msgErroTexto.textContent = erro instanceof Error 
        ? erro.message 
        : 'Não foi possível carregar os dados do servidor.';
    }
    exibirEstado('error');
  }
}

/*
  Renderiza dinamicamente as tarefas na interface
 */
function renderizarLista(tarefas: Tarefa[]): void {
  if (!listaTarefas || !totalTarefasEl || !totalConcluidasEl || !avisoVazio) return;

  listaTarefas.innerHTML = '';

  totalTarefasEl.textContent = tarefas.length.toString();
  const concluidas = tarefas.filter(t => t.concluida).length;
  totalConcluidasEl.textContent = concluidas.toString();

  if (tarefas.length === 0) {
    avisoVazio.classList.remove('oculto');
    listaTarefas.classList.add('oculto');
    return;
  }

  avisoVazio.classList.add('oculto');
  listaTarefas.classList.remove('oculto');

  tarefas.forEach(tarefa => {
    const li = document.createElement('li');
    li.className = `tarefa-item ${tarefa.concluida ? 'concluida' : ''}`;
    li.id = `tarefa-${tarefa.id}`;

    li.innerHTML = `
      <div class="tarefa-conteudo">
        <input 
          type="checkbox" 
          class="toggle-status" 
          data-id="${tarefa.id}" 
          ${tarefa.concluida ? 'checked' : ''} 
          title="Marcar / Desmarcar como concluída"
        >
        <span class="tarefa-id">#${tarefa.id}</span>
        <span class="tarefa-titulo">${escapeHtml(tarefa.titulo)}</span>
        <span class="badge ${tarefa.concluida ? 'badge-concluida' : 'badge-pendente'}">
          ${tarefa.concluida ? '✓ Concluída' : '⏳ Pendente'}
        </span>
      </div>
      <div class="tarefa-acoes">
        <button 
          type="button" 
          class="btn btn-edit btn-sm btn-editar" 
          data-id="${tarefa.id}" 
          data-titulo="${escapeHtml(tarefa.titulo)}" 
          data-concluida="${tarefa.concluida}"
        >
          ✏️ Editar
        </button>
        <button 
          type="button" 
          class="btn btn-danger btn-sm btn-excluir" 
          data-id="${tarefa.id}"
        >
          🗑️ Excluir
        </button>
      </div>
    `;

    listaTarefas.appendChild(li);
  });
}

/*
  Escapa caracteres especiais para evitar XSS
*/
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/* Intercepta o envio do formulário de cadastro, limpa os campos com form.reset()
 e recarrega a lista dinamicamente
 */

 formCadastro?.addEventListener('submit', async (e: SubmitEvent) => {
  e.preventDefault();
  if (!inputTitulo || !btnCadastrar) return;

  const titulo = inputTitulo.value.trim();
  if (!titulo) return;

  btnCadastrar.disabled = true;
  try {
    await criar({
      titulo,
      concluida: checkConcluida?.checked ?? false
    });
    formCadastro.reset();
    await carregarTarefas();
  } catch (erro: unknown) {
    alert(erro instanceof Error ? erro.message : 'Erro ao cadastrar tarefa');
  } finally {
    btnCadastrar.disabled = false;
  }
});

/*
  Delegação de eventos para botões de Excluir, Editar e Toggle de status
 */
listaTarefas?.addEventListener('click', async (e: MouseEvent) => {
  const alvo = e.target as HTMLElement | null;
  if (!alvo) return;

  // Ação de Excluir vinculada ao data-id — abre modal de confirmação
  const btnExcluir = alvo.closest('.btn-excluir') as HTMLElement | null;
  if (btnExcluir) {
    const id = Number(btnExcluir.dataset.id);
    if (modalExcluir && excluirIdInput) {
      excluirIdInput.value = id.toString();
      if (modalExcluirIdLabel) modalExcluirIdLabel.textContent = `Registro #${id}`;
      modalExcluir.classList.add('ativo');
    }
    return;
  }

  // Ação de Editar vinculada ao data-id (Desafio Bônus)
  const btnEditar = alvo.closest('.btn-editar') as HTMLElement | null;
  if (btnEditar) {
    const id = Number(btnEditar.dataset.id);
    const titulo = btnEditar.dataset.titulo || '';
    const concluida = btnEditar.dataset.concluida === 'true';

    if (editIdInput && editTituloInput && editConcluidaInput && modalEditar) {
      editIdInput.value = id.toString();
      if (modalIdLabel) modalIdLabel.textContent = `Registro #${id}`;
      editTituloInput.value = titulo;
      editConcluidaInput.checked = concluida;
      modalEditar.classList.add('ativo');
      editTituloInput.focus();
    }
    return;
  }

  // Alternância rápida de conclusão diretamente pelo checkbox
  if (alvo.classList.contains('toggle-status')) {
    const checkbox = alvo as HTMLInputElement;
    const id = Number(checkbox.dataset.id);
    const novoStatus = checkbox.checked;
    try {
      await atualizar(id, { concluida: novoStatus });
      await carregarTarefas();
    } catch (erro: unknown) {
      checkbox.checked = !novoStatus;
      alert(erro instanceof Error ? erro.message : 'Erro ao atualizar status');
    }
  }
});

/*
 Submissão do formulário do modal de edição (PUT)
*/
formEditar?.addEventListener('submit', async (e: SubmitEvent) => {
  e.preventDefault();
  if (!editIdInput || !editTituloInput || !editConcluidaInput || !modalEditar) return;

  const id = Number(editIdInput.value);
  const titulo = editTituloInput.value.trim();
  const concluida = editConcluidaInput.checked;

  if (!titulo) return;

  try {
    await atualizar(id, { titulo, concluida });
    modalEditar.classList.remove('ativo');
    await carregarTarefas();
  } catch (erro: unknown) {
    alert(erro instanceof Error ? erro.message : 'Erro ao salvar alterações');
  }
});

btnCancelarEdicao?.addEventListener('click', () => {
  modalEditar?.classList.remove('ativo');
});

modalEditar?.addEventListener('click', (e: MouseEvent) => {
  if (e.target === modalEditar) {
    modalEditar.classList.remove('ativo');
  }
});

/*
  Modal de Confirmação de Exclusão
*/
btnConfirmarExclusao?.addEventListener('click', async () => {
  if (!excluirIdInput || !modalExcluir) return;

  const id = Number(excluirIdInput.value);
  btnConfirmarExclusao.disabled = true;
  try {
    await deletar(id);
    modalExcluir.classList.remove('ativo');
    await carregarTarefas();
  } catch (erro: unknown) {
    alert(erro instanceof Error ? erro.message : 'Erro ao excluir tarefa');
  } finally {
    btnConfirmarExclusao.disabled = false;
  }
});

btnCancelarExclusao?.addEventListener('click', () => {
  modalExcluir?.classList.remove('ativo');
});

modalExcluir?.addEventListener('click', (e: MouseEvent) => {
  if (e.target === modalExcluir) {
    modalExcluir.classList.remove('ativo');
  }
});

/*
  Botão "Tentar novamente" do estado de Erro
*/
btnTentarNovamente?.addEventListener('click', () => {
  carregarTarefas();
});

// ========================================================
// Alternância de Tema: Modo Claro & Modo Escuro
// ========================================================
function aplicarTema(tema: string): void {
  document.documentElement.setAttribute('data-theme', tema);
  try {
    localStorage.setItem('tema_preferido', tema);
  } catch {
    // Fallback caso localStorage esteja desabilitado
  }

  if (themeIcon && themeText) {
    if (tema === 'dark') {
      themeIcon.textContent = '☀️';
      themeText.textContent = 'Modo Claro';
    } else {
      themeIcon.textContent = '🌙';
      themeText.textContent = 'Modo Escuro';
    }
  }
}

// Inicialização do tema com persistência ou preferência do sistema operacional
let temaInicial = 'light';
try {
  const salvo = localStorage.getItem('tema_preferido');
  if (salvo === 'dark' || salvo === 'light') {
    temaInicial = salvo;
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    temaInicial = 'dark';
  }
} catch {
  temaInicial = 'light';
}
aplicarTema(temaInicial);

if (btnThemeToggle) {
  btnThemeToggle.addEventListener('click', () => {
    const temaAtual = document.documentElement.getAttribute('data-theme') || 'light';
    const novoTema = temaAtual === 'dark' ? 'light' : 'dark';
    aplicarTema(novoTema);
  });
}

// Inicia carregando as tarefas
carregarTarefas();
