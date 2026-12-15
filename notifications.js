(()=>{
  const token=localStorage.getItem('unio-token'),main=document.querySelector('main');
  if(!main||document.querySelector('#unio-notifications'))return;
  const style=document.createElement('style');
  style.textContent='.notification-card{display:grid;gap:4px;margin:10px 0;padding:14px 16px;border:1px solid #ded6cf;border-radius:14px;background:#fff}.notification-card strong{font-weight:800}.notification-card span{color:#68736d;font-size:13px}.notification-empty{margin-top:18px;padding:18px;border:1px dashed #ded6cf;border-radius:14px;color:#68736d}.notification-error{border-color:#9b3d5d;color:#9b3d5d}';
  document.head.append(style);
  const box=document.createElement('section');box.id='unio-notifications';
  box.innerHTML='<div class="eyebrow">Área privada · histórico</div><h2>Notificações</h2><p>O Mimo reúne aqui reações, respostas e conexões.</p><div id="notification-list"></div>';
  main.prepend(box);Array.from(main.children).forEach(x=>{if(x!==box)x.style.setProperty('display','none','important')});
  const list=box.querySelector('#notification-list');
  const render=(items,state='ready')=>{list.replaceChildren();if(state==='error'){const e=document.createElement('div');e.className='notification-empty notification-error';e.textContent='Não foi possível carregar seu histórico agora. Tente novamente.';list.append(e);return}if(!items.length){const e=document.createElement('div');e.className='notification-empty';e.textContent='Ainda não há novidades. Quando alguém reagir, responder ou enviar um pedido de conexão, o Mimo avisa você aqui.';list.append(e);return}items.forEach(x=>{const name=x.payload?.fromUserName||'Alguém da comunidade';const action={friend_request:' enviou um pedido de conexão.',reaction:' reagiu a uma publicação sua.',comment:' comentou uma publicação sua.'}[x.type]||' gerou uma nova atividade no UNIU.';const card=document.createElement('article');card.className='notification-card';const strong=document.createElement('strong');if(x.payload?.fromUserId){const link=document.createElement('a');link.href='/profile/'+encodeURIComponent(x.payload.fromUserId);link.textContent=name;strong.append(link,document.createTextNode(action))}else strong.textContent=name+action;const time=document.createElement('span');time.textContent=new Date(x.createdAt).toLocaleString('pt-BR');card.append(strong,time);list.append(card)})};
  fetch('/api/notifications',{headers:token?{Authorization:'Bearer '+token}:{}}).then(r=>r.ok?r.json():Promise.reject()).then(d=>render(d.notifications||[])).catch(()=>render([],'error'));
})();
