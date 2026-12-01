/* ===== Student app ===== */
const SKEY="ef_backup_";
let S=blank(), LOGIN=null, REV=false, OPEN=null, PR={}, SESS={}, ERR="", BUSY=false;
const app=$("#app");

/* ----- saving ----- */
const pick=()=>pickOf(S);
let rt=null,wr=false,dirty=false;
function backup(){try{localStorage.setItem(SKEY+nk(LOGIN),JSON.stringify(pick()))}catch(e){}}
const nk=n=>String(n||"").trim().replace(/\s+/g," ").toLowerCase();
function save(touch){
  if(touch){S.last=Date.now();if(!S.joined)S.joined=S.last}
  if(!LOGIN)return;
  backup();clearTimeout(rt);rt=setTimeout(flush,600);
}
async function flush(){
  if(!LOGIN)return;
  if(wr){dirty=true;return}
  wr=true;
  try{const ok=await rpc("student_save",{p_name:LOGIN,p_data:pick()});if(!ok)toast("تعذر الحفظ، أخبر معلمتك")}
  catch(e){toast("تعذر الحفظ الآن، سنحاول مرة أخرى")}
  wr=false;
  if(dirty){dirty=false;flush()}
}
addEventListener("pagehide",()=>{if(LOGIN&&rt){clearTimeout(rt);rt=null;try{rpc("student_save",{p_name:LOGIN,p_data:pick()},true).catch(()=>{})}catch(e){}}});

/* ----- views ----- */
function view(){
  if(!LOGIN)viewLogin();
  else if(S.step==="welcome")viewWelcome();
  else if(S.step==="test")viewTest();
  else if(S.step==="result")viewResult();
  else if(S.step==="progress")viewProgress();
  else if(S.tests.length)viewPlan();
  else viewWelcome();
}
function render(){view();window.scrollTo(0,0)}
function refresh(){view()}
function topbar(){
  const r=S.name?`<span class="row"><span class="small muted">${esc(S.name)}</span><button class="btn ghost sm" type="button" data-act="logout">خروج</button></span>`:"";
  return `<div class="top"><span class="brand">تأسيس الإنجليزي</span>${r}</div>`;
}
const note=()=>`<p class="small muted">يُحفظ تقدمك تلقائيًا ويراه معلمك.</p>`;
const tabs=cur=>`<div class="seg two" role="group" aria-label="الأقسام"><button type="button" aria-pressed="${cur==="plan"}" data-act="tab" data-v="plan">خطتي</button><button type="button" aria-pressed="${cur==="progress"}" data-act="tab" data-v="progress">تقدمي</button></div>`;

function viewLogin(){
  app.innerHTML=`<div class="top"><span class="brand">تأسيس الإنجليزي</span></div>
  <section class="hero login">
    <h1>أهلًا بك في <mark>الإنجليزي</mark></h1>
    <button class="bubble" data-act="hello" type="button">${SPK}<span>Hello! I am learning English.</span></button>
    <form class="card" id="lf" autocomplete="off">
      <label class="lbl" for="nm">اكتب اسمك</label>
      <input type="text" id="nm" class="big-in" placeholder="اسمك هنا" autocomplete="off" maxlength="60">
      ${ERR?`<div class="err" role="alert">${esc(ERR)}</div>`:""}
      <button class="btn lg" type="submit" ${BUSY?"disabled":""}>${BUSY?"لحظة…":"ادخل"}</button>
    </form>
  </section>`;
  const f=$("#lf");f.addEventListener("submit",e=>{e.preventDefault();doLogin($("#nm").value)});
  $("#nm").focus();
}
async function doLogin(raw){
  const name=String(raw||"").trim();
  if(!name){ERR="اكتب اسمك أولًا";refresh();return}
  BUSY=true;ERR="";refresh();
  try{
    const r=await rpc("student_login",{p_name:name});
    if(!r||!r.ok){ERR=r&&r.error==="full"?"تعذر التسجيل الآن. أخبر معلمتك.":"اكتب اسمك (حتى 60 حرفًا).";BUSY=false;refresh();return}
    let st=Object.assign(blank(),r.data||{});normalize(st);
    try{ // use the device copy if it is newer (a save may have failed earlier)
      const b=JSON.parse(localStorage.getItem(SKEY+nk(r.name))||"null");
      if(b&&typeof b==="object"&&(b.last||0)>(st.last||0)){st=normalize(Object.assign(blank(),b))}
    }catch(e){}
    S=st;S.name=r.name;LOGIN=r.name;PR={};SESS={};
    S.step=S.tests.length?"plan":"welcome";
    BUSY=false;
    if(S.tests.length&&(S.last||0)>0)save(false);
    render();
  }catch(e){
    BUSY=false;
    ERR=e&&e.message==="config"?"الموقع غير مُعدّ بعد. أخبر معلمتك.":"تعذر الاتصال. تأكد من الإنترنت وحاول مرة أخرى.";
    refresh();
  }
}

function viewWelcome(){
  const grades=GRADES.filter(g=>g.st===S.stage);
  app.innerHTML=`${topbar()}
  <section class="hero">
    <h1>أهلًا <mark>${esc(S.name)}</mark>!</h1>
    <p class="muted">اختبار قصير يحدد مستواك، ثم خطة أسبوعية بدروس وتمارين وصوت. يُحفظ تقدمك تلقائيًا ويتابعه معلمك.</p>
    <button class="bubble" data-act="hello" type="button">${SPK}<span>Hello! I am learning English.</span></button>
  </section>
  <ol class="route">
    <li><b>اختبار</b><span class="muted">14 سؤالًا في 7 مهارات</span></li>
    <li><b>خطة</b><span class="muted">دروس مرتبة في أسابيع</span></li>
    <li><b>متابعة</b><span class="muted">قارن نتائجك على فترات</span></li>
  </ol>
  <section class="card">
    <div class="lbl">مرحلتك الدراسية</div>
    <div class="chips">${STAGES.map(s=>`<button class="chip" type="button" aria-pressed="${s===S.stage}" data-act="stage" data-v="${s}">${s}</button>`).join("")}</div>
    <div class="lbl">${S.stage==="بالغ"?"مستواك":"الصف"}</div>
    <div class="chips">${grades.map(g=>`<button class="chip" type="button" aria-pressed="${g.id===S.grade}" data-act="grade" data-v="${g.id}">${g.n}</button>`).join("")}</div>
    <button class="btn" type="button" data-act="start">${S.tests.length?"اختبار جديد":"ابدأ الاختبار"}</button>
    ${S.tests.length?`<button class="btn ghost" type="button" data-act="tab" data-v="plan">العودة إلى خطتي</button>`:""}
    ${note()}
  </section>`;
}
function viewTest(){
  const q=T[S.qi],last=S.qi===T.length-1,a=S.ans[S.qi];
  const opts=shuf(q.o,"t"+S.qi);
  app.innerHTML=`${topbar()}
  <section class="card">
    <div class="row sb small"><span class="muted num">السؤال ${S.qi+1} من ${T.length}</span><span class="pill on">${DOM[q.d]}</span></div>
    <div class="bar"><i style="width:${S.qi/T.length*100}%"></i></div>
    <div class="qtext">${esc(q.q)}</div>
    ${q.s?`<div class="row"><button class="say" type="button" data-act="say" data-t="${esc(q.s)}">${SPK}<span>استمع</span></button><button class="link" type="button" data-act="reveal">${REV?"إخفاء النص":"إظهار النص"}</button></div>${REV?`<div class="passage">${esc(q.s)}</div>`:""}`:""}
    ${q.p?`<div class="passage">${esc(q.p)}</div>`:""}
    <div class="opts">${opts.map(t=>`<button type="button" class="opt ${isAr(t)?"ar":""} ${a===t?"sel":""}" data-act="ans" data-v="${esc(t)}">${esc(t)}</button>`).join("")}</div>
    <div class="row sb">
      <button class="btn ghost sm" type="button" data-act="prev" ${S.qi===0?"disabled":""}>السابق</button>
      <button class="btn" type="button" data-act="next" ${a==null?"disabled":""}>${last?"اعرف مستواك":"التالي"}</button>
    </div>
  </section>`;
}
function viewResult(){
  const sc=scOf(S),sel=S.plan||sc.rec,prev=S.tests.length>1?S.tests[S.tests.length-2]:null;
  const delta=prev?sc.c-prev.c:null;
  app.innerHTML=`${topbar()}
  <section class="card">
    <div class="row sb"><div><div class="muted small">نتيجتك في الاختبار</div><div class="big num">${sc.c}<span class="small muted"> / ${sc.n}</span></div></div>
    <div class="stack" style="align-items:flex-end"><span class="pill on">${esc(gname(gradeOf(S.grade)))}</span>${delta!=null?`<span class="pill ${delta>0?"on":delta<0?"bad":""}">عن الاختبار السابق: <span class="en">${delta>0?"+"+delta:delta}</span></span>`:""}</div></div>
    <div class="stack">${ORDER.map(k=>{const p=sc.d[k].c/sc.d[k].n;const cls=p===0?"low":p<1?"mid":"";return `<div class="dom"><span>${DOM[k]}</span><div class="bar"><i class="${cls}" style="width:${Math.max(p*100,6)}%"></i></div><span class="num muted">${sc.d[k].c}/${sc.d[k].n}</span></div>`}).join("")}</div>
  </section>
  <section class="stack">
    <h2>اختر خطتك</h2>
    <div class="plans">${["found","rem","enr"].map(k=>`<button class="plan" type="button" aria-pressed="${k===sel}" data-act="plan" data-v="${k}"><b>${PT[k].n}${k===sc.rec?'<span class="tag">مقترحة لك</span>':""}</b><span class="muted small">${PT[k].d}</span></button>`).join("")}</div>
    <button class="btn" type="button" data-act="begin">ابدأ الخطة</button>
  </section>`;
}
function viewPlan(){
  const sc=scOf(S),kind=S.plan||sc.rec;
  const ps=pstats(S),list=ps.list,n=ps.n,dn=ps.dn,nx0=list.find(m=>!S.done[m.id]),rs=S.ll&&!S.done[S.ll]&&list.find(m=>m.id===S.ll),next=rs||nx0;
  const weeks=[];for(let i=0;i<n;i+=S.pace)weeks.push(list.slice(i,i+S.pace));
  const seq=m=>list.indexOf(m)+1;
  const cnt=l=>l.filter(m=>S.done[m.id]).length;
  const dprog=ORDER.map(k=>{const l=list.filter(m=>m.d===k);return l.length?`<div class="dp"><span>${DOM[k]}</span><div class="bar"><i style="width:${cnt(l)/l.length*100}%"></i></div><span class="num muted">${cnt(l)}/${l.length}</span></div>`:""}).join("");
  app.innerHTML=`${topbar()}
  ${tabs("plan")}
  <section class="card">
    <div class="row sb"><h2>${S.name?esc(S.name)+"، ":""}خطتك</h2><span class="pill on">${PT[kind].n}</span></div>
    <p class="muted small">${esc(gname(gradeOf(S.grade)))} · ${n} درسًا في ${weeks.length} أسابيع</p>
    <div class="bar"><i style="width:${ps.pct}%"></i></div>
    <div class="row sb small"><span class="num">أنجزت ${dn} من ${n}</span><span class="muted num">${ps.pct}%</span></div>
    ${next?`<button class="btn" type="button" data-act="open" data-id="${next.id}">${rs?"أكمل من حيث توقفت":"الدرس التالي"}: ${esc(next.t)}</button>`:`<div class="done-banner">أنهيت كل دروس الخطة. أعد الاختبار لتعرف مستواك الجديد.</div>`}
    <div><div class="lbl small">عدد الدروس في الأسبوع</div>
    <div class="seg" role="group" aria-label="عدد الدروس في الأسبوع">${[3,5,7].map(v=>`<button type="button" aria-pressed="${S.pace===v}" data-act="pace" data-v="${v}">${v} دروس</button>`).join("")}</div></div>
    ${note()}
  </section>
  ${weeks.map((w,wi)=>`<section class="week"><div class="week-h"><h3>الأسبوع ${wi+1}</h3><span class="small muted num">${cnt(w)} من ${w.length}</span></div>
    <div class="mods">${w.map(m=>`<button type="button" class="mod ${S.done[m.id]?"done":""} ${next&&next.id===m.id?"next":""}" data-act="open" data-id="${m.id}"><span class="stamp num">${S.done[m.id]?"✓":seq(m)}</span><span class="mt"><b>${esc(m.t)}</b><small class="en">${esc(m.e)}</small></span><span class="pill">${DOM[m.d]}</span></button>`).join("")}</div></section>`).join("")}
  <details class="card"><summary>التقدم حسب المهارة</summary><div class="stack">${dprog}</div></details>
  <section class="row">
    <button class="btn ghost sm" type="button" data-act="start">اختبار جديد</button>
  </section>`;
}

function viewProgress(){
  app.innerHTML=`${topbar()}${tabs("progress")}${pbody(S)}
  <section class="card"><p class="muted small">للمقارنة على فترات، أعد الاختبار كل أسبوعين إلى أربعة أسابيع. تبقى كل النتائج السابقة محفوظة.</p>
  <button class="btn" type="button" data-act="start">اختبار جديد</button>${note()}</section>`;
}

/* ===== Lesson sheet ===== */
function sheet(){
  const el=$("#sheet");
  if(!OPEN){el.hidden=true;el.innerHTML="";document.documentElement.style.overflow="";return}
  const m=MODS.find(x=>x.id===OPEN);
  const prev=el.querySelector(".sheet");const top=prev?prev.scrollTop:0;
  const done=!!S.done[m.id];
  const yt=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
  el.hidden=false;document.documentElement.style.overflow="hidden";
  el.innerHTML=`<div class="sheet-bg" data-act="close"></div>
  <div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(m.t)}">
    <div class="row sb"><div class="row"><span class="pill on">${DOM[m.d]}</span><span class="pill">${LV[m.l]}</span></div><button class="btn ghost sm" type="button" data-act="close" id="xclose">إغلاق</button></div>
    <div><h2>${esc(m.t)}</h2><div class="en muted">${esc(m.e)}</div></div>
    <p>${esc(m.x)}</p>
    <div class="stack">${m.ex.map(e=>`<div class="xr"><button class="say ic" type="button" data-act="say" data-t="${esc(speakOf(e[0]))}" aria-label="استمع">${SPK}</button><div><div class="e">${esc(e[0])}</div><div class="a">${esc(e[1])}</div></div></div>`).join("")}</div>
    <div class="yt"><a class="btn ghost sm" href="${yt(m.y)}" target="_blank" rel="noopener">فيديو بالإنجليزية</a><a class="btn ghost sm" href="${yt(m.y+" شرح بالعربي")}" target="_blank" rel="noopener">شرح بالعربي</a></div>
    ${m.pr.map((p,i)=>pq(m,p,i)).join("")}
    <button class="btn ${done?"ghost":""}" type="button" data-act="toggle" data-id="${m.id}">${done?"إلغاء الإنجاز":"أنجزت هذا الدرس"}</button>
  </div>`;
  const sh=el.querySelector(".sheet");sh.scrollTop=top;
  if(!prev)$("#xclose").focus();
}
function pq(m,p,i){
  const [q,o,s,pas]=p,key=m.id+"_"+i,a=PR[key];
  const opts=shuf(o,key);
  return `<div class="pq"><div class="lbl">تمرين ${i+1}</div><div class="qtext">${esc(q)}</div>
    ${s?`<div><button class="say" type="button" data-act="say" data-t="${esc(s)}">${SPK}<span>استمع</span></button></div>`:""}
    ${pas?`<div class="passage">${esc(pas)}</div>`:""}
    <div class="opts">${opts.map(t=>{let c="";if(a!=null){if(t===o[0])c="right";else if(t===a)c="wrong"}return `<button type="button" class="opt ${isAr(t)?"ar":""} ${c}" data-act="pick" data-m="${m.id}" data-i="${i}" data-v="${esc(t)}" ${a!=null?"disabled":""}>${esc(t)}</button>`}).join("")}</div>
    ${a!=null?`<div class="fb ${a===o[0]?"ok":"no"}">${a===o[0]?"إجابة صحيحة":"الإجابة الصحيحة هي: "}${a===o[0]?"":`<span class="en">${esc(o[0])}</span>`}</div>`:""}
  </div>`;
}

/* ===== Events ===== */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-act]");if(!b)return;
  const a=b.dataset.act,v=b.dataset.v;
  switch(a){
    case "hello":say("Hello! I am learning English.");break;
    case "logout":flushNow();LOGIN=null;S=blank();OPEN=null;ERR="";sheet();render();break;
    case "stage":S.stage=v;S.grade=GRADES.find(g=>g.st===v).id;save(false);refresh();break;
    case "grade":S.grade=v;save(false);refresh();break;
    case "start":S.step="test";S.qi=0;S.ans={};REV=false;render();break;
    case "say":say(b.dataset.t);break;
    case "reveal":REV=!REV;refresh();break;
    case "ans":S.ans[S.qi]=v;refresh();break;
    case "prev":if(S.qi>0){S.qi--;REV=false;render()}break;
    case "next":
      REV=false;
      if(S.qi<T.length-1){S.qi++;render()}
      else{S.tests.push(calcTest(S.ans));if(S.tests.length>40)S.tests.shift();S.ans={};S.qi=0;S.plan=null;S.step="result";save(true);render()}
      break;
    case "plan":S.plan=v;save(false);refresh();break;
    case "begin":S.step="plan";save(true);render();break;
    case "tab":S.step=v;render();break;
    case "pace":S.pace=+v;save(false);refresh();break;
    case "period":PERIOD=+v;refresh();break;
    case "open":OPEN=b.dataset.id;S.ll=OPEN;save(true);sheet();break;
    case "close":OPEN=null;sheet();break;
    case "pick":{
      const m=b.dataset.m,i=+b.dataset.i,key=m+"_"+i;
      const mod=MODS.find(x=>x.id===m);
      if(PR[key]!=null)break;
      PR[key]=v;
      if(!SESS[m]){SESS[m]=1;S.acc[m]=[0,0]}
      S.acc[m][1]++;if(v===mod.pr[i][1][0])S.acc[m][0]++;S.ex[key]=[v,v===mod.pr[i][1][0]?1:0];
      save(true);sheet();break;
    }
    case "toggle":{
      const id=b.dataset.id;
      if(S.done[id])delete S.done[id];else S.done[id]=ymd(new Date());
      save(true);refresh();sheet();toast(S.done[id]?"تم ختم الدرس":"أُلغي الإنجاز");break;
    }
  }
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&OPEN){OPEN=null;sheet()}});
function flushNow(){if(rt){clearTimeout(rt);rt=null;flush()}}
view();
