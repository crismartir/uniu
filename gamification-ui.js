(() => {
  const token = localStorage.getItem('unio-token');
  if (!token || document.querySelector('[data-mimo-progress]')) return;
  const headers = { Authorization: `Bearer ${token}` };
  const style = document.createElement('style');
  style.textContent = `
    [data-mimo-progress]{display:grid;gap:10px;margin:0 0 16px;padding:14px 16px;border:1px solid color-mix(in srgb,var(--wine) 35%,var(--border));border-radius:16px;background:linear-gradient(120deg,color-mix(in srgb,var(--wine) 9%,var(--surface)),var(--surface));}
    [data-mimo-progress] .mimo-progress-head{display:flex;justify-content:space-between;gap:12px;align-items:center;}
    [data-mimo-progress] .mimo-progress-title{font-weight:800;color:var(--ink)}
    [data-mimo-progress] .mimo-progress-meta{color:var(--muted);font-size:13px}
    [data-mimo-progress] .mimo-progress-track{height:8px;border-radius:999px;background:var(--soft);overflow:hidden}
    [data-mimo-progress] .mimo-progress-fill{height:100%;width:0;border-radius:inherit;background:var(--wine);transition:width .35s ease}
    @media(prefers-reduced-motion:reduce){[data-mimo-progress] .mimo-progress-fill{transition:none}}
  `;
  document.head.append(style);
  const card = document.createElement('section');
  card.dataset.mimoProgress = 'true';
  card.setAttribute('aria-live', 'polite');
  card.innerHTML = '<div class="mimo-progress-head"><div><div class="eyebrow">Mimo · sua jornada</div><div class="mimo-progress-title">Conexões compatíveis</div></div><div class="mimo-progress-meta" data-mimo-xp>Carregando…</div></div><div class="mimo-progress-track" role="progressbar" aria-label="Progresso até o próximo nível" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="mimo-progress-fill" data-mimo-fill></div></div><div class="mimo-progress-meta" data-mimo-detail>O Mimo acompanha seu ritmo.</div>';
  const target = document.querySelector('main .headline') || document.querySelector('main');
  if (!target) return;
  target.insertAdjacentElement('afterend', card);
  fetch('/api/gamification', { headers }).then(response => response.ok ? response.json() : null).then(data => {
    const g = data?.gamification;
    if (!g) return;
    const previous = Math.max(0, g.nextLevelAt - 100);
    const progress = Math.max(0, Math.min(100, ((g.xp - previous) / 100) * 100));
    card.querySelector('[data-mimo-xp]').textContent = `${g.xp} pontos · sequência de ${g.streak} dia${g.streak === 1 ? '' : 's'}`;
    card.querySelector('[data-mimo-detail]').textContent = `${Math.max(0, g.nextLevelAt - g.xp)} pontos para o próximo nível · ${g.dailyXp}/${g.dailyCap} hoje`;
    card.querySelector('[data-mimo-fill]').style.width = `${progress}%`;
    const track = card.querySelector('[role=progressbar]');
    track.setAttribute('aria-valuenow', String(Math.round(progress)));
  }).catch(() => {
    card.querySelector('[data-mimo-detail]').textContent = 'O Mimo não conseguiu atualizar seu progresso agora.';
  });
})();
