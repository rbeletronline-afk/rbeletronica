// ============================================
// SECURETECH APP - Sistema de Propostas e Serviços
// Segurança Eletrônica
// ============================================

const AppData = {
  clientes: [
    { id: 1, nome: 'Condomínio Residencial Solaris', contato: 'João Silva', telefone: '(11) 98765-4321', email: 'joao@condosolaris.com', tipo: 'Condomínio', endereco: 'R. das Flores, 150 - São Paulo/SP' },
    { id: 2, nome: 'Supermercado Bom Preço', contato: 'Maria Oliveira', telefone: '(11) 91234-5678', email: 'maria@bompreco.com', tipo: 'Comércio', endereco: 'Av. Brasil, 2000 - São Paulo/SP' },
    { id: 3, nome: 'Indústria Metalúrgica ABC', contato: 'Carlos Santos', telefone: '(11) 99876-5432', email: 'carlos@abcmetal.com', tipo: 'Indústria', endereco: 'R. Industrial, 500 - Guarulhos/SP' },
    { id: 4, nome: 'Residência Família Pereira', contato: 'Ana Pereira', telefone: '(11) 95555-4444', email: 'ana.pereira@email.com', tipo: 'Residencial', endereco: 'R. dos Ipês, 78 - São Paulo/SP' },
    { id: 5, nome: 'Escola Futuro Brilhante', contato: 'Pedro Costa', telefone: '(11) 93333-2222', email: 'pedro@futurobrilhante.edu.br', tipo: 'Institucional', endereco: 'R. da Educação, 300 - São Paulo/SP' },
  ],

  propostas: [
    { id: 1, clienteId: 1, numero: 'PROP-2026-001', data: '2026-05-15', validade: '2026-05-30', valor: 15680.00, status: 'aprovada', descricao: 'Sistema completo de CFTV + controle de acesso', itens: [
      { id: 101, equipamentoId: 1, descricao: 'Câmera IP Bullet 4MP Hikvision', quantidade: 8, preco: 450.00 },
      { id: 102, equipamentoId: 3, descricao: 'NVR 16 Canais 4K Dahua', quantidade: 1, preco: 2800.00 },
      { id: 103, equipamentoId: 5, descricao: 'Controle de Acesso Biométrico Intelbras', quantidade: 2, preco: 890.00 }
    ]},
    { id: 2, clienteId: 2, numero: 'PROP-2026-002', data: '2026-05-18', validade: '2026-06-02', valor: 23450.00, status: 'pendente', descricao: 'Câmeras IP + alarme perimetral', itens: [
      { id: 201, equipamentoId: 1, descricao: 'Câmera IP Bullet 4MP Hikvision', quantidade: 12, preco: 450.00 },
      { id: 202, equipamentoId: 6, descricao: 'Central de Alarme + Sensores Paradox', quantidade: 1, preco: 1450.00 },
      { id: 203, equipamentoId: 7, descricao: 'Cabo de Rede CAT6 Furukawa', quantidade: 500, preco: 3.50 }
    ]},
    { id: 3, clienteId: 3, numero: 'PROP-2026-003', data: '2026-05-20', validade: '2026-06-04', valor: 45600.00, status: 'andamento', descricao: 'Sistema integrado CFTV + alarme + controle de acesso', itens: [
      { id: 301, equipamentoId: 1, descricao: 'Câmera IP Bullet 4MP Hikvision', quantidade: 20, preco: 450.00 },
      { id: 302, equipamentoId: 2, descricao: 'Câmera IP Dome 2MP Intelbras', quantidade: 10, preco: 320.00 },
      { id: 303, equipamentoId: 3, descricao: 'NVR 16 Canais 4K Dahua', quantidade: 2, preco: 2800.00 },
      { id: 304, equipamentoId: 5, descricao: 'Controle de Acesso Biométrico Intelbras', quantidade: 4, preco: 890.00 },
      { id: 305, equipamentoId: 6, descricao: 'Central de Alarme + Sensores Paradox', quantidade: 2, preco: 1450.00 }
    ]},
    { id: 4, clienteId: 4, numero: 'PROP-2026-004', data: '2026-05-22', validade: '2026-06-06', valor: 8900.00, status: 'aprovada', descricao: 'Kit residencial 4 câmeras + alarme', itens: [
      { id: 401, equipamentoId: 2, descricao: 'Câmera IP Dome 2MP Intelbras', quantidade: 4, preco: 320.00 },
      { id: 402, equipamentoId: 6, descricao: 'Central de Alarme + Sensores Paradox', quantidade: 1, preco: 1450.00 }
    ]},
    { id: 5, clienteId: 5, numero: 'PROP-2026-005', data: '2026-05-25', validade: '2026-06-09', valor: 18700.00, status: 'pendente', descricao: 'CFTV escolar com monitoramento remoto', itens: [
      { id: 501, equipamentoId: 1, descricao: 'Câmera IP Bullet 4MP Hikvision', quantidade: 10, preco: 450.00 },
      { id: 502, equipamentoId: 3, descricao: 'NVR 16 Canais 4K Dahua', quantidade: 1, preco: 2800.00 },
      { id: 503, equipamentoId: 4, descricao: 'Switch PoE 16 Portas TP-Link', quantidade: 1, preco: 1200.00 }
    ]},
    { id: 6, clienteId: 1, numero: 'PROP-2026-006', data: '2026-05-28', validade: '2026-06-12', valor: 3200.00, status: 'rejeitada', descricao: 'Manutenção preventiva anual', itens: [] },
  ],

  servicos: [
    { id: 1, clienteId: 1, tipo: 'Instalação', descricao: 'Instalação CFTV Condomínio Solaris', dataInicio: '2026-05-20', dataFim: '2026-06-05', status: 'concluida', tecnico: 'Roberto Lima', prioridade: 'media' },
    { id: 2, clienteId: 2, tipo: 'Instalação', descricao: 'Instalação sistema Bom Preço', dataInicio: '2026-06-01', dataFim: '2026-06-10', status: 'andamento', tecnico: 'Roberto Lima', prioridade: 'alta' },
    { id: 3, clienteId: 4, tipo: 'Manutenção', descricao: 'Manutenção preventiva trimestral', dataInicio: '2026-05-30', dataFim: '2026-05-30', status: 'aguardando', tecnico: 'Marcos Souza', prioridade: 'baixa' },
    { id: 4, clienteId: 3, tipo: 'Instalação', descricao: 'Instalação sistema integrado ABC', dataInicio: '2026-06-03', dataFim: '2026-06-20', status: 'aguardando', tecnico: 'Roberto Lima', prioridade: 'alta' },
    { id: 5, clienteId: 5, tipo: 'Visita Técnica', descricao: 'Levantamento Escola Futuro Brilhante', dataInicio: '2026-05-30', dataFim: '2026-05-30', status: 'andamento', tecnico: 'Marcos Souza', prioridade: 'media' },
  ],

  equipamentos: [
    { id: 1, codigo: 'CAM-IP-4MP', nome: 'Câmera IP Bullet 4MP', marca: 'Hikvision', preco: 450.00, categoria: 'CFTV' },
    { id: 2, codigo: 'CAM-DOME-2MP', nome: 'Câmera IP Dome 2MP', marca: 'Intelbras', preco: 320.00, categoria: 'CFTV' },
    { id: 3, codigo: 'NVR-16CH', nome: 'NVR 16 Canais 4K', marca: 'Dahua', preco: 2800.00, categoria: 'Gravador' },
    { id: 4, codigo: 'SW-POE-16', nome: 'Switch PoE 16 Portas', marca: 'TP-Link', preco: 1200.00, categoria: 'Rede' },
    { id: 5, codigo: 'CTRL-BIO', nome: 'Controle de Acesso Biométrico', marca: 'Intelbras', preco: 890.00, categoria: 'Acesso' },
    { id: 6, codigo: 'ALR-CENTRAL', nome: 'Central de Alarme + Sensores', marca: 'Paradox', preco: 1450.00, categoria: 'Alarme' },
    { id: 7, codigo: 'CAB-CAT6', nome: 'Cabo de Rede CAT6 (metro)', marca: 'Furukawa', preco: 3.50, categoria: 'Cabos' },
    { id: 8, codigo: 'FONTE-12V', nome: 'Fonte 12V/5A Estabilizada', marca: 'Intelbras', preco: 85.00, categoria: 'Energia' },
  ],

  recibos: [
    { id: 1, numero: 'REC-2026-001', clienteId: 1, propostaId: 1, valor: 7840.00, data: '2026-05-25', dataVencimento: '2026-06-10', formaPagamento: 'Transferência Bancária', descricao: 'Sinal - Instalação CFTV Condomínio Solaris', status: 'pago', dataPagamento: '2026-05-26' },
    { id: 2, numero: 'REC-2026-002', clienteId: 2, propostaId: 2, valor: 5000.00, data: '2026-05-28', dataVencimento: '2026-06-15', formaPagamento: 'Boleto Bancário', descricao: 'Entrada - Sistema CFTV Supermercado Bom Preço', status: 'pendente', dataPagamento: null },
    { id: 3, numero: 'REC-2026-003', clienteId: 4, propostaId: 4, valor: 8900.00, data: '2026-05-30', dataVencimento: '2026-06-15', formaPagamento: 'Cartão de Crédito - 12x', descricao: 'Pagamento integral - Kit Residencial Família Pereira', status: 'pago', dataPagamento: '2026-05-30' },
    { id: 4, numero: 'REC-2026-004', clienteId: 1, propostaId: 1, valor: 7840.00, data: '2026-06-05', dataVencimento: '2026-06-20', formaPagamento: 'Transferência Bancária', descricao: 'Saldo - Instalação CFTV Condomínio Solaris', status: 'pendente', dataPagamento: null },
    { id: 5, numero: 'REC-2026-005', clienteId: 3, propostaId: 3, valor: 15000.00, data: '2026-06-01', dataVencimento: '2026-06-15', formaPagamento: 'Boleto Bancário', descricao: 'Entrada - Sistema Integrado Indústria ABC', status: 'pendente', dataPagamento: null },
  ],

  nextIds: { clientes: 6, propostas: 7, servicos: 6, recibos: 6 }
};

const Utils = {
  formatCurrency: (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value),
  formatDate: (dateStr) => { if (!dateStr) return '-'; const [y, m, d] = dateStr.split('-'); return `${d}/${m}/${y}`; },
  generateId: (prefix) => { const d = new Date(); return `${prefix}-${d.getFullYear()}-${Math.floor(Math.random()*900)+100}`; },
  getClienteName: (id) => { const c = AppData.clientes.find(x => x.id === id); return c ? c.nome : 'N/A'; },
  getStatusLabel: (s) => ({ pendente:'Pendente', aprovada:'Aprovada', rejeitada:'Rejeitada', andamento:'Em Andamento', concluida:'Concluída', aguardando:'Aguardando', pago:'Pago', cancelado:'Cancelado' }[s] || s),
  getPriorityLabel: (p) => ({ alta:'Alta', media:'Média', baixa:'Baixa' }[p] || p)
};

function showToast(msg, type='success') {
  const box = document.querySelector('.toast-container') || (() => { const d = document.createElement('div'); d.className='toast-container'; document.body.appendChild(d); return d; })();
  const t = document.createElement('div'); t.className=`toast ${type}`; t.innerHTML=`<i class="fas ${type==='success'?'fa-check-circle':type==='error'?'fa-times-circle':'fa-exclamation-triangle'}"></i><span>${msg}</span>`;
  box.appendChild(t); setTimeout(() => { t.style.opacity='0'; t.style.transform='translateX(100%)'; setTimeout(() => t.remove(), 300); }, 3000);
}

function navigateTo(page) {
  document.querySelectorAll('.nav-item').forEach(el => { el.classList.remove('active'); if (el.dataset.page === page) el.classList.add('active'); });
  document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
  const target = document.getElementById(`page-${page}`);
  if (target) { target.classList.add('active'); target.classList.add('animate-in'); }
  const info = { dashboard:{t:'Dashboard',s:'Visão geral'}, clientes:{t:'Clientes',s:'Gerencie clientes'}, propostas:{t:'Propostas',s:'Propostas comerciais'}, servicos:{t:'Serviços',s:'Ordens de serviço'}, recibos:{t:'Recibos',s:'Controle de recebimentos'}, financeiro:{t:'Financeiro',s:'Movimentação financeira'} }[page];
  if (info) { const h1 = document.querySelector('.page-title h1'); const p = document.querySelector('.page-title p'); if (h1) h1.textContent = info.t; if (p) p.textContent = info.s; }
  if (page === 'dashboard') loadDashboard();
  if (page === 'clientes') loadClientes();
  if (page === 'propostas') loadPropostas();
  if (page === 'servicos') loadServicos();
  if (page === 'recibos') loadRecibos();
  if (page === 'financeiro') loadFinanceiro();
}

function closeModal(id) { const el = document.getElementById(id); if (el) el.classList.remove('active'); }

// ============================================
// DASHBOARD
// ============================================
function loadDashboard() {
  const elC = document.getElementById('dash-clientes'); if (elC) elC.textContent = AppData.clientes.length;
  const elP = document.getElementById('dash-propostas'); if (elP) elP.textContent = AppData.propostas.length;
  const elA = document.getElementById('dash-aprovadas'); if (elA) elA.textContent = AppData.propostas.filter(p => p.status === 'aprovada').length;
  const elR = document.getElementById('dash-receita'); if (elR) elR.textContent = Utils.formatCurrency(AppData.propostas.filter(p => p.status === 'aprovada').reduce((s, p) => s + p.valor, 0));
  const elS = document.getElementById('dash-servicos'); if (elS) elS.textContent = AppData.servicos.filter(s => s.status !== 'concluida').length;
  const rec = document.getElementById('dash-propostas-recentes');
  if (rec) rec.innerHTML = AppData.propostas.sort((a, b) => new Date(b.data) - new Date(a.data)).slice(0, 5).map(p => {
    const c = AppData.clientes.find(x => x.id === p.clienteId);
    return `<tr><td><strong>${p.numero}</strong></td><td>${c ? c.nome : 'N/A'}</td><td>${Utils.formatCurrency(p.valor)}</td><td><span class="status status-${p.status}">${Utils.getStatusLabel(p.status)}</span></td><td>${Utils.formatDate(p.data)}</td></tr>`;
  }).join('') || `<tr><td colspan="5" style="text-align:center;padding:30px">Nenhuma proposta</td></tr>`;
  const serv = document.getElementById('dash-servicos-andamento');
  if (serv) serv.innerHTML = AppData.servicos.filter(s => s.status === 'andamento' || s.status === 'aguardando').slice(0, 5).map(s => {
    const c = AppData.clientes.find(x => x.id === s.clienteId);
    return `<tr><td><strong>${s.tipo}</strong></td><td>${c ? c.nome : 'N/A'}</td><td>${s.descricao}</td><td><span class="priority priority-${s.prioridade}">${Utils.getPriorityLabel(s.prioridade)}</span></td><td><span class="status status-${s.status}">${Utils.getStatusLabel(s.status)}</span></td></tr>`;
  }).join('') || `<tr><td colspan="5" style="text-align:center;padding:30px">Nenhum serviço</td></tr>`;
}

// ============================================
// CLIENTES
// ============================================
function loadClientes() { renderClientesTable(AppData.clientes); }
function renderClientesTable(lista) {
  const tbody = document.getElementById('clientes-table-body'); if (!tbody) return;
  if (!lista.length) { tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><i class="fas fa-users"></i><h3>Nenhum cliente</h3></div></td></tr>`; return; }
  tbody.innerHTML = lista.map(c => `<tr><td><strong>${c.nome}</strong></td><td>${c.contato}</td><td>${c.telefone}</td><td>${c.email}</td><td><span class="status status-aprovada" style="background:rgba(0,172,193,0.1);color:var(--secondary)">${c.tipo}</span></td><td><div class="action-btns"><button class="action-btn view" onclick="viewCliente(${c.id})" title="Ver"><i class="fas fa-eye"></i></button><button class="action-btn edit" onclick="editCliente(${c.id})" title="Editar"><i class="fas fa-edit"></i></button><button class="action-btn delete" onclick="deleteCliente(${c.id})" title="Excluir"><i class="fas fa-trash"></i></button></div></td></tr>`).join('');
}
function openClienteModal(id = null) {
  const modal = document.getElementById('modal-cliente'); const form = document.getElementById('form-cliente'); const title = document.getElementById('modal-cliente-title');
  if (!modal || !form) return; form.reset(); const fid = document.getElementById('cliente-id'); if (fid) fid.value = '';
  if (id) { const c = AppData.clientes.find(x => x.id === id); if (c) { title.textContent = 'Editar Cliente'; if (fid) fid.value = c.id; const map = { 'cliente-nome': c.nome, 'cliente-contato': c.contato, 'cliente-telefone': c.telefone, 'cliente-email': c.email, 'cliente-tipo': c.tipo, 'cliente-endereco': c.endereco }; for (const [k, v] of Object.entries(map)) { const el = document.getElementById(k); if (el) el.value = v; } } }
  else { title.textContent = 'Novo Cliente'; }
  modal.classList.add('active');
}
function saveCliente(e) {
  e.preventDefault(); const id = document.getElementById('cliente-id')?.value;
  const data = { nome: document.getElementById('cliente-nome')?.value || '', contato: document.getElementById('cliente-contato')?.value || '', telefone: document.getElementById('cliente-telefone')?.value || '', email: document.getElementById('cliente-email')?.value || '', tipo: document.getElementById('cliente-tipo')?.value || '', endereco: document.getElementById('cliente-endereco')?.value || '' };
  if (id) { const idx = AppData.clientes.findIndex(c => c.id == id); if (idx !== -1) { AppData.clientes[idx] = { ...AppData.clientes[idx], ...data }; showToast('Cliente atualizado!'); } }
  else { AppData.clientes.push({ id: AppData.nextIds.clientes++, ...data }); showToast('Cliente cadastrado!'); }
  closeModal('modal-cliente'); loadClientes();
}
function viewCliente(id) { const c = AppData.clientes.find(x => x.id === id); if (!c) return; const p = AppData.propostas.filter(x => x.clienteId === id).length; const s = AppData.servicos.filter(x => x.clienteId === id).length; alert(`CLIENTE: ${c.nome}\n\nContato: ${c.contato}\nTel: ${c.telefone}\nEmail: ${c.email}\nTipo: ${c.tipo}\nEnd: ${c.endereco}\n\nPropostas: ${p}\nServiços: ${s}`); }
function editCliente(id) { openClienteModal(id); }
function deleteCliente(id) { if (confirm('Excluir cliente?')) { AppData.clientes = AppData.clientes.filter(c => c.id !== id); showToast('Cliente excluído!'); loadClientes(); } }
function filterClientes() { const v = document.getElementById('search-clientes')?.value.toLowerCase() || ''; renderClientesTable(AppData.clientes.filter(c => c.nome.toLowerCase().includes(v) || c.contato.toLowerCase().includes(v) || c.telefone.includes(v))); }

// ============================================
// PROPOSTAS COMERCIAIS COM CATÁLOGO DE EQUIPAMENTOS
// ============================================
let propostaItems = [];

function loadPropostas() { renderPropostasTable(AppData.propostas); }
function renderPropostasTable(lista) {
  const tbody = document.getElementById('propostas-table-body'); if (!tbody) return;
  if (!lista.length) { tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><i class="fas fa-file-invoice"></i><h3>Nenhuma proposta</h3></div></td></tr>`; return; }
  tbody.innerHTML = lista.map(p => {
    const c = AppData.clientes.find(x => x.id === p.clienteId);
    const itemCount = p.itens ? p.itens.length : 0;
    return `<tr><td><strong>${p.numero}</strong></td><td>${c ? c.nome : 'N/A'}</td><td>${p.descricao}<br><small style="color:var(--gray-600)">${itemCount} item(s)</small></td><td>${Utils.formatCurrency(p.valor)}</td><td><span class="status status-${p.status}">${Utils.getStatusLabel(p.status)}</span></td><td>${Utils.formatDate(p.validade)}</td><td><div class="action-btns"><button class="action-btn view" onclick="viewProposta(${p.id})" title="Ver"><i class="fas fa-eye"></i></button><button class="action-btn edit" onclick="editProposta(${p.id})" title="Editar"><i class="fas fa-edit"></i></button><button class="action-btn pdf" onclick="generatePDF(${p.id})" title="PDF"><i class="fas fa-file-pdf"></i></button><button class="action-btn delete" onclick="deleteProposta(${p.id})" title="Excluir"><i class="fas fa-trash"></i></button></div></td></tr>`;
  }).join('');
}

function openPropostaModal(id = null) {
  const modal = document.getElementById('modal-proposta'); const form = document.getElementById('form-proposta'); const title = document.getElementById('modal-proposta-title');
  if (!modal || !form) return; form.reset(); const fid = document.getElementById('proposta-id'); if (fid) fid.value = '';
  propostaItems = []; renderPropostaItems(); renderEquipamentoSelector();
  const sel = document.getElementById('proposta-cliente'); if (sel) sel.innerHTML = '<option value="">Selecione</option>' + AppData.clientes.map(c => `<option value="${c.id}">${c.nome}</option>`).join('');
  if (id) {
    const p = AppData.propostas.find(x => x.id === id); if (p) {
      title.textContent = 'Editar Proposta'; if (fid) fid.value = p.id;
      const fc = document.getElementById('proposta-cliente'); if (fc) fc.value = p.clienteId;
      const fd = document.getElementById('proposta-descricao'); if (fd) fd.value = p.descricao;
      const fv = document.getElementById('proposta-validade'); if (fv) fv.value = p.validade;
      const fs = document.getElementById('proposta-status'); if (fs) fs.value = p.status;
      const fn = document.getElementById('proposta-numero'); if (fn) fn.value = p.numero;
      const fdt = document.getElementById('proposta-data'); if (fdt) fdt.value = p.data;
      if (p.itens && p.itens.length) { propostaItems = p.itens.map(it => ({...it})); renderPropostaItems(); }
    }
  } else {
    title.textContent = 'Nova Proposta';
    const fn = document.getElementById('proposta-numero'); if (fn) fn.value = Utils.generateId('PROP');
    const fdt = document.getElementById('proposta-data'); if (fdt) fdt.value = new Date().toISOString().split('T')[0];
    const fv = document.getElementById('proposta-validade'); if (fv) fv.value = new Date(Date.now() + 15*24*60*60*1000).toISOString().split('T')[0];
  }
  modal.classList.add('active');
}

// Renderiza o seletor de equipamentos do catálogo
function renderEquipamentoSelector() {
  const container = document.getElementById('equipamento-selector');
  if (!container) return;
  const categorias = [...new Set(AppData.equipamentos.map(e => e.categoria))];
  container.innerHTML = `
    <div style="margin-bottom: 12px;">
      <label style="font-size: 13px; font-weight: 600; color: var(--gray-600); text-transform: uppercase; display: block; margin-bottom: 8px;">Catálogo de Equipamentos</label>
      <div class="search-box" style="margin-bottom: 10px;">
        <input type="text" id="search-equipamento" placeholder="Buscar equipamento..." oninput="filterEquipamentoCatalog()" style="width: 100%;">
      </div>
    </div>
    <div id="equipamento-catalog-list" style="max-height: 200px; overflow-y: auto; border: 1px solid var(--gray-300); border-radius: var(--radius-sm);">
      ${categorias.map(cat => `
        <div style="background: var(--gray-100); padding: 6px 12px; font-size: 11px; font-weight: 600; color: var(--gray-600); text-transform: uppercase;">${cat}</div>
        ${AppData.equipamentos.filter(e => e.categoria === cat).map(e => `
          <div class="equipamento-catalog-item" data-id="${e.id}" style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; border-bottom: 1px solid var(--gray-200); cursor: pointer; transition: all 0.2s;" onclick="addEquipamentoToProposta(${e.id})" onmouseover="this.style.background='rgba(0,172,193,0.05)'" onmouseout="this.style.background='white'">
            <div>
              <div style="font-size: 13px; font-weight: 600; color: var(--dark);">${e.nome}</div>
              <div style="font-size: 11px; color: var(--gray-600);">${e.codigo} | ${e.marca}</div>
            </div>
            <div style="text-align: right;">
              <div style="font-size: 13px; font-weight: 700; color: var(--primary);">${Utils.formatCurrency(e.preco)}</div>
              <div style="font-size: 11px; color: var(--gray-600);"><i class="fas fa-plus-circle" style="color: var(--secondary);"></i> Adicionar</div>
            </div>
          </div>
        `).join('')}
      `).join('')}
    </div>
  `;
}

function filterEquipamentoCatalog() {
  const search = document.getElementById('search-equipamento')?.value.toLowerCase() || '';
  document.querySelectorAll('.equipamento-catalog-item').forEach(el => {
    const nome = el.querySelector('div div').textContent.toLowerCase();
    const codigo = el.querySelector('div div:last-child').textContent.toLowerCase();
    el.style.display = (nome.includes(search) || codigo.includes(search)) ? 'flex' : 'none';
  });
}

function addEquipamentoToProposta(equipId) {
  const eq = AppData.equipamentos.find(e => e.id === equipId);
  if (!eq) return;
  const existing = propostaItems.find(item => item.equipamentoId === equipId);
  if (existing) {
    existing.quantidade++;
    showToast(`Quantidade de ${eq.nome} aumentada!`, 'warning');
  } else {
    propostaItems.push({
      id: Date.now() + Math.random(),
      equipamentoId: eq.id,
      descricao: `${eq.nome} (${eq.marca})`,
      quantidade: 1,
      preco: eq.preco
    });
    showToast(`${eq.nome} adicionado!`);
  }
  renderPropostaItems();
}

function addPropostaItem() {
  propostaItems.push({ id: Date.now() + Math.random(), equipamentoId: null, descricao: '', quantidade: 1, preco: 0 });
  renderPropostaItems();
}

function renderPropostaItems() {
  const container = document.getElementById('proposta-items-list'); if (!container) return;
  if (!propostaItems.length) { container.innerHTML = '<p style="text-align:center;color:var(--gray-600);padding:20px;">Nenhum item. Selecione do catálogo ou adicione manualmente.</p>'; updatePropostaTotal(); return; }
  container.innerHTML = `
    <div class="item-row header"><div>Item</div><div>Qtd</div><div>Preço Unit.</div><div>Total</div><div></div></div>
    ${propostaItems.map((item, idx) => `<div class="item-row">
      <input type="text" value="${item.descricao}" placeholder="Descrição do item" onchange="updateItem(${idx}, 'descricao', this.value)" style="${item.equipamentoId ? 'background: rgba(0,172,193,0.05);' : ''}">
      <input type="number" min="1" value="${item.quantidade}" onchange="updateItem(${idx}, 'quantidade', this.value)">
      <input type="number" min="0" step="0.01" value="${item.preco}" onchange="updateItem(${idx}, 'preco', this.value)">
      <div class="item-total">${Utils.formatCurrency(item.quantidade * item.preco)}</div>
      <button type="button" class="action-btn delete" onclick="removeItem(${idx})" title="Remover"><i class="fas fa-times"></i></button>
    </div>`).join('')}
  `;
  updatePropostaTotal();
}

function updateItem(idx, field, value) {
  propostaItems[idx][field] = field === 'descricao' ? value : parseFloat(value) || 0;
  renderPropostaItems();
}
function removeItem(idx) { propostaItems.splice(idx, 1); renderPropostaItems(); }
function updatePropostaTotal() { const total = propostaItems.reduce((s, i) => s + (i.quantidade * i.preco), 0); const el = document.getElementById('proposta-total'); if (el) el.textContent = Utils.formatCurrency(total); }

function saveProposta(e) {
  e.preventDefault(); const id = document.getElementById('proposta-id')?.value;
  const clienteId = parseInt(document.getElementById('proposta-cliente')?.value);
  if (!clienteId) { showToast('Selecione um cliente!', 'error'); return; }
  const valorTotal = propostaItems.reduce((s, i) => s + (i.quantidade * i.preco), 0);
  const data = { clienteId, numero: document.getElementById('proposta-numero')?.value || '', data: document.getElementById('proposta-data')?.value || '', validade: document.getElementById('proposta-validade')?.value || '', descricao: document.getElementById('proposta-descricao')?.value || '', valor: valorTotal, status: document.getElementById('proposta-status')?.value || 'pendente', itens: [...propostaItems] };
  if (id) { const idx = AppData.propostas.findIndex(p => p.id == id); if (idx !== -1) { AppData.propostas[idx] = { ...AppData.propostas[idx], ...data }; showToast('Proposta atualizada!'); } }
  else { AppData.propostas.push({ id: AppData.nextIds.propostas++, ...data }); showToast('Proposta criada!'); }
  closeModal('modal-proposta'); loadPropostas();
}
function viewProposta(id) { const p = AppData.propostas.find(x => x.id === id); if (!p) return; const c = AppData.clientes.find(x => x.id === p.clienteId); const itensList = p.itens && p.itens.length ? p.itens.map((it, i) => `${i+1}. ${it.descricao} - ${it.quantidade}x ${Utils.formatCurrency(it.preco)} = ${Utils.formatCurrency(it.quantidade * it.preco)}`).join('\n') : 'Nenhum item'; alert(`PROPOSTA: ${p.numero}\n\nCliente: ${c ? c.nome : 'N/A'}\nDescrição: ${p.descricao}\nValor: ${Utils.formatCurrency(p.valor)}\nStatus: ${Utils.getStatusLabel(p.status)}\nData: ${Utils.formatDate(p.data)}\nValidade: ${Utils.formatDate(p.validade)}\n\nITENS:\n${itensList}`); }
function editProposta(id) { openPropostaModal(id); }
function deleteProposta(id) { if (confirm('Excluir proposta?')) { AppData.propostas = AppData.propostas.filter(p => p.id !== id); showToast('Proposta excluída!'); loadPropostas(); } }
function filterPropostas() { const s = document.getElementById('search-propostas')?.value.toLowerCase() || ''; const st = document.getElementById('filter-status')?.value || ''; let f = AppData.propostas; if (s) f = f.filter(p => { const c = AppData.clientes.find(x => x.id === p.clienteId); return p.numero.toLowerCase().includes(s) || (c && c.nome.toLowerCase().includes(s)) || p.descricao.toLowerCase().includes(s); }); if (st) f = f.filter(p => p.status === st); renderPropostasTable(f); }

function generatePDF(pid) {
  const p = AppData.propostas.find(x => x.id === pid); if (!p) return; const c = AppData.clientes.find(x => x.id === p.clienteId);
  const win = window.open('', '_blank'); if (!win) return;
  win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Proposta ${p.numero}</title><style>@page { size: A4; margin: 2cm; } body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; } .header { text-align: center; border-bottom: 3px solid #1a237e; padding-bottom: 20px; margin-bottom: 30px; } .header h1 { color: #1a237e; font-size: 28px; margin: 0; } .info-box { background: #f5f7fa; padding: 15px; border-radius: 8px; margin-bottom: 20px; } table { width: 100%; border-collapse: collapse; margin: 20px 0; } th { background: #1a237e; color: white; padding: 12px; text-align: left; } td { padding: 10px 12px; border-bottom: 1px solid #e0e0e0; } .total { background: #f5f7fa; font-weight: bold; font-size: 16px; } .footer { margin-top: 40px; text-align: center; color: #666; font-size: 12px; border-top: 1px solid #e0e0e0; padding-top: 20px; } .signature { margin-top: 60px; display: flex; justify-content: space-between; } .signature-box { width: 45%; text-align: center; } .signature-line { border-top: 1px solid #333; margin-top: 50px; padding-top: 10px; }</style></head><body><div class="header"><h1>⚡ RB ELETRÔNICA</h1><p><strong>PROPOSTA COMERCIAL</strong></p><p>Soluções Integradas em Segurança Eletrônica</p></div><div class="info-box"><p><strong>Proposta Nº:</strong> ${p.numero}</p><p><strong>Data:</strong> ${Utils.formatDate(p.data)}</p><p><strong>Válida até:</strong> ${Utils.formatDate(p.validade)}</p><p><strong>Cliente:</strong> ${c ? c.nome : 'N/A'}</p><p><strong>Endereço:</strong> ${c ? c.endereco : 'N/A'}</p><p><strong>Contato:</strong> ${c ? c.contato : 'N/A'} | ${c ? c.telefone : 'N/A'}</p></div><h3>Descrição do Serviço</h3><p>${p.descricao}</p><h3>Itens da Proposta</h3><table><thead><tr><th>Item</th><th>Descrição</th><th>Qtd</th><th>Preço Unit.</th><th>Total</th></tr></thead><tbody>${p.itens && p.itens.length > 0 ? p.itens.map((it, i) => `<tr><td>${i+1}</td><td>${it.descricao}</td><td>${it.quantidade}</td><td>${Utils.formatCurrency(it.preco)}</td><td>${Utils.formatCurrency(it.quantidade * it.preco)}</td></tr>`).join('') : '<tr><td colspan="5" style="text-align:center">Nenhum item</td></tr>'}</tbody><tfoot><tr class="total"><td colspan="4" style="text-align:right"><strong>VALOR TOTAL:</strong></td><td><strong>${Utils.formatCurrency(p.valor)}</strong></td></tr></tfoot></table><h3>Condições Comerciais</h3><ul><li>Pagamento: 30% de entrada + saldo na entrega</li><li>Prazo de entrega: conforme cronograma</li><li>Garantia: 2 anos nos equipamentos</li><li>Validade: 15 dias corridos</li></ul><div class="signature"><div class="signature-box"><div class="signature-line">Assinatura do Cliente</div><p>${c ? c.nome : ''}</p></div><div class="signature-box"><div class="signature-line">Assinatura do Representante</div><p>RB Eletrônica</p></div></div><div class="footer"><p><strong>RB Eletrônica - Segurança Eletrônica</strong></p><p>📞 (85) 98635-2710 | 📧 rb.eletronline@gmail.com | 🌐 www.rbeletronica.com.br</p></div></body></html>`);
  win.document.close(); setTimeout(() => win.print(), 500); showToast('PDF gerado!');
}

// ============================================
// SERVIÇOS
// ============================================
function loadServicos() { renderServicosTable(AppData.servicos); }
function renderServicosTable(lista) {
  const tbody = document.getElementById('servicos-table-body'); if (!tbody) return;
  if (!lista.length) { tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><i class="fas fa-tools"></i><h3>Nenhum serviço</h3></div></td></tr>`; return; }
  tbody.innerHTML = lista.map(s => { const c = AppData.clientes.find(x => x.id === s.clienteId); return `<tr><td><strong>${s.tipo}</strong></td><td>${c ? c.nome : 'N/A'}</td><td>${s.descricao}</td><td><span class="priority priority-${s.prioridade}">${Utils.getPriorityLabel(s.prioridade)}</span></td><td>${Utils.formatDate(s.dataInicio)}</td><td><span class="status status-${s.status}">${Utils.getStatusLabel(s.status)}</span></td><td><div class="action-btns"><button class="action-btn view" onclick="viewServico(${s.id})" title="Ver"><i class="fas fa-eye"></i></button><button class="action-btn edit" onclick="editServico(${s.id})" title="Editar"><i class="fas fa-edit"></i></button><button class="action-btn delete" onclick="deleteServico(${s.id})" title="Excluir"><i class="fas fa-trash"></i></button></div></td></tr>`; }).join('');
}
function openServicoModal(id = null) {
  const modal = document.getElementById('modal-servico'); const form = document.getElementById('form-servico'); const title = document.getElementById('modal-servico-title');
  if (!modal || !form) return; form.reset(); const fid = document.getElementById('servico-id'); if (fid) fid.value = '';
  const sel = document.getElementById('servico-cliente'); if (sel) sel.innerHTML = '<option value="">Selecione</option>' + AppData.clientes.map(c => `<option value="${c.id}">${c.nome}</option>`).join('');
  if (id) { const s = AppData.servicos.find(x => x.id === id); if (s) { title.textContent = 'Editar Serviço'; if (fid) fid.value = s.id; const map = { 'servico-cliente': s.clienteId, 'servico-tipo': s.tipo, 'servico-descricao': s.descricao, 'servico-data-inicio': s.dataInicio, 'servico-data-fim': s.dataFim, 'servico-tecnico': s.tecnico, 'servico-prioridade': s.prioridade, 'servico-status': s.status }; for (const [k, v] of Object.entries(map)) { const el = document.getElementById(k); if (el) el.value = v; } } }
  else { title.textContent = 'Novo Serviço'; const fi = document.getElementById('servico-data-inicio'); if (fi) fi.value = new Date().toISOString().split('T')[0]; }
  modal.classList.add('active');
}
function saveServico(e) {
  e.preventDefault(); const id = document.getElementById('servico-id')?.value; const clienteId = parseInt(document.getElementById('servico-cliente')?.value);
  if (!clienteId) { showToast('Selecione um cliente!', 'error'); return; }
  const data = { clienteId, tipo: document.getElementById('servico-tipo')?.value || '', descricao: document.getElementById('servico-descricao')?.value || '', dataInicio: document.getElementById('servico-data-inicio')?.value || '', dataFim: document.getElementById('servico-data-fim')?.value || '', tecnico: document.getElementById('servico-tecnico')?.value || '', prioridade: document.getElementById('servico-prioridade')?.value || 'media', status: document.getElementById('servico-status')?.value || 'aguardando' };
  if (id) { const idx = AppData.servicos.findIndex(s => s.id == id); if (idx !== -1) { AppData.servicos[idx] = { ...AppData.servicos[idx], ...data }; showToast('Serviço atualizado!'); } }
  else { AppData.servicos.push({ id: AppData.nextIds.servicos++, ...data }); showToast('Serviço cadastrado!'); }
  closeModal('modal-servico'); loadServicos();
}
function viewServico(id) { const s = AppData.servicos.find(x => x.id === id); if (!s) return; const c = AppData.clientes.find(x => x.id === s.clienteId); alert(`SERVIÇO: ${s.tipo}\n\nCliente: ${c ? c.nome : 'N/A'}\nDescrição: ${s.descricao}\nTécnico: ${s.tecnico}\nPrioridade: ${Utils.getPriorityLabel(s.prioridade)}\nStatus: ${Utils.getStatusLabel(s.status)}\nInício: ${Utils.formatDate(s.dataInicio)}\nFim: ${Utils.formatDate(s.dataFim)}`); }
function editServico(id) { openServicoModal(id); }
function deleteServico(id) { if (confirm('Excluir serviço?')) { AppData.servicos = AppData.servicos.filter(s => s.id !== id); showToast('Serviço excluído!'); loadServicos(); } }
function filterServicos() { const s = document.getElementById('search-servicos')?.value.toLowerCase() || ''; const st = document.getElementById('filter-servico-status')?.value || ''; let f = AppData.servicos; if (s) f = f.filter(sv => { const c = AppData.clientes.find(x => x.id === sv.clienteId); return sv.descricao.toLowerCase().includes(s) || (c && c.nome.toLowerCase().includes(s)) || sv.tipo.toLowerCase().includes(s); }); if (st) f = f.filter(sv => sv.status === st); renderServicosTable(f); }

// ============================================
// FINANCEIRO
// ============================================
function loadFinanceiro() {
  const recPago = AppData.recibos.filter(r => r.status === 'pago').reduce((s, r) => s + r.valor, 0);
  const recPen = AppData.recibos.filter(r => r.status === 'pendente').reduce((s, r) => s + r.valor, 0);
  const propAnd = AppData.propostas.filter(p => p.status === 'andamento').reduce((s, p) => s + p.valor, 0);
  const elA = document.getElementById('fin-total-aprovado'); if (elA) elA.textContent = Utils.formatCurrency(recPago);
  const elP = document.getElementById('fin-total-pendente'); if (elP) elP.textContent = Utils.formatCurrency(recPen);
  const elAn = document.getElementById('fin-total-andamento'); if (elAn) elAn.textContent = Utils.formatCurrency(propAnd);
  const elG = document.getElementById('fin-total-geral'); if (elG) elG.textContent = Utils.formatCurrency(recPago + recPen + propAnd);
  const tbody = document.getElementById('financeiro-table-body'); if (!tbody) return;
  const all = [...AppData.propostas.map(p => ({...p, tipo: 'Proposta', dataSort: p.data})), ...AppData.recibos.map(r => ({...r, tipo: 'Recibo', dataSort: r.data}))].sort((a, b) => new Date(b.dataSort) - new Date(a.dataSort));
  tbody.innerHTML = all.map(item => { const c = AppData.clientes.find(x => x.id === item.clienteId); const isR = item.tipo === 'Recibo'; const sc = isR ? (item.status === 'pago' ? 'status-pago' : item.status === 'pendente' ? 'status-pendente-pag' : 'status-cancelado') : `status-${item.status}`; const sl = isR ? (item.status === 'pago' ? 'Pago' : item.status === 'pendente' ? 'Pendente' : 'Cancelado') : Utils.getStatusLabel(item.status); return `<tr><td><strong>${item.numero}</strong><br><small style="color:var(--gray-600)">${item.tipo}</small></td><td>${c ? c.nome : 'N/A'}</td><td>${Utils.formatCurrency(item.valor)}</td><td><span class="status ${sc}">${sl}</span></td><td>${Utils.formatDate(item.data)}</td><td>${isR ? Utils.formatDate(item.dataVencimento) : Utils.formatDate(item.validade)}</td></tr>`; }).join('');
}

// ============================================
// RECIBOS
// ============================================
function valorPorExtenso(valor) {
  const u = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'];
  const e = ['dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
  const d = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
  const c = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];
  function ext(n) { if (n === 0) return 'zero'; if (n === 100) return 'cem'; if (n < 10) return u[n]; if (n < 20) return e[n - 10]; if (n < 100) { const di = Math.floor(n / 10); const un = n % 10; return d[di] + (un > 0 ? ' e ' + u[un] : ''); } const ce = Math.floor(n / 100); const r = n % 100; return c[ce] + (r > 0 ? ' e ' + ext(r) : ''); }
  const reais = Math.floor(valor); const centavos = Math.round((valor - reais) * 100); let r = '';
  if (reais > 0) { if (reais >= 1000) { const m = Math.floor(reais / 1000); const rm = reais % 1000; r += ext(m) + ' mil'; if (rm > 0) r += ' e ' + ext(rm); } else { r += ext(reais); } r += reais === 1 ? ' real' : ' reais'; }
  if (centavos > 0) { if (reais > 0) r += ' e '; r += ext(centavos); r += centavos === 1 ? ' centavo' : ' centavos'; }
  return r || 'zero reais';
}
function loadRecibos() { renderRecibosTable(AppData.recibos); updateReciboStats(); }
function updateReciboStats() {
  const rec = AppData.recibos.filter(r => r.status === 'pago').reduce((s, r) => s + r.valor, 0);
  const pen = AppData.recibos.filter(r => r.status === 'pendente').reduce((s, r) => s + r.valor, 0);
  const can = AppData.recibos.filter(r => r.status === 'cancelado').reduce((s, r) => s + r.valor, 0);
  const ger = AppData.recibos.reduce((s, r) => s + r.valor, 0);
  const elR = document.getElementById('rec-total-recebido'); if (elR) elR.textContent = Utils.formatCurrency(rec);
  const elP = document.getElementById('rec-total-pendente'); if (elP) elP.textContent = Utils.formatCurrency(pen);
  const elC = document.getElementById('rec-total-cancelado'); if (elC) elC.textContent = Utils.formatCurrency(can);
  const elG = document.getElementById('rec-total-geral'); if (elG) elG.textContent = Utils.formatCurrency(ger);
}
function renderRecibosTable(lista) {
  const tbody = document.getElementById('recibos-table-body'); if (!tbody) return;
  if (!lista.length) { tbody.innerHTML = `<tr><td colspan="8"><div class="empty-state"><i class="fas fa-receipt"></i><h3>Nenhum recibo</h3></div></td></tr>`; return; }
  tbody.innerHTML = lista.map(r => { const c = AppData.clientes.find(x => x.id === r.clienteId); const sc = r.status === 'pago' ? 'status-pago' : r.status === 'pendente' ? 'status-pendente-pag' : 'status-cancelado'; const sl = r.status === 'pago' ? 'Pago' : r.status === 'pendente' ? 'Pendente' : 'Cancelado'; return `<tr><td><strong>${r.numero}</strong></td><td>${c ? c.nome : 'N/A'}</td><td>${r.descricao}</td><td>${Utils.formatCurrency(r.valor)}</td><td><span class="status ${sc}">${sl}</span></td><td>${Utils.formatDate(r.data)}</td><td>${Utils.formatDate(r.dataVencimento)}</td><td><div class="action-btns"><button class="action-btn view" onclick="viewRecibo(${r.id})" title="Ver"><i class="fas fa-eye"></i></button><button class="action-btn pdf" onclick="printRecibo(${r.id})" title="Imprimir"><i class="fas fa-print"></i></button>${r.status === 'pendente' ? `<button class="action-btn edit" onclick="markAsPaid(${r.id})" title="Pagar"><i class="fas fa-check"></i></button>` : ''}<button class="action-btn delete" onclick="deleteRecibo(${r.id})" title="Excluir"><i class="fas fa-trash"></i></button></div></td></tr>`; }).join('');
}
function openReciboModal(id = null) {
  const modal = document.getElementById('modal-recibo'); const form = document.getElementById('form-recibo'); const title = document.getElementById('modal-recibo-title');
  if (!modal || !form) return; form.reset(); const fid = document.getElementById('recibo-id'); if (fid) fid.value = '';
  const selC = document.getElementById('recibo-cliente'); if (selC) selC.innerHTML = '<option value="">Selecione</option>' + AppData.clientes.map(c => `<option value="${c.id}">${c.nome}</option>`).join('');
  const selP = document.getElementById('recibo-proposta'); if (selP) selP.innerHTML = '<option value="">Nenhuma (avulso)</option>' + AppData.propostas.map(p => { const c = AppData.clientes.find(x => x.id === p.clienteId); return `<option value="${p.id}">${p.numero} - ${c ? c.nome : 'N/A'} (${Utils.formatCurrency(p.valor)})</option>`; }).join('');
  if (id) { const r = AppData.recibos.find(x => x.id === id); if (r) { title.textContent = 'Editar Recibo'; if (fid) fid.value = r.id; const map = { 'recibo-numero': r.numero, 'recibo-cliente': r.clienteId, 'recibo-proposta': r.propostaId || '', 'recibo-valor': r.valor, 'recibo-data': r.data, 'recibo-vencimento': r.dataVencimento, 'recibo-forma': r.formaPagamento, 'recibo-descricao': r.descricao, 'recibo-status': r.status }; for (const [k, v] of Object.entries(map)) { const el = document.getElementById(k); if (el) el.value = v; } if (r.dataPagamento) { const dp = document.getElementById('recibo-data-pagamento'); if (dp) dp.value = r.dataPagamento; } } }
  else { title.textContent = 'Novo Recibo'; const fn = document.getElementById('recibo-numero'); if (fn) fn.value = Utils.generateId('REC'); const fd = document.getElementById('recibo-data'); if (fd) fd.value = new Date().toISOString().split('T')[0]; const fv = document.getElementById('recibo-vencimento'); if (fv) fv.value = new Date(Date.now() + 15*24*60*60*1000).toISOString().split('T')[0]; }
  modal.classList.add('active');
}
function saveRecibo(e) {
  e.preventDefault(); const id = document.getElementById('recibo-id')?.value; const clienteId = parseInt(document.getElementById('recibo-cliente')?.value); const propostaId = document.getElementById('recibo-proposta')?.value;
  if (!clienteId) { showToast('Selecione um cliente!', 'error'); return; }
  const data = { clienteId, propostaId: propostaId ? parseInt(propostaId) : null, numero: document.getElementById('recibo-numero')?.value || '', valor: parseFloat(document.getElementById('recibo-valor')?.value) || 0, data: document.getElementById('recibo-data')?.value || '', dataVencimento: document.getElementById('recibo-vencimento')?.value || '', formaPagamento: document.getElementById('recibo-forma')?.value || '', descricao: document.getElementById('recibo-descricao')?.value || '', status: document.getElementById('recibo-status')?.value || 'pendente', dataPagamento: document.getElementById('recibo-data-pagamento')?.value || null };
  if (id) { const idx = AppData.recibos.findIndex(r => r.id == id); if (idx !== -1) { AppData.recibos[idx] = { ...AppData.recibos[idx], ...data }; showToast('Recibo atualizado!'); } }
  else { AppData.recibos.push({ id: AppData.nextIds.recibos++, ...data }); showToast('Recibo emitido!'); }
  closeModal('modal-recibo'); loadRecibos();
}
function viewRecibo(id) {
  const r = AppData.recibos.find(x => x.id === id); if (!r) return; const c = AppData.clientes.find(x => x.id === r.clienteId);
  const html = `<div class="recibo-preview" style="position:relative;"><div class="recibo-watermark">SECURETECH</div>${r.status === 'pago' ? '<div class="recibo-selo">PAGO</div>' : ''}<div class="recibo-header"><h2>⚡ RECIBO</h2><p>RB Eletrônica - Segurança Eletrônica</p><p>CNPJ: 00.000.000/0001-00 | (85) 98635-2710</p></div><div class="recibo-numero">Nº <strong>${r.numero}</strong> | Data: <strong>${Utils.formatDate(r.data)}</strong></div><div class="recibo-valor-box"><div class="recibo-valor-label">Valor Recebido</div><div class="recibo-valor">${Utils.formatCurrency(r.valor)}</div></div><div class="recibo-section"><div class="recibo-label">Recebi de:</div><div class="recibo-value">${c ? c.nome : 'N/A'}</div><div style="font-size:12px;color:var(--gray-600);margin-top:4px;">${c ? c.endereco : ''}</div></div><div class="recibo-section"><div class="recibo-label">A importância de:</div><div class="recibo-value extenso">${valorPorExtenso(r.valor)}</div></div><div class="recibo-section"><div class="recibo-label">Referente a:</div><div class="recibo-value">${r.descricao}</div></div><div class="recibo-section"><div class="recibo-label">Forma de Pagamento:</div><div class="recibo-value">${r.formaPagamento}</div>${r.dataPagamento ? `<div style="font-size:12px;color:var(--gray-600);margin-top:4px;">Data pagamento: ${Utils.formatDate(r.dataPagamento)}</div>` : ''}</div><div class="recibo-section"><div class="recibo-label">Vencimento:</div><div class="recibo-value">${Utils.formatDate(r.dataVencimento)}</div></div><div class="recibo-assinaturas"><div class="recibo-assinatura-box"><div class="recibo-assinatura-line">${c ? c.contato : 'Cliente'}<br><span style="font-size:11px;color:var(--gray-600);">CPF/RG: ___________________</span></div></div><div class="recibo-assinatura-box"><div class="recibo-assinatura-line">RB Eletrônica<br><span style="font-size:11px;color:var(--gray-600);">CNPJ: 00.000.000/0001-00</span></div></div></div><div class="recibo-footer"><p>Este recibo é válido sem assinatura quando acompanhado de comprovante.</p><p>RB Eletrônica | www.rbeletronica.com.br | rb.eletronline@gmail.com</p></div></div>`;
  const modal = document.getElementById('modal-recibo-view'); const content = document.getElementById('recibo-view-content'); if (modal && content) { content.innerHTML = html; modal.classList.add('active'); }
}
function printRecibo(id) { viewRecibo(id); setTimeout(() => window.print(), 300); }
function markAsPaid(id) { const r = AppData.recibos.find(x => x.id === id); if (!r) return; r.status = 'pago'; r.dataPagamento = new Date().toISOString().split('T')[0]; showToast('Recibo pago!'); loadRecibos(); }
function deleteRecibo(id) { if (confirm('Excluir recibo?')) { AppData.recibos = AppData.recibos.filter(r => r.id !== id); showToast('Recibo excluído!'); loadRecibos(); } }
function filterRecibos() { const s = document.getElementById('search-recibos')?.value.toLowerCase() || ''; const st = document.getElementById('filter-recibo-status')?.value || ''; let f = AppData.recibos; if (s) f = f.filter(r => { const c = AppData.clientes.find(x => x.id === r.clienteId); return r.numero.toLowerCase().includes(s) || (c && c.nome.toLowerCase().includes(s)) || r.descricao.toLowerCase().includes(s); }); if (st) f = f.filter(r => r.status === st); renderRecibosTable(f); }

// ============================================
// INICIALIZAÇÃO
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-item').forEach(el => el.addEventListener('click', () => navigateTo(el.dataset.page)));
  const fc = document.getElementById('form-cliente'); const fp = document.getElementById('form-proposta'); const fs = document.getElementById('form-servico'); const fr = document.getElementById('form-recibo');
  if (fc) fc.addEventListener('submit', saveCliente);
  if (fp) fp.addEventListener('submit', saveProposta);
  if (fs) fs.addEventListener('submit', saveServico);
  if (fr) fr.addEventListener('submit', saveRecibo);
  document.addEventListener('click', e => { if (e.target.classList.contains('modal-overlay')) e.target.classList.remove('active'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active')); });
  navigateTo('dashboard');
});
