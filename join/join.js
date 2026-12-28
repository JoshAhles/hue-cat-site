'use strict';
// A GET, unfurl or store click must never create a request. Fragments are
// kept out of requests to the static host and are never sent to stores.
const openGame=document.getElementById('launch');
if(openGame){
  const show=(id,on)=>{document.getElementById(id).hidden=!on};
  const note=document.getElementById('note');
  const android=/Android/i.test(navigator.userAgent),apple=/iPhone|iPad|iPod/i.test(navigator.userAgent);
  if(android) show('ios',false);
  if(apple) show('android',false);
  const update=()=>{
    const token=location.hash.slice(1),ok=/^[a-zA-Z0-9_-]{24}$/.test(token);
    show('accept',ok);
    if(!ok){
      openGame.removeAttribute('href');
      note.textContent='This link is incomplete. Ask your friend to send a fresh invitation.';
      return;
    }
    openGame.href=android
      ? 'intent://invite/'+token+'#Intent;scheme=com.codebuckyllc.huecat;package=com.codebuckyllc.huecat;end'
      : 'com.codebuckyllc.huecat://invite/'+token;
    note.textContent='Already have Hue Cat? Skip to step 2.';
  };
  update();
  window.addEventListener('hashchange',update);
}
