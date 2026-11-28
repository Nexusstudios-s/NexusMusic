import {auth,db} from './auth-core.js';
import {doc,getDoc,setDoc,deleteDoc,onSnapshot,serverTimestamp,collection,addDoc,query,orderBy,limit} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import {nameStyle} from './name-effects.js';
import {identity,httpsURL} from './avatar.js';
export const ownerEmail='santhiagocaro05@gmail.com';
export const isCommunityOwner=u=>!!u&&u.email===ownerEmail&&u.emailVerified===true;
export const profileRef=uid=>doc(db,'nexusMusicProfiles',uid);
export const presenceRef=uid=>doc(db,'nexusMusicListening',uid);
export const postsRef=collection(db,'nexusMusicForum');
export const postRef=id=>doc(db,'nexusMusicForum',id);
export const reactionsRef=id=>collection(db,'nexusMusicForum',id,'reactions');
export const reactionRef=(id,uid)=>doc(db,'nexusMusicForum',id,'reactions',uid);
export const commentsRef=id=>collection(db,'nexusMusicForum',id,'comments');
export async function loadIdentity(uid,user){let p={},shared={};try{const s=await getDoc(profileRef(uid));p=s.data()||{}}catch{}try{const s=await getDoc(doc(db,'users',uid));shared=s.data()||{}}catch{}const id=identity(user,{...shared,...(p.name?{displayName:p.name}:{}),...(p.photo?{photoUrl:p.photo}:{})});return {...id,...nameStyle(shared),bio:p.bio??(typeof shared.bio==='string'?shared.bio:''),shareListening:p.shareListening===true}}
export function saveCommunityProfile(uid,data){if(auth.currentUser?.uid!==uid)throw Error('Sesión inválida');return setDoc(profileRef(uid),{name:data.name,photo:httpsURL(data.photo),bio:data.bio,shareListening:!!data.shareListening,updatedAt:serverTimestamp()})}
export function listenPresence(uid,fn,err){return onSnapshot(presenceRef(uid),s=>fn(s.data()||null),err)}
export function activePresence(p,now=Date.now()){const t=p?.updatedAt?.toMillis?.();return !!(p&&typeof t==='number'&&now-t<90000&&t-now<30000&&p.title)}
export {doc,getDoc,setDoc,deleteDoc,onSnapshot,serverTimestamp,collection,addDoc,query,orderBy,limit};
