var KEY='gi_practice_v1',S;try{S=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){S={}}
S.a=S.a||{};S.f=S.f||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}upd()}
var L='אבגדה',app=document.getElementById('app'),CACHE={};
function upd(){var n=Object.keys(S.f).filter(function(k){return S.f[k]}).length;document.getElementById('finlink').textContent='סיום (⚑ '+n+')'}
function loadEx(n,cb){if(window.EX&&EX[n]!==undefined)return cb();if(!window.EXF||!EXF[n]){window.EX=window.EX||{};EX[n]=null;return cb()}var s=document.createElement('script');s.src=EXF[n];s.onload=cb;s.onerror=function(){window.EX=window.EX||{};EX[n]=null;cb()};document.head.appendChild(s)}
function load(n,cb){function fin(){loadEx(n,function(){cb(LEC[n])})}if(window.LEC&&LEC[n])return fin();var s=document.createElement('script');s.src=((parseInt(n,10)+1)+'-v9d'+n+'.js');s.onload=fin;document.head.appendChild(s)}
var FL={g:'מבוסס על חומר ההרצאות',p:'מבוסס חלקית על חומר ההרצאות',n:'לא נלמד בהרצאות: אין כאן הסבר מעבר לחומר'};
function exhtml(n,q,i){var e=window.EX&&EX[n]&&EX[n][i];if(!e)return'';var h='<div class="ex"><details><summary>💡 הסבר לשאלה</summary><div class="exb">'+esc(e.q)+'<div class="exs">'+FL[e.f]+' · '+esc(e.src)+'</div></div></details><div class="exo">הסבר לכל אפשרות:</div>';
for(var j=0;j<5;j++){if(!e.o[j])continue;var good=q.kind=='letters'&&q.ok.indexOf(j)>=0;h+='<details class="'+(good?'okd':'')+'"><summary>'+L[j]+(good?' ✓':'')+'</summary><div class="exb">'+esc(e.o[j])+'</div></details>'}
return h+'</div>'}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function home(){var h='<h1>תרגול ממבחני עבר, לפי הרצאות</h1><p class="note">בחר/י תשובה והתשובה מהקובץ תיחשף. סמן/י ⚑ שאלות לחזרה ובסוף לחץ/י "סיום" ליצירת PDF של השאלות המסומנות.</p>';
LECS.forEach(function(l){var a=0,f=0;for(var k in S.a)if(k.indexOf(l.n+':')==0)a++;for(var k in S.f)if(S.f[k]&&k.indexOf(l.n+':')==0)f++;
h+='<a class="lec" href="#/lec/'+l.n+'"><span>'+esc(l.title)+'</span><small>'+a+'/'+l.count+(f?' · ⚑'+f:'')+'</small></a>'});app.innerHTML=h}
function qhtml(n,q,i){var k=n+':'+q.id,ch=S.a[k],h='<div class="q" id="q'+i+'"><div class="src"><span>שאלה '+(i+1)+' · '+esc(q.src)+'</span></div>';
q.img.forEach(function(b){h+='<div class="imgw"><img loading="lazy" alt="שאלה" src="data:image/jpeg;base64,'+b+'"></div>'});h+='<div class="hint">הקש על התמונה להגדלה</div>';
h+='<div class="opts">';for(var j=0;j<5;j++){var c='';if(ch!==undefined){if(j==ch)c=q.kind=='letters'?(q.ok.indexOf(j)>=0?'good':'bad'):'pick';else if(q.kind=='letters'&&q.ok.indexOf(j)>=0)c='rt'}
h+='<button class="'+c+'" data-k="'+k+'" data-j="'+j+'" '+(ch!==undefined?'disabled':'')+'>'+L[j]+'</button>'}h+='</div>';
if(ch!==undefined){var cl,t;if(q.kind=='letters'){var ok=q.ok.indexOf(ch)>=0;cl=ok?'good':'bad';t=(ok?'נכון. ':'לא נכון. ')+'התשובה לפי הקובץ: '+esc(q.ans)}else if(q.kind=='none'){cl='neu';t='אין תשובה בקובץ המקור'}else{cl='neu';t='התשובה לפי הקובץ: '+esc(q.ans)}
h+='<div class="res '+cl+'">'+t+'</div>'}
if(ch!==undefined)h+=exhtml(n,q,i);h+='<div class="row"><button class="flag'+(S.f[k]?' on':'')+'" data-fk="'+k+'">⚑ '+(S.f[k]?'מסומן':'סמן לחזרה')+'</button>'+(ch!==undefined?'<button data-reset="'+k+'">נסה שוב</button>':'')+'</div></div>';return h}
function lec(n){var l=LECS.filter(function(x){return x.n==n})[0];if(!l)return home();app.innerHTML='<p>טוען...</p>';load(n,function(d){
var h='<h1>'+esc(l.title)+'</h1><p class="note">'+d.length+' שאלות. מקור כל שאלה מעליה.</p>';var GR=[["דימום ממערכת העיכול העליונה (UGIB)", [0, 11, 29, 35, 38, 43, 47, 56]], ["דימום ממערכת העיכול התחתונה (LGIB) ודיברטיקולוזיס", [1, 6, 15, 24, 33, 42, 57, 58, 65]], ["דימום ממקור לא ידוע (Obscure GI bleeding)", [59, 66]], ["בטן חריפה וכאב בטן (PBL)", [2, 3, 12, 16]], ["פוליפים בקולון", [4, 21, 22, 23, 27, 32, 34, 37, 39, 45, 48, 52, 54, 67]], ["תסמונות משפחתיות (FAP, לינץ׳, פוטץ-ג׳גרס)", [5, 7, 8, 19, 20, 25, 31, 36, 40, 41, 46, 53, 60, 63]], ["סרטן מעי גס וגידולים: דרוג וטיפול", [9, 10, 13, 14, 17, 18, 28]], ["סקר סרטן מעי גס (FIT, קולונוסקופיה)", [30, 44, 49, 50, 51, 55, 61, 62, 64]], ["שונות (שאלת תמונה)", [26]]];if(n=='19'){var nv='<div style="margin:8px 0;line-height:2">';GR.forEach(function(g,gi){nv+='<span data-g="g'+gi+'" style="display:inline-block;margin:2px 4px;padding:2px 10px;border:1px solid #888;border-radius:12px;cursor:pointer">'+g[0]+' ('+g[1].length+')</span>'});h+=nv+'</div>';GR.forEach(function(g,gi){h+='<h2 id="g'+gi+'" style="margin-top:28px">'+g[0]+' ('+g[1].length+')</h2>';g[1].forEach(function(i){h+=qhtml(n,d[i],i)})})}else{d.forEach(function(q,i){h+=qhtml(n,q,i)})}
var idx=LECS.map(function(x){return x.n}).indexOf(n);h+='<div class="nav">'+(idx>0?'<a href="#/lec/'+LECS[idx-1].n+'">הקודמת</a>':'')+'<a href="#/">רשימה</a>'+(idx<LECS.length-1?'<a href="#/lec/'+LECS[idx+1].n+'">הבאה</a>':'<a href="#/finish">סיום</a>')+'</div>';
app.innerHTML=h;app.onclick=function(e){if(e.target.dataset&&e.target.dataset.g){document.getElementById(e.target.dataset.g).scrollIntoView();return}if(e.target.tagName=='IMG'){e.target.classList.toggle('zoom');return}var b=e.target.closest('button');if(!b)return;var y=window.scrollY;
if(b.dataset.j!==undefined){S.a[b.dataset.k]=+b.dataset.j}else if(b.dataset.fk){S.f[b.dataset.fk]=!S.f[b.dataset.fk]}else if(b.dataset.reset){delete S.a[b.dataset.reset]}else return;save();
var q=b.closest('.q'),i=+q.id.slice(1);q.outerHTML=qhtml(n,d[i],i)}})}
// ---- finish + PDF
function finish(){app.innerHTML='<p>טוען...</p>';var ks=Object.keys(S.f).filter(function(k){return S.f[k]}),by={};ks.forEach(function(k){var n=k.split(':')[0];(by[n]=by[n]||[]).push(k)});
var ns=LECS.map(function(l){return l.n}).filter(function(n){return by[n]}),list=[],pend=ns.length;
if(!ns.length){app.innerHTML='<h1>סיום</h1><p class="note">עוד לא סומנו שאלות. סמן/י ⚑ בשאלות שרוצים לחזור עליהן.</p><a class="btn" href="#/">לרשימה</a>';return}
ns.forEach(function(n){load(n,function(d){d.forEach(function(q){if(S.f[n+':'+q.id])list.push({n:n,q:q,title:LECS.filter(function(x){return x.n==n})[0].title})});if(--pend==0)show(list,ns)})})}
function show(list,ns){list.sort(function(a,b){return ns.indexOf(a.n)-ns.indexOf(b.n)});
var h='<h1>סיום: '+list.length+' שאלות מסומנות</h1><p class="note">ה-PDF כולל עמוד לכל שאלה (עם מקום לכתיבה), ואחריהם עמודי תשובות לפי הקבצים בלבד.</p><button class="btn" id="mk">צור PDF</button><p id="st" class="note"></p>';
list.forEach(function(x){h+='<div class="item">'+esc(x.title)+' · '+esc(x.q.src)+'</div>'});h+='<div class="nav"><a href="#/">חזרה</a></div>';app.innerHTML=h;
document.getElementById('mk').onclick=function(){var st=document.getElementById('st');st.textContent='יוצר...';setTimeout(function(){makePDF(list).then(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='gi_flagged_questions.pdf';document.body.appendChild(a);a.click();st.innerHTML='נוצר. אם ההורדה לא התחילה: <a href="'+a.href+'" target="_blank">פתח את ה-PDF</a>'})['catch'](function(e){st.textContent='שגיאה: '+e})},30)}}
function loadImg(b){return new Promise(function(r){var i=new Image();i.onload=function(){r(i)};i.src='data:image/jpeg;base64,'+b})}
function wrapRTL(c,t,x,y,maxw,lh){var w=t.split(' '),line='';w.forEach(function(wd){var tt=line?line+' '+wd:wd;if(c.measureText(tt).width>maxw&&line){c.fillText(line,x,y);y+=lh;line=wd}else line=tt});c.fillText(line,x,y);return y+lh}
function mkc(){var c=document.createElement('canvas');c.width=1240;c.height=1754;var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1240,1754);g.direction='rtl';g.textAlign='right';g.fillStyle='#000';return[c,g]}
async function makePDF(list){var pages=[];
for(var i=0;i<list.length;i++){var x=list[i],cg=mkc(),c=cg[0],g=cg[1];g.font='bold 30px Arial';g.fillStyle='#7a1f3d';var y=wrapRTL(g,x.title+' · שאלה '+(i+1),1170,90,1100,40);g.font='26px Arial';g.fillStyle='#000';y=wrapRTL(g,'מקור: '+x.q.src,1170,y+4,1100,36);y+=10;
for(var k=0;k<x.q.img.length;k++){var im=await loadImg(x.q.img[k]),w=1100,h=im.height*w/im.width;if(y+h>1700){h=1700-y;}g.drawImage(im,70,y,w,im.height*w/im.width);y+=im.height*w/im.width+20}
pages.push(c)}
var rows=list.map(function(x,i){return(i+1)+'. '+x.q.src+' | '+(x.q.kind=='none'?'אין תשובה בקובץ':x.q.ans)}),per=26;
for(var p=0;p<rows.length;p+=per){var cg2=mkc(),c2=cg2[0],g2=cg2[1];g2.font='bold 32px Arial';g2.fillStyle='#7a1f3d';g2.fillText('תשובות (לפי הקבצים בלבד)',1170,90);g2.font='24px Arial';g2.fillStyle='#000';var yy=150;rows.slice(p,p+per).forEach(function(r){yy=wrapRTL(g2,r,1170,yy,1100,34)+10});pages.push(c2)}
var jp=pages.map(function(c){var u=c.toDataURL('image/jpeg',0.85).split(',')[1],bin=atob(u),a=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return a});
return pdfFromJpegs(jp,1240,1754)}
function pdfFromJpegs(jp,W,H){var enc=new TextEncoder(),parts=[],off=[],len=0;function add(x){if(typeof x=='string')x=enc.encode(x);parts.push(x);len+=x.length}
function obj(n,body){off[n]=len;add(n+' 0 obj\n');if(body!==undefined)add(body);}
add('%PDF-1.4\n');var N=jp.length,kids=[];for(var i=0;i<N;i++)kids.push((3+i*3)+' 0 R');
obj(1,'<</Type/Catalog/Pages 2 0 R>>\nendobj\n');obj(2,'<</Type/Pages/Kids['+kids.join(' ')+']/Count '+N+'>>\nendobj\n');
for(var i=0;i<N;i++){var p=3+i*3;obj(p,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I'+i+' '+(p+1)+' 0 R>>>>/Contents '+(p+2)+' 0 R>>\nendobj\n');
obj(p+1,'<</Type/XObject/Subtype/Image/Width '+W+'/Height '+H+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+jp[i].length+'>>\nstream\n');add(jp[i]);add('\nendstream\nendobj\n');
var cs='q 595 0 0 842 0 0 cm /I'+i+' Do Q';obj(p+2,'<</Length '+cs.length+'>>\nstream\n'+cs+'\nendstream\nendobj\n')}
var xr=len,tot=3+N*3;add('xref\n0 '+tot+'\n0000000000 65535 f \n');for(var n=1;n<tot;n++)add(('0000000000'+off[n]).slice(-10)+' 00000 n \n');add('trailer\n<</Size '+tot+'/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF');
return new Blob(parts,{type:'application/pdf'})}
function route(){var h=location.hash,m=h.match(/^#\/lec\/(\w+)/);window.scrollTo(0,0);if(m)lec(m[1]);else if(h=='#/finish')finish();else home()}
window.addEventListener('hashchange',route);upd();route();
