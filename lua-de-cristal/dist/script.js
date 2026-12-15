'use strict';
const $ = selector => document.querySelector(selector);
const config = window.STORE_CONFIG || {};
const STORAGE_KEY = 'lua-de-cristal:leads:v1';
const form = $('#lead-form');
const dialog = $('#info-dialog');
let dialogTrigger;
function showDialog(title, paragraphs, actions = []) {
  dialogTrigger = document.activeElement;
  const content = $('#dialog-content');
  content.replaceChildren();
  const heading = document.createElement('h2'); heading.textContent = title; content.append(heading);
  paragraphs.forEach(text => { const p = document.createElement('p'); p.textContent = text; content.append(p); });
  if (actions.length) {
    const row = document.createElement('div'); row.className = 'actions';
    actions.forEach(({label, action}) => { const b = document.createElement('button'); b.className = 'button button-outline'; b.textContent = label; b.addEventListener('click', action); row.append(b); }); content.append(row);
  }
  dialog.showModal();
}
$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => dialogTrigger?.focus());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
const menuToggle = $('.menu-toggle');
function closeMenu() { $('#menu').classList.remove('is-open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Abrir menu'); }
menuToggle.addEventListener('click', () => { const open = menuToggle.getAttribute('aria-expanded') !== 'true'; $('#menu').classList.toggle('is-open', open); menuToggle.setAttribute('aria-expanded', String(open)); menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); });
$('#menu').addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
function contact(product = '') {
  const phone = String(config.whatsapp || '').replace(/\D/g, '');
  if (/^55[1-9]\d{9,10}$/.test(phone)) {
    const text = product === 'catálogo' ? 'Olá! Vim pelo site e gostaria de conhecer o catálogo completo.' : `Olá! Vim pelo site e gostaria de saber mais sobre ${product || 'os produtos da Lua de Cristal'}.`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  } else showDialog('Vamos nos conectar', ['O WhatsApp comercial ainda não foi informado neste projeto acadêmico. Você pode testar o formulário de interesse; o cadastro será salvo somente neste navegador.'], [{ label:'Preencher formulário', action:() => { dialog.close(); $('#contato').scrollIntoView({behavior:'smooth'}); $('#name').focus({preventScroll:true}); } }]);
}
document.querySelectorAll('[data-whatsapp]').forEach(b => b.addEventListener('click', () => contact()));
$('[data-catalog]').addEventListener('click', () => contact('catálogo'));
document.querySelectorAll('[data-product]').forEach(b => b.addEventListener('click', () => { $('#interest').value = b.dataset.product; contact(b.dataset.product); }));
const clean = (value, max) => String(value || '').replace(/[<>\x00-\x1f\x7f]/g, '').trim().slice(0, max);
function phoneDigits(value) { let d = value.replace(/\D/g, ''); if (d.startsWith('55') && d.length > 11) d = d.slice(2); return d.slice(0, 11); }
function maskPhone(value) { const d = phoneDigits(value); if (!d) return ''; let out = '(' + d.slice(0, 2); if(d.length >= 2) out += ') '; const middle = d.length > 10 ? 7 : 6; out += d.slice(2, middle); if(d.length > middle) out += '-' + d.slice(middle); return out; }
$('#phone').addEventListener('input', e => { e.target.value = maskPhone(e.target.value); });
const ddds = new Set('11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99'.split(' '));
function validate(id) {
  let error = ''; const input = $('#' + id); const value = input.value.trim();
  if(id === 'name' && !/^[\p{L}][\p{L}\p{M}'’-]+(?:\s+[\p{L}][\p{L}\p{M}'’-]+)+$/u.test(value)) error = 'Informe seu nome e sobrenome.';
  if(id === 'email' && (!value || !input.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value))) error = 'Informe um e-mail válido.';
  if(id === 'phone') { const d = phoneDigits(value); if (!ddds.has(d.slice(0,2)) || !(/^[1-9]\d9\d{8}$/.test(d) || /^[1-9]\d[2-5]\d{7}$/.test(d))) error = 'Informe um telefone brasileiro válido com DDD.'; }
  if(id === 'consent' && !input.checked) error = 'Confirme o aceite para continuar.';
  $('#' + id + '-error').textContent = error; input.setAttribute('aria-invalid', String(!!error)); return !error;
}
['name','email','phone','consent'].forEach(id => { const input = $('#' + id); input.addEventListener('blur', () => validate(id)); input.addEventListener(id === 'consent' ? 'change' : 'input', () => { if(input.getAttribute('aria-invalid') === 'true') validate(id); }); });
function readLeads() { const leads = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); if(!Array.isArray(leads)) throw new Error('Dados locais inválidos'); return leads; }
form.addEventListener('submit', e => {
  e.preventDefault(); const invalid = ['name','email','phone','consent'].filter(id => !validate(id));
  if(invalid.length) { $('#' + invalid[0]).focus(); return; }
  try {
    const leads = readLeads();
    leads.push({id:crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), name:clean($('#name').value,100), email:clean($('#email').value,160), phone:phoneDigits($('#phone').value), interest:clean($('#interest').value,80), message:clean($('#message').value,1000), consent:true, privacyVersion:'1.0', createdAt:new Date().toISOString()});
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    form.reset(); form.hidden = true; $('#success').hidden = false; $('#success').focus(); $('#form-status').textContent = '';
  } catch { $('#form-status').textContent = 'Não foi possível salvar neste navegador. Verifique se o armazenamento local está disponível e tente novamente.'; }
});
$('#new-lead').addEventListener('click', () => { $('#success').hidden = true; form.hidden = false; $('#name').focus(); });
document.querySelectorAll('[data-privacy]').forEach(b => b.addEventListener('click', () => showDialog('Política de Privacidade', ['Este é um projeto acadêmico de demonstração da loja fictícia Lua de Cristal. Não há envio de dados para uma loja ou servidor comercial.', 'Ao aceitar o formulário, você autoriza o armazenamento local de nome, e-mail, telefone, interesse, mensagem, consentimento e data do cadastro para demonstrar a captura de leads. Use dados fictícios durante os testes.', 'Os registros permanecem neste navegador até serem excluídos. Pessoas com acesso ao mesmo perfil de navegador podem consultá-los. O proprietário da página não recebe esses registros à distância.', 'Em “Meus dados locais”, no rodapé, você pode consultar a quantidade de registros, exportá-los ou excluir todos. A exclusão também pode ser realizada ao limpar os dados do site no navegador.', 'O site não usa ferramentas de publicidade ou análise. Links externos só são abertos quando você os aciona. Antes do uso comercial, configure o canal de contato e atualize esta política para descrever o tratamento real.'])));
$('#local-data').addEventListener('click', () => {
  let leads; try { leads = readLeads(); } catch { showDialog('Dados locais indisponíveis', ['O armazenamento deste navegador está indisponível ou contém registros inválidos. Você pode limpá-lo nas configurações do navegador.']); return; }
  showDialog('Seus cadastros neste navegador', [`${leads.length} cadastro(s) de demonstração armazenado(s) neste perfil. Não existe painel remoto da loja. A exportação contém os dados pessoais inseridos neste navegador.`], [
    {label:'Exportar JSON', action:() => { const url = URL.createObjectURL(new Blob([JSON.stringify(leads,null,2)],{type:'application/json'})); const link = document.createElement('a'); link.href=url; link.download='lua-de-cristal-cadastros.json'; link.click(); setTimeout(() => URL.revokeObjectURL(url),1000); }},
    {label:'Excluir cadastros', action:() => { showDialog('Excluir todos os cadastros?', ['Esta ação remove os cadastros de demonstração deste navegador.'], [{label:'Confirmar exclusão',action:() => { try { localStorage.removeItem(STORAGE_KEY); showDialog('Cadastros excluídos', ['Todos os cadastros locais deste projeto foram removidos.']); } catch { showDialog('Não foi possível excluir', ['Tente limpar os dados do site nas configurações do navegador.']); } }}]); }}
  ]);
});
if(config.whatsapp) $('#contact-phone').textContent = 'WhatsApp: +' + String(config.whatsapp).replace(/\D/g,'');
if(config.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email)) { const a=document.createElement('a'); a.href='mailto:'+config.email; a.textContent=config.email; $('#contact-email').replaceChildren(a); }
if(config.address) $('#contact-address').textContent = config.address;
const socialLinks = ['instagram','facebook','tiktok'].filter(key => {try {const u=new URL(config[key]); return u.protocol==='https:';} catch{return false;}});
if(socialLinks.length) { $('#socials').replaceChildren(); socialLinks.forEach(key => { const a=document.createElement('a');a.href=config[key];a.target='_blank';a.rel='noopener noreferrer';a.textContent=key.charAt(0).toUpperCase()+key.slice(1);a.style.marginRight='12px';$('#socials').append(a); }); }
