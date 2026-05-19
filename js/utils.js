/* utils.js — Toast & Modal helpers */

// --- Toast ---
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
}

// --- Modal genérico ---
function openModal(html, onConfirm) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `<div class="modal">${html}</div>`;
    document.body.appendChild(overlay);

    overlay.querySelector('.btn-cancel')?.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });

    const confirmBtn = overlay.querySelector('.btn-confirm');
    if (confirmBtn && onConfirm) {
        confirmBtn.addEventListener('click', async () => {
            await onConfirm(overlay);
        });
    }

    return overlay;
}

// --- Confirm dialog ---
function confirmDialog(message, onConfirm) {
    const html = `
        <h3>Confirmar exclusão</h3>
        <p>${message}</p>
        <div class="modal-actions">
            <button class="btn-cancel">Cancelar</button>
            <button class="btn-confirm">Excluir</button>
        </div>
    `;
    openModal(html, async (overlay) => {
        await onConfirm();
        overlay.remove();
    });
}

// --- Status label helpers ---
function statusLabel(status) {
    const map = {
        Em_Andamento: 'Em Andamento',
        Finalizado: 'Finalizado',
        Pendente: 'Pendente',
        Aprovado: 'Aprovado',
        Negado: 'Negado',
        Funcional: 'Funcional',
        Nao_Funcional: 'Não Funcional',
        Solicitar_Ajuste: 'Solicitar Ajuste',
        Alta: 'Alta',
        Media: 'Média',
        Baixa: 'Baixa',
    };
    return map[status] || status;
}

// --- Session helpers ---
function getUsuario() {
    const raw = sessionStorage.getItem('usuario');
    return raw ? JSON.parse(raw) : null;
}

function requireAuth() {
    if (!getUsuario()) {
        window.location.href = 'index.html';
    }
}
