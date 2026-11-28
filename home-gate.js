import {auth,ready,onAuthStateChanged,loginPath} from './auth-core.js';
const gate=document.getElementById('home-gate-status');
try{const user=await ready;if(!user)location.replace(loginPath());else{document.body.classList.remove('home-auth-pending');onAuthStateChanged(auth,next=>{if(!next||next.uid!==user.uid){document.body.classList.add('home-auth-pending');location.replace(loginPath())}})}}catch(e){const s='No se pudo comprobar tu sesión. Abre el inicio de sesión para volver a intentarlo.';if(window.nexusSetText)window.nexusSetText(gate,s);else gate.textContent=s;console.error(e)}
