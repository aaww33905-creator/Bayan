/* ===== Teacher dashboard ===== */
const TKEY="ef_teacher_pw";
let PW="",STU=[],TVIEW="home",TSEL=null,SORT="last",DELC=false,NEWN="",TERR="",TBUSY=false,LOADED=false;
const app=$("#app");
const getPW=()=>{try{return sessionStorage.getItem(TKEY)||""}catch(e){return ""}};
const setPW=v=>{try{v?sessionStorage.setItem(TKEY,v):sessionStorage.removeItem(TKEY)}catch(e){}};
const errMsg=e=>e==="locked"?"محاولات كثيرة خاطئة. انتظري 10 دقائق ثم حاولي.":e==="unauthorized"?"رقم المرور غير صحيح.":"حدث خطأ. حاولي مرة أخرى.";

async function load(){
  const r=await rpc("teacher_list",{p:PW});
  if(!r.ok){const er=new Error(r.error);er.auth=true;throw er}
  STU=r.students.map(x=>Object.assign({},x.data||{},{id:x.id,name:x.name}));
  LOADED=true;
}
function view(){
  if(!PW)return viewLogin();
  if(!LOADED)return void(app.innerHTML=`<div class="top"><span class="brand">تأسيس الإنجليزي</span></div><p class="muted">جارٍ التحميل…</p>`);
  TVIEW==="detail"?viewTDetail():viewTeacher();
}
function render(){view();window.scrollTo(0,0)}
function refresh(){view()}
function viewLogin(){
  app.innerHTML=`<div class="top"><span class="brand">تأسيس الإنجليزي</span><span class="pill on">لوحة المعلمة</span></div>
  <section class="login stack"><h2>دخول المعلمة</h2>
    <form class="card" id="tf" autocomplete="off">
      <label class="lbl" for="pw">رقم المرور</label>
      <input type="password" id="pw" autocomplete="current-password">
      ${TERR?`<div class="err" role="alert">${esc(TERR)}</div>`:""}
      <button class="btn" type="submit" ${TBUSY?"disabled":""}>${TBUSY?"لحظة…":"دخول"}</button>
    </form></section>`;
  $("#tf").addEventListener("submit",e=>{e.preventDefault();tlogin($("#pw").value)});
  $("#pw").focus();
}
async function tlogin(p){
  if(!p){TERR="اكتبي رقم المرور";refresh();return}
  TBUSY=true;TERR="";refresh();
  PW=p;
  try{await load();setPW(p);TBUSY=false;TVIEW="home";render()}
  catch(e){PW="";TBUSY=false;TERR=e.auth?errMsg(e.message):e.message==="config"?"الموقع غير مُعدّ بعد. راجعي ملف config.js.":"تعذر الاتصال بالإنترنت.";refresh()}
}
async function reload(quiet){
  try{await load();if(TVIEW==="detail"&&!STU.find(x=>x.id===TSEL))TVIEW="home";refresh()}
  catch(e){if(e.auth){PW="";setPW("");TERR=errMsg(e.message);refresh()}else if(!quiet)toast("تعذر تحديث البيانات")}
}
function rowsOf(){
  return STU.map(s=>{const st=normalize(Object.assign(blank(),s));return {id:s.id,st,ps:pstats(st),stt:status(st),inP:doneIn(st).length}});
}
function viewTeacher(){
  let rows=rowsOf();
  const started=rows.filter(r=>r.st.tests.length);
  const act7=started.filter(r=>r.stt.c==="on").length;
  const avg=started.length?Math.round(started.reduce((a,r)=>a+r.ps.pct,0)/started.length):0;
  const need=rows.filter(r=>r.stt.c!=="on").length;
  const sk={};ORDER.forEach(k=>sk[k]=[0,0]);
  started.forEach(r=>{const sc=scOf(r.st);ORDER.forEach(k=>{sk[k][0]+=sc.d[k].c;sk[k][1]+=sc.d[k].n})});
  const skl=started.length?ORDER.slice().sort((a,b)=>sk[a][0]/sk[a][1]-sk[b][0]/sk[b][1]):[];
  if(SORT==="last")rows.sort((a,b)=>(b.st.last||0)-(a.st.last||0));
  else if(SORT==="low")rows.sort((a,b)=>a.ps.pct-b.ps.pct);
  else rows.sort((a,b)=>String(a.st.name).localeCompare(String(b.st.name),"ar"));
  app.innerHTML=`<div class="top"><span class="brand">تأسيس الإنجليزي</span><span class="row"><span class="pill on">لوحة المعلمة</span><button class="btn ghost sm" type="button" data-act="tlogout">خروج</button></span></div>
  <section class="stack">
    <h2>متابعة الطلاب</h2>
    <div class="tiles">
      <div class="tile"><b class="num">${rows.length}</b><span class="small muted">طلاب مسجلون</span></div>
      <div class="tile"><b class="num">${act7}</b><span class="small muted">نشطون آخر 7 أيام</span></div>
      <div class="tile"><b class="num">${avg}%</b><span class="small muted">متوسط إنجاز الخطة</span></div>
      <div class="tile ${need?"warn":""}"><b class="num">${need}</b><span class="small muted">يحتاجون متابعة</span></div>
    </div>
  </section>
  ${skl.length?`<section class="card"><h3>مهارات الصف من الأضعف</h3><div class="stack">${skl.map(k=>{const p=sk[k][0]/sk[k][1];return `<div class="dom"><span>${DOM[k]}</span><div class="bar"><i class="${p<.5?"low":p<.75?"mid":""}" style="width:${Math.max(p*100,6)}%"></i></div><span class="num muted">${Math.round(p*100)}%</span></div>`}).join("")}</div><p class="small muted">من آخر اختبار لكل طالب.</p></section>`:""}
  <section class="stack">
    <div class="lbl small">الدروس المنجزة في فترة</div>${periodSeg()}
    <div class="chips">${[["last","الأحدث نشاطًا"],["low","الأقل إنجازًا"],["name","الاسم"]].map(x=>`<button class="chip" type="button" aria-pressed="${SORT===x[0]}" data-act="sort" data-v="${x[0]}">${x[1]}</button>`).join("")}</div>
  </section>
  ${rows.length?`<div class="mods roster">${rows.map(r=>`<button type="button" class="mod stu" data-act="tsel" data-id="${esc(r.id)}"><span class="ring num" style="--p:${r.ps.pct}"><span>${r.ps.pct}%</span></span><span class="mt"><b>${esc(r.st.name||"بدون اسم")}</b><small>${esc(gname(gradeOf(r.st.grade)))} · ${lastL(r.st)} · ${r.inP} درسًا في الفترة · ${r.stt.days==null?"لم يبدأ الاختبار":ago(r.stt.days)}</small></span><span class="pill ${r.stt.c}">${r.stt.k}</span></button>`).join("")}</div>`:
  `<section class="card"><h3>لا يوجد طلاب بعد</h3><p class="muted">أضيفي أسماء الطلاب من الأسفل ليتمكنوا من الدخول.</p></section>`}
  <section class="card"><h3>إضافة طلاب</h3>
    <p class="muted small">اكتب اسم كل طالب في سطر. ويمكن أيضًا أن يكتب الطالب اسمه بنفسه فيظهر هنا تلقائيًا.</p>
    <textarea id="nwn" rows="4" dir="rtl" style="direction:rtl;text-align:right;word-break:normal" placeholder="سارة&#10;عمر" aria-label="أسماء الطلاب">${esc(NEWN)}</textarea>
    <button class="btn" type="button" data-act="radd">إضافة</button></section>
  <details class="card"><summary>تغيير رقم المرور</summary><div class="stack">
    <label class="lbl small" for="npw">رقم المرور الجديد (6 خانات أو أكثر)</label>
    <input type="password" id="npw" autocomplete="new-password">
    <button class="btn sm" type="button" data-act="setpw">حفظ رقم المرور</button></div></details>
  <button class="btn ghost" type="button" data-act="trefresh">تحديث البيانات</button>`;
}
function ansHtml(st){
  const tests=st.tests.filter(t=>Array.isArray(t.a)).slice(-5).reverse();
  const tb=tests.map(t=>`<details class="card"><summary>إجابات اختبار ${fd(t.at,{day:"numeric",month:"long"})} · ${t.c}/${t.n}</summary><div class="stack">${T.map((q,i)=>{const a=String(t.a[i]||"");const ok=a===q.o[0];return `<div class="arow"><span dir="auto">${i+1}. ${esc(q.q)}</span><span class="small">${a?`<span dir="auto">${esc(a)}</span>`:"بدون إجابة"} ${mark(ok)}${ok?"":` <span class="muted">الصحيح: <span dir="auto">${esc(q.o[0])}</span></span>`}</span></div>`}).join("")}</div></details>`).join("");
  const ex=Object.entries(st.ex||{}).filter(x=>Array.isArray(x[1])).map(([k,v])=>{const sp=k.split("_");const mod=MODS.find(x=>x.id===sp[0]);const p=mod&&mod.pr[+sp[1]];return p?{mod,i:+sp[1],p,v}:null}).filter(Boolean);
  const eb=ex.length?`<details class="card"><summary>إجابات التمارين (${ex.length})</summary><div class="stack">${ex.map(x=>`<div class="arow"><span class="small muted">${esc(x.mod.t)} · تمرين ${x.i+1}</span><span dir="auto">${esc(x.p[0])}</span><span class="small"><span dir="auto">${esc(String(x.v[0]))}</span> ${mark(x.v[1]===1)}${x.v[1]===1?"":` <span class="muted">الصحيح: <span dir="auto">${esc(x.p[1][0])}</span></span>`}</span></div>`).join("")}</div></details>`:"";
  return tb+eb;
}
function viewTDetail(){
  const s=STU.find(x=>x.id===TSEL);
  if(!s){TVIEW="home";viewTeacher();return}
  const st=normalize(Object.assign(blank(),s)),stt=status(st),sc=scOf(st);
  const kind=sc?(st.plan||sc.rec):null;
  const dl=Object.entries(st.done).sort((a,b)=>String(b[1]).localeCompare(String(a[1])));
  app.innerHTML=`<div class="top"><button class="btn ghost sm" type="button" data-act="tback">كل الطلاب</button><span class="pill ${stt.c}">${stt.k}</span></div>
  <section class="card">
    <h2>${esc(st.name||"بدون اسم")}</h2>
    <p class="small"><b>${esc(lastL(st))}</b></p>
    <p class="muted small">${esc(gname(gradeOf(st.grade)))}${kind?" · "+PT[kind].n:""}${stt.days==null?"":" · آخر نشاط "+ago(stt.days)}${st.joined?" · انضم "+fd(st.joined,{day:"numeric",month:"long"}):""}</p>
    <div class="stack"><label class="lbl small" for="ednm">تعديل الاسم</label><input type="text" id="ednm" value="${esc(st.name)}" autocomplete="off" maxlength="60"><button class="btn sm" type="button" data-act="rename">حفظ الاسم</button></div>
  </section>
  ${pbody(st)}
  ${ansHtml(st)}
  <details class="card"><summary>الدروس المنجزة (${dl.length})</summary><div class="stack">${dl.length?dl.map(([id,v])=>{const m=MODS.find(x=>x.id===id);return m?`<div class="hrow"><span>${esc(m.t)}</span><span class="small muted en">${typeof v==="string"?esc(v):""}</span><span class="pill">${DOM[m.d]}</span></div>`:""}).join(""):`<p class="muted">لم ينجز دروسًا بعد.</p>`}</div></details>
  <section class="row">${DELC?`<button class="btn warn sm" type="button" data-act="del">تأكيد حذف الطالب وكل بياناته</button><button class="btn ghost sm" type="button" data-act="nodel">تراجع</button>`:`<button class="btn ghost sm" type="button" data-act="askdel">حذف سجل الطالب</button>`}</section>`;
}

/* ===== Events ===== */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-act]");if(!b)return;
  const a=b.dataset.act,v=b.dataset.v;
  switch(a){
    case "period":PERIOD=+v;refresh();break;
    case "sort":SORT=v;refresh();break;
    case "tsel":TSEL=b.dataset.id;TVIEW="detail";DELC=false;render();break;
    case "tback":TVIEW="home";DELC=false;render();break;
    case "askdel":DELC=true;refresh();break;
    case "nodel":DELC=false;refresh();break;
    case "trefresh":reload(false).then(()=>toast("تم التحديث"));break;
    case "tlogout":PW="";setPW("");LOADED=false;STU=[];TERR="";render();break;
    case "del":
      rpc("teacher_delete",{p:PW,sid:TSEL}).then(r=>{if(!r.ok)throw 0;TVIEW="home";DELC=false;toast("تم الحذف");return reload(true)}).catch(()=>toast("تعذر الحذف"));
      break;
    case "radd":{
      const names=(($("#nwn")||{}).value||"").split("\n").map(x=>x.trim()).filter(Boolean);
      if(!names.length){toast("اكتبي اسمًا واحدًا على الأقل");break}
      rpc("teacher_add",{p:PW,names}).then(r=>{
        if(!r.ok)throw 0;NEWN="";toast(r.added?"تمت إضافة "+r.added+(r.added<names.length?" (والباقي مكرر)":""):"الأسماء موجودة مسبقًا");return reload(true);
      }).catch(()=>toast("تعذرت الإضافة"));
      break;}
    case "rename":{
      const nn=(($("#ednm")||{}).value||"").trim();
      if(!nn){toast("اكتبي الاسم");break}
      rpc("teacher_rename",{p:PW,sid:TSEL,new_name:nn}).then(r=>{
        if(!r.ok)throw new Error(r.error);toast("تم حفظ الاسم");return reload(true);
      }).catch(er=>toast(er.message==="duplicate"?"هذا الاسم مستخدم لطالب آخر":"تعذر حفظ الاسم"));
      break;}
    case "setpw":{
      const np=($("#npw")||{}).value||"";
      if(np.length<6){toast("رقم المرور 6 خانات على الأقل");break}
      rpc("teacher_set_passcode",{p:PW,new_pass:np}).then(r=>{
        if(!r.ok)throw 0;PW=np;setPW(np);$("#npw").value="";toast("تم تغيير رقم المرور");
      }).catch(()=>toast("تعذر تغيير رقم المرور"));
      break;}
  }
});
document.addEventListener("input",e=>{if(e.target&&e.target.id==="nwn")NEWN=e.target.value});
setInterval(()=>{
  const ae=document.activeElement;
  if(PW&&LOADED&&!(ae&&/^(INPUT|TEXTAREA)$/.test(ae.tagName)))reload(true);
},30000);
(async()=>{const p=getPW();if(p){PW=p;view();try{await load();render()}catch(e){PW="";setPW("");TERR=e.auth?errMsg(e.message):"";render()}}else render()})();
