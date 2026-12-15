(()=>{
  const token=localStorage.getItem('unio-token'),main=document.querySelector('main');
  if(!token||!main||document.querySelector('#unio-profile-summary'))return;
  const headers={Authorization:'Bearer '+token};
  const card=document.createElement('section');
  card.id='unio-profile-summary';
  card.className='card';
  card.style.cssText='display:grid;gap:12px;margin:0 0 18px;padding:18px;background:var(--surface);border:1px solid var(--border);border-radius:18px;color:var(--ink)';
  card.innerHTML='<div style="display:flex;gap:14px;align-items:center;min-width:0"><div id="profile-summary-avatar" style="width:72px;height:72px;flex:0 0 72px;border-radius:50%;overflow:hidden;background:var(--soft);display:grid;place-items:center;color:var(--wine);font-size:22px;font-weight:800"></div><div style="min-width:0"><div class="eyebrow">Seu espaço de conexão</div><h2 id="profile-summary-name" style="margin:4px 0;font-size:24px;overflow-wrap:anywhere"></h2><div id="profile-summary-handle" style="color:var(--muted);overflow-wrap:anywhere"></div></div></div><p id="profile-summary-bio" style="margin:0;color:var(--muted);overflow-wrap:anywhere"></p><div id="profile-summary-interests" style="display:flex;gap:6px;flex-wrap:wrap"></div><div id="profile-summary-progress" style="display:grid;gap:6px;padding:12px;border:1px solid var(--border);border-radius:13px;background:var(--soft)"></div><button id="profile-summary-refine" type="button" style="justify-self:start;padding:10px 14px;border:0;border-radius:999px;background:var(--wine);color:#fff;font-weight:800;cursor:pointer">Refinar conexões</button>';
  main.prepend(card);
  const text=(selector,value)=>{const node=card.querySelector(selector);node.textContent=value||''};
  const render=async()=>{
    const [profileResult,gamificationResult]=await Promise.all([fetch('/api/profile',{headers}),fetch('/api/gamification',{headers})]);
    if(!profileResult.ok)return;
    const profile=(await profileResult.json()).profile||{},g=(gamificationResult.ok?(await gamificationResult.json()).gamification:null)||{};
    const name=profile.name||'Meu perfil';
    text('#profile-summary-name',name);
    text('#profile-summary-handle',profile.handle?'@'+profile.handle:'Sua identidade ainda pode ser refinada');
    text('#profile-summary-bio',profile.bio||'Conte um pouco sobre você para que as conexões encontrem um ponto de partida.');
    const avatar=card.querySelector('#profile-summary-avatar');
    if(profile.avatarPhoto){const img=document.createElement('img');img.src=profile.avatarPhoto;img.alt='Foto de '+name;img.style.cssText='width:100%;height:100%;object-fit:cover';avatar.replaceChildren(img)}else avatar.textContent=name.slice(0,2).toUpperCase();
    const interests=card.querySelector('#profile-summary-interests');interests.replaceChildren();(profile.interests||[]).slice(0,8).forEach(item=>{const tag=document.createElement('span');tag.textContent=item;tag.style.cssText='padding:5px 9px;border-radius:999px;background:var(--canvas);border:1px solid var(--border);font-size:12px';interests.append(tag)});
    const xp=Number(g.xp||0),next=Number(g.nextLevelAt||100),percent=Math.min(100,Math.round((xp/Math.max(next,1))*100));
    card.querySelector('#profile-summary-progress').innerHTML='<strong>Conexões compatíveis · nível '+(Math.floor(xp/100)+1)+'</strong><span style="color:var(--muted);font-size:13px">'+xp+' pontos · sequência de '+Number(g.streak||0)+' dia(s)</span><div aria-label="Progresso de conexões" role="progressbar" aria-valuenow="'+percent+'" aria-valuemin="0" aria-valuemax="100" style="height:8px;border-radius:99px;background:var(--canvas);overflow:hidden"><span style="display:block;width:'+percent+'%;height:100%;background:var(--wine);border-radius:inherit"></span></div><small style="color:var(--muted)">'+Math.max(0,next-xp)+' pontos para o próximo nível</small>';
  };
  card.querySelector('#profile-summary-refine').onclick=()=>document.querySelector('#unio-profile-calibration')?.scrollIntoView({behavior:'smooth',block:'start'});
  render().catch(()=>text('#profile-summary-bio','Não foi possível carregar seu perfil agora. Tente novamente.'));
})();
