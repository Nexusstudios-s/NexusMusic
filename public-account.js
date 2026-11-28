import {ready,onAuthStateChanged,auth} from './auth-core.js';
const paint=u=>document.querySelectorAll('[data-account-link]').forEach(a=>{a.href=u?'/profile':'/login';{const label=u?'Mi cuenta':'Iniciar sesión';if(window.nexusSetText)window.nexusSetText(a,label);else a.textContent=label}});ready.then(paint).catch(()=>{});onAuthStateChanged(auth,paint);
