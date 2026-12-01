/* I18N */
const DICT={{DATA_DICT}};
let LANG=S.lang||(/^th/i.test(navigator.language||'th')?'th':'en');
const THAI=/[\u0E00-\u0E7F]/,ORIG=new WeakMap(),TRC=new WeakMap(),TAT=['title','aria-label','placeholder','alt'];let RXT=null;
const trs=str=>{if(!RXT){const ks=Object.keys(DICT).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));RXT=ks.length?new RegExp(ks.join('|'),'g'):/$^/}return str.replace(RXT,m=>DICT[m])},T_=s=>LANG=='en'?trs(s):s;
function trNode(n){if(n.nodeType==3){if(TRC.get(n)===n.data||!THAI.test(n.data))return;const p=n.parentNode;if(p&&p.closest&&p.closest('script,style,[data-nt]'))return;const o=n.data,t=trs(o);if(t!==o){ORIG.set(n,o);TRC.set(n,t);n.data=t}}else if(n.nodeType==1&&n.getAttribute){if(n.closest('[data-nt]'))return;for(const a of TAT){const v=n.getAttribute(a);if(v&&THAI.test(v)){const t=trs(v);if(t!==v){n.setAttribute('data-o-'+a,v);n.setAttribute(a,t)}}}}}
function walkTr(root){if(root.nodeType==3)return trNode(root);trNode(root);const w=document.createTreeWalker(root,5);let n;while(n=w.nextNode())trNode(n)}
function restoreTh(){const w=document.createTreeWalker($('#stage'),5);let n;while(n=w.nextNode()){if(n.nodeType==3){if(ORIG.has(n)){n.data=ORIG.get(n);ORIG.delete(n);TRC.delete(n)}}else TAT.forEach(a=>{const o=n.getAttribute('data-o-'+a);if(o!=null){n.setAttribute(a,o);n.removeAttribute('data-o-'+a)}})}}
new MutationObserver(ms=>{if(LANG!='en')return;for(const m of ms){if(m.type=='childList')m.addedNodes.forEach(walkTr);else trNode(m.target)}}).observe($('#stage'),{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:TAT});
function langBtn(){$('#lgb').innerHTML=`<span>🌐</span><span class="lgt">${LANG=='th'?'<b>TH</b>':'TH'}·${LANG=='en'?'<b>EN</b>':'EN'}</span>`;$$('#lgs [data-l]').forEach(b=>{b.classList.toggle('on',b.dataset.l==LANG);b.classList.toggle('alt',b.dataset.l!=LANG)})}
function setLang(l){LANG=l;S.lang=l;save();document.documentElement.lang=l;if(l=='en')walkTr($('#stage'));else restoreTh();langBtn();R[curP]&&R[curP]();if(l=='en')walkTr($('#stage'))}
$('#lgs').onclick=e=>{const b=e.target.closest('[data-l]');if(b&&b.dataset.l!=LANG)setLang(b.dataset.l)};
document.documentElement.lang=LANG;langBtn();if(LANG=='en')walkTr($('#stage'));
th();hud();chk();fit();show(location.hash.slice(1)||'home');
</script></body></html>
