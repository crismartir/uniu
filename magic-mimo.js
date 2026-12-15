(()=>{
  const labels={
    'curti':['Curti','0% 0%'],
    'um-abraco':['Um abraço','50% 100%']
  };
  const replaceText=(from,to)=>document.body.querySelectorAll('*').forEach(node=>{if(node.children.length===0&&node.textContent.includes(from))node.textContent=node.textContent.replaceAll(from,to)});
  const enhance=()=>{
    document.querySelectorAll('img.lumi').forEach(img=>{img.src='mimo-reactions.png';img.alt='Mimo, guia das conexões';img.className='mimo-guide';img.style.objectFit='cover';img.style.objectPosition='0 0';img.style.borderRadius='50%'});
    document.querySelectorAll('button.reaction').forEach(button=>{
      if(button.dataset.mimoEnhanced)return;
      const raw=button.getAttribute('onclick')||'';
      const match=raw.match(/react\((\d+),/); if(!match)return;
      const state=button.textContent.includes('💛')?'um-abraco':'curti';
      button.dataset.mimoEnhanced='true';button.setAttribute('aria-label',labels[state][0]);button.textContent='';button.style.cssText='width:48px;height:48px;border:1px solid #d4b27a88;border-radius:14px;background:#fff url("/mimo-reactions.png") '+labels[state][1]+'/500% 200% no-repeat;background-size:500% 200%;cursor:pointer';
      button.onclick=()=>window.react(Number(match[1]),state);
    });
  };
  replaceText('Lumi','Mimo');replaceText('luz','presença');
  const observer=new MutationObserver(enhance);observer.observe(document.body,{childList:true,subtree:true});enhance();
})();
