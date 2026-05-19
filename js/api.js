/* api.js — Centralized API calls */

const API = 'http://localhost:5000/api';

async function apiFetch(endpoint, options = {}) {
    const res = await fetch(API + endpoint, {
        headers: { 'Content-Type': 'application/json', },
        ...options,
    });
    const data = await res.json();
    if (!res.ok) {
        const msg = data.erros ? data.erros.join(' | ') : (data.erro || 'Erro desconhecido.');
        throw new Error(msg);
    }
    return data;
}

async function apiFetchBlob(endpoint, options = {}) {
    const res = await fetch(API + endpoint, {
        headers: { 'Content-Type': 'application/json', },
        ...options,
    });
    if (!res.ok) {
        const ct = res.headers.get('Content-Type') || '';
        let msg = 'Erro desconhecido.';
        if (ct.includes('application/json')) {
            try {
                const data = await res.json();
                msg = data.erros ? data.erros.join(' | ') : (data.erro || msg);
            } catch (_) {}
        } else {
            try {
                const t = await res.text();
                if (t) msg = t.slice(0, 300);
            } catch (_) {}
        }
        throw new Error(msg);
    }
    return res.blob();
}

// PROJETOS
const ProjetosAPI = {
    listar:  ()       => apiFetch('/projetos/'),
    obter:   (id)     => apiFetch(`/projetos/${id}`),
    criar:   (dados)  => apiFetch('/projetos/', { method: 'POST', body: JSON.stringify(dados) }),
    editar:  (id, d)  => apiFetch(`/projetos/${id}`, { method: 'PUT', body: JSON.stringify(d) }),
    excluir: (id)     => apiFetch(`/projetos/${id}`, { method: 'DELETE' }),
};

// REQUISITOS
const RequisitosAPI = {
    listar:  (id_projeto) => apiFetch(`/requisitos/?id_projeto=${id_projeto}`),
    criar:   (dados)      => apiFetch('/requisitos/', { method: 'POST', body: JSON.stringify(dados) }),
    editar:  (id, d)      => apiFetch(`/requisitos/${id}`, { method: 'PUT', body: JSON.stringify(d) }),
    excluir: (id)         => apiFetch(`/requisitos/${id}`, { method: 'DELETE' }),
};

// USUARIOS
const UsuariosAPI = {
    listar:   ()      => apiFetch('/usuarios/'),
    login:    (dados) => apiFetch('/usuarios/login',   { method: 'POST', body: JSON.stringify(dados) }),
    cadastro: (dados) => apiFetch('/usuarios/cadastro', { method: 'POST', body: JSON.stringify(dados) }),
};

// VALIDAÇÕES
const ValidacoesAPI = {
    listar: (idRequisito) => apiFetch(`/validacoes/?id_requisito=${idRequisito}`),
    criar:  (dados)       => apiFetch('/validacoes/', { method: 'POST', body: JSON.stringify(dados) }),
};

// COMPARTILHAMENTOS
const CompartilhamentosAPI = {
    listar:  (id_usuario) => apiFetch(`/compartilhamentos/?id_usuario=${id_usuario}`),
    criar:   (dados)      => apiFetch('/compartilhamentos/', { method: 'POST', body: JSON.stringify(dados) }),
    remover: (id)         => apiFetch(`/compartilhamentos/${id}`, { method: 'DELETE' }),
};

// DOCUMENTAÇÃO
const DocumentacaoAPI = {
    listar: (idProjeto) => apiFetch(`/documentacao/?id_projeto=${idProjeto}`),
    gerar:  (idProjeto) => apiFetchBlob('/documentacao/gerar', {
        method: 'POST',
        body: JSON.stringify({ id_projeto: idProjeto }),
    }),
};

// Expõe no window: `const` global não vira propriedade de window; onclick / alguns
// ambientes só resolvem APIs ligadas a window.
Object.assign(window, {
    ProjetosAPI,
    RequisitosAPI,
    UsuariosAPI,
    ValidacoesAPI,
    DocumentacaoAPI,
    CompartilhamentosAPI,
});
