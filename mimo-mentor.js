(() => {
  if (document.querySelector('[data-mimo-mentor]')) return;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const style = document.createElement('style');
  style.textContent = `
    [data-mimo-mentor]{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(76px,calc(16px + env(safe-area-inset-bottom)));z-index:20;display:grid;grid-template-columns:minmax(0,220px) 48px;align-items:end;gap:8px;pointer-events:none}
    [data-mimo-mentor] button{grid-column:2;pointer-events:auto;width:48px;height:48px;padding:7px;border:1px solid var(--wine,#873c56);border-radius:50%;background:var(--surface,#fff);box-shadow:0 8px 24px #0002;cursor:pointer}
    [data-mimo-mentor] img{width:100%;height:100%;object-fit:cover;object-position:100% 0;border-radius:50%}
    [data-mimo-mentor] [role=status]{display:none;pointer-events:auto;padding:9px 12px;border:1px solid var(--border,#ded6cf);border-radius:14px;background:var(--surface,#fff);color:var(--ink,#25312e);font-size:13px;box-shadow:0 8px 24px #0002}
    [data-mimo-mentor].is-visible [role=status]{display:block}
    @media(max-width:680px){[data-mimo-mentor]{right:max(10px,env(safe-area-inset-right));bottom:max(68px,calc(10px + env(safe-area-inset-bottom)));grid-template-columns:minmax(0,190px) 40px;max-width:calc(100vw - 20px)}[data-mimo-mentor] button{width:40px;height:40px}}
    @media(prefers-reduced-motion:no-preference){[data-mimo-mentor] button{animation:unio-mimo-bob 4s ease-in-out infinite}@keyframes unio-mimo-bob{50%{transform:translateY(-5px)}}}
  `;
  document.head.append(style);
  const root = document.createElement('aside');
  root.dataset.mimoMentor = 'true';
  root.setAttribute('aria-label', 'Mentor Mimo');
  root.innerHTML = '<div role="status" aria-live="polite">O Mimo está por perto. Escolha uma ação no seu ritmo.</div><button type="button" aria-expanded="false" aria-label="Abrir orientação do Mimo"><img src="/mimo-reactions.png" alt="Mimo, mentor das conexões"></button>';
  document.body.append(root);
  const button = root.querySelector('button');
  const status = root.querySelector('[role=status]');
  const show = message => { status.textContent = message; root.classList.add('is-visible'); button.setAttribute('aria-expanded', 'true'); if (!reduced) window.setTimeout(() => { root.classList.remove('is-visible'); button.setAttribute('aria-expanded', 'false'); }, 4200); };
  button.addEventListener('click', () => { root.classList.toggle('is-visible'); button.setAttribute('aria-expanded', String(root.classList.contains('is-visible'))); if (root.classList.contains('is-visible')) status.focus?.(); });
  document.addEventListener('focusin', event => { if (event.target.matches('input,textarea,[contenteditable=true]')) root.classList.remove('is-visible'); });
  document.addEventListener('click', event => {
    const action = event.target.closest('[data-reaction],button[type=submit],.primary');
    if (action && !action.closest('[data-mimo-mentor]')) show('Boa escolha. Uma conexão cresce com pequenos gestos consistentes.');
  });
})();
// Garante que os módulos legados não retornem após a montagem assíncrona das rotas.
setInterval(()=>{const hash=location.hash;if(hash!=='#conversas'&&hash!=='#notificacoes')return;const keep=hash==='#conversas'?'unio-messenger':'unio-notifications';document.querySelectorAll('main>*').forEach(node=>{if(node.id!==keep)node.style.setProperty('display','none','important')});document.querySelectorAll('body *').forEach(node=>{if(node.closest('#'+keep)||node.children.length>0)return;const text=node.textContent.trim();if(text==='Área privada · descobrir'||text==='Pessoas com interesses próximos'){node.style.setProperty('display','none','important')}})},500);
