(()=>{
  if(!document.querySelector('#feed-comment-avatar-fix')){const s=document.createElement('style');s.id='feed-comment-avatar-fix';s.textContent='#unio-feed-interactions [data-comment-list] img{width:24px!important;height:24px!important;max-width:24px!important;max-height:24px!important;display:inline-block!important;border-radius:50%!important;object-fit:cover!important;vertical-align:middle!important;margin-right:6px!important}';document.head.append(s)}
  if(!document.querySelector('#mobile-layout-fixes')){const s=document.createElement('style');s.id='mobile-layout-fixes';s.textContent='@media(max-width:680px){html,body{max-width:100%;overflow-x:hidden!important}.shell{width:100%;max-width:100%;padding:14px}.nav{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important;padding:10px!important;overflow:visible!important}.nav a{min-width:0!important;white-space:normal!important;text-align:left!important;padding:10px 8px!important;line-height:1.25!important;font-size:13px!important}.layout{display:block!important;min-width:0!important}.layout main{min-width:0!important}.side{margin-top:12px!important}.top{padding-inline:14px!important;min-width:0!important;gap:8px}.top .user{min-width:0!important;flex-wrap:wrap!important;justify-content:flex-end!important}.top .user button{white-space:nowrap!important}}';document.head.append(s)}
  if(!document.querySelector('#route-layout-fixes')){const s=document.createElement('style');s.id='route-layout-fixes';s.textContent='body[data-route="conversas"] main> :not(.headline):not(#unio-messenger),body[data-route="notificacoes"] main> :not(.headline):not(#unio-notifications),body[data-route="conversas"] main>.headline,body[data-route="notificacoes"] main>.headline,body[data-route="conversas"] #unio-profile-communities,body[data-route="conversas"] #unio-profile-calibration,body[data-route="notificacoes"] #unio-profile-communities,body[data-route="notificacoes"] #unio-profile-calibration{display:none!important}';document.head.append(s)}
  const route=()=>location.hash||'#descobrir';
  if(!document.querySelector('#profile-communities-script')){const s=document.createElement('script');s.id='profile-communities-script';s.src='/profile-communities.js';document.head.append(s)}
  if(!document.querySelector('#communities-v2-script')){const s=document.createElement('script');s.id='communities-v2-script';s.src='/communities-v2.js';document.head.append(s)}
  if(!document.querySelector('#feed-profile-links-script')){const s=document.createElement('script');s.id='feed-profile-links-script';s.src='/feed-profile-links.js';document.head.append(s)}
  if(!document.querySelector('#feed-comment-links-script')){const s=document.createElement('script');s.id='feed-comment-links-script';s.src='/feed-comment-links.js';document.head.append(s)}
  if(!document.querySelector('#notification-links-script')){const s=document.createElement('script');s.id='notification-links-script';s.src='/notification-links.js';document.head.append(s)}
  if(!document.querySelector('#profile-calibration-script')){const s=document.createElement('script');s.id='profile-calibration-script';s.src='/profile-calibration.js';document.head.append(s)}
  if(!document.querySelector('#profile-calibration-placement-script')){const s=document.createElement('script');s.id='profile-calibration-placement-script';s.src='/profile-calibration-placement.js';document.head.append(s)}
  const hide=(selector,yes)=>{document.querySelectorAll(selector).forEach(x=>x.style.display=yes?'none':'');};
  const removeLegacyFeed=()=>document.querySelectorAll('#post-form,#feed-list').forEach(node=>node.closest('section')?.remove());
  const legacyObserver=new MutationObserver(removeLegacyFeed);
  legacyObserver.observe(document.querySelector('main')||document.body,{childList:true,subtree:true});
  removeLegacyFeed();
  const apply=()=>{
    const r=route();
    const nav=document.querySelector('.nav');if(nav&&!nav.querySelector('[href="app.html#notificacoes"]')){const a=document.createElement('a');a.href='app.html#notificacoes';a.textContent='Notificações';nav.append(a)}if(nav&&!nav.querySelector('[href="app.html#comunidades"]')){const a=document.createElement('a');a.href='app.html#comunidades';a.textContent='Comunidades';nav.append(a)}
    document.body.dataset.route=r.slice(1);
    document.querySelectorAll('.nav a').forEach(link=>{
      const href=link.getAttribute('href')||'';
      const target=href.includes('#')?href.slice(href.indexOf('#')):'#descobrir';
      link.classList.toggle('active',target===r);
      link.setAttribute('aria-current',target===r?'page':'false');
    });
    hide('#profiles',r!=='#descobrir');
    hide('#unio-feed-interactions',r!=='#feed');
    hide('#unio-friendships',r!=='#feed');
    hide('#unio-messenger',r!=='#conversas');
    hide('#unio-notifications',r!=='#notificacoes');
    hide('#unio-profile-media',r!=='#perfil');
    hide('#unio-profile-summary',r!=='#perfil');
    hide('[data-mimo-progress]',r==='#perfil');
    hide('#unio-profile-communities',r!=='#perfil');
    hide('#unio-profile-calibration',r!=='#perfil');
    hide('#unio-communities',r!=='#comunidades');
    hide('.demo-note',r!=='#descobrir');
    const demoNote=document.querySelector('.demo-note');if(demoNote)demoNote.textContent='Perfis de demonstração para explorar a experiência. Não são usuários reais.';
    hide('.headline',r!=='#descobrir');
    hide('#unio-intelligence',r!=='#descobrir');
    hide('#mimo-entry',r!=='#descobrir');
    if(r==='#conversas'||r==='#notificacoes'){const keep=r==='#conversas'?'unio-messenger':'unio-notifications';document.querySelectorAll('main>*').forEach(x=>{if(x.id!==keep)x.style.display='none'});document.querySelectorAll('main h1,main h2').forEach(x=>{if(!x.closest('#'+keep))x.closest('.headline')?.style.setProperty('display','none','important')});document.querySelectorAll('.eyebrow,h1,h2').forEach(x=>{if(!x.closest('#'+keep)&&(/Área privada · descobrir|Pessoas com interesses próximos/i.test(x.textContent)))x.style.display='none'})}
    document.querySelectorAll('#post-form,#feed-list').forEach(node=>{const original=node.closest('section');if(original)original.remove();});
    const heading=document.querySelector('.headline h1');
    const eyebrow=document.querySelector('.headline .eyebrow');
    if(heading&&eyebrow){
      const copy={
        '#descobrir':['Pessoas com interesses próximos','Área privada · descobrir'],
        '#feed':['Um espaço para compartilhar com intenção','Área privada · feed'],
        '#conversas':['Conversas com reciprocidade','Área privada · mensagens'],
        '#experiencias':['Escolha como quer viver o unio','Área privada · experiências'],
        '#perfil':['Seu perfil, no seu ritmo','Área privada · perfil']
        ,'#comunidades':['Comunidades para conversar com intenção','Área privada · comunidades']
      }[r]||['Pessoas com interesses próximos','Área privada · descobrir'];
      heading.textContent=copy[0];eyebrow.textContent=copy[1];
    }
    let panel=document.querySelector('#experience-panel');
    if(r==='#experiencias'){
      if(!panel){panel=document.createElement('section');panel.id='experience-panel';panel.className='card';panel.style.cssText='padding:24px;background:linear-gradient(135deg,#fffaf0,#f7f1e8);border:1px solid #d4b27a88';panel.innerHTML='<img src="mimo-reactions.png" alt="Mimo, guia das conexões" class="mimo-guide" style="width:92px;height:92px;object-fit:cover;object-position:0 0;border-radius:50%;float:right;filter:drop-shadow(0 0 18px #d4b27a)"><div class="eyebrow">Mimo · experiências</div><h2>Mais clareza, ou mais encanto?</h2><p style="color:var(--muted)">A experiência clássica mantém o foco na descoberta. A experiência mágica acrescenta estados emocionais, comunidades guiadas e celebrações sutis — sempre com controle e respeito ao seu ritmo.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><a href="magic.html" style="padding:10px 14px;border-radius:999px;background:var(--forest);color:#fff;text-decoration:none;font-weight:800">Ativar experiência mágica</a><a href="#descobrir" style="padding:10px 14px;border-radius:999px;border:1px solid var(--border);color:var(--ink);text-decoration:none;font-weight:800">Continuar clássica</a></div>';document.querySelector('main')?.append(panel)}
    }else if(panel)panel.remove();
  };
  apply();
  addEventListener('hashchange',apply);
  // Os módulos legados são criados de forma assíncrona no app.html. Uma
  // segunda aplicação atrasada é suficiente; observer contínuo gerava custo
  // desnecessário e podia provocar instabilidade em sessões longas.
  setTimeout(apply,500);
  setTimeout(apply,1500);
  setInterval(()=>{if(route()!=='#descobrir')apply();hide('#unio-profile-calibration',route()!=='#perfil');hide('#unio-profile-communities',route()!=='#perfil')},300);
  setInterval(()=>{if(route()!=='#comunidades')return;document.querySelectorAll('#unio-communities article').forEach(article=>{const title=article.querySelector('strong'),id=article.querySelector('[data-community-join]')?.dataset.communityJoin;if(title&&id&&!title.closest('a')){const link=document.createElement('a');link.href='/community/'+id;link.textContent=title.textContent;link.style.cssText='display:block;margin-top:6px;color:var(--ink);font-weight:800;text-decoration:none';title.replaceWith(link)}})},1000);
})();
