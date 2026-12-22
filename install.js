// Capture the Android install event even if Home is mounted later in the session.
const HubInstall=(()=>{
 const mode=matchMedia('(display-mode: standalone)');
 const android=/Android/i.test(navigator.userAgent)||navigator.userAgentData?.platform==='Android';
 const ios=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const desktop=!android&&!ios;
 let pending,installed=false;
 const hidden=()=>mode.matches||navigator.standalone===true||installed;
 const icon=kind=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(kind==='android'?'<path d="M3 16a9 9 0 0 1 18 0H3ZM7 8 5 5m12 3 2-3M8 12h.1m7.9 0h.1"/>':'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>')+'</svg>';
 function home(){
  const buttons=['android','iphone'].map(k=>'<button type="button" data-hub-install="'+k+'">'+icon(k)+'Install on '+(k==='android'?'Android':'iPhone')+'</button>');
  if(ios)buttons.reverse();
  return '<section class="hub-install" aria-label="Install the Hub" '+(hidden()?'hidden':'')+'><strong>Get the Hub on your phone</strong><div>'+buttons.join('')+'</div></section>';
 }
 function sync(){
  const bar=document.querySelector('.hub-install');
  if(bar)bar.hidden=hidden();
  if(hidden())document.getElementById('hub-install-help')?.close();
 }
 mode.addEventListener?.('change',sync);
 window.addEventListener('beforeinstallprompt',event=>{
  if(!android||hidden())return;
  event.preventDefault();pending=event;
 });
 window.addEventListener('appinstalled',()=>{pending=null;installed=true;sync()});
 window.addEventListener('hashchange',()=>document.getElementById('hub-install-help')?.close());
 function help(platform){
  const apple=platform==='iphone',name=apple?'iPhone':'Android';
  const browser=apple?'Safari':'Chrome';
  const dialog=document.createElement('dialog');
  dialog.id='hub-install-help';dialog.setAttribute('aria-labelledby','hub-install-title');
  const steps=apple?
    '<li>Tap <b>Share</b> (the square with an up arrow). If needed, open the page menu first.</li><li>Choose <b>Add to Home Screen</b>. If missing, scroll to <b>Edit Actions</b> to add it.</li><li>Turn on <b>Open as Web App</b> if shown, then tap <b>Add</b>.</li>':
    '<li>Tap the <b>⋮</b> menu in Chrome.</li><li>Choose <b>Add to Home screen</b> or <b>Install app</b>.</li><li>Choose <b>Install</b> if offered and confirm. If you only see <b>Create shortcut</b>, that adds a link to the site.</li>';
  dialog.innerHTML='<form method="dialog"><button aria-label="Close install instructions" autofocus>×</button></form><h2 id="hub-install-title">Install on '+name+'</h2>'+
   (desktop?'<img src="assets/brand/hub-qr.png" alt="QR code for the UE5 Learning Hub" width="164" height="164"><p>Scan with your '+name+' camera to open the Hub in '+browser+'.</p>':'<p>Open the Hub in <b>'+browser+'</b> on your '+name+'. If you are in another app, copy the Hub link into '+browser+'.</p>')+
   '<ol>'+steps+'</ol><p>Internet access is needed. Progress stays on the device and browser where you saved it.</p><button class="hub-copy" type="button">Copy Hub link</button><p role="status"></p>';
  const status=dialog.querySelector('[role=status]');
  dialog.querySelector('.hub-copy').onclick=async()=>{
   const link=new URL('./',location.href).href;
   try{await navigator.clipboard.writeText(link);status.textContent='Hub link copied.'}
   catch{const field=document.createElement('input');field.setAttribute('aria-label','Hub link');field.readOnly=true;field.value=link;status.replaceChildren(field);field.select()}
  };
  dialog.onclose=()=>dialog.remove();
  dialog.onclick=e=>{if(e.target===dialog&&e.clientX!==0){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
  document.body.append(dialog);dialog.showModal();
 }
 document.addEventListener('click',async e=>{
  const button=e.target.closest('[data-hub-install]');
  if(!button||hidden())return;
  const platform=button.dataset.hubInstall;
  if(platform==='android'&&pending){
   const request=pending;pending=null;
   try{
    await request.prompt();
    const choice=await request.userChoice;
    if(choice?.outcome==='accepted'){installed=true;sync()}
    return;
   }catch{if(!button.isConnected||hidden())return}
  }
  help(platform);
 });
 return {home};
})();
