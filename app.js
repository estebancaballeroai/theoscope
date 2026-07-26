const KEY = "theoscope-v13-es-state";
const ICONS = {
  home:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 10.8 12 3.6l8.5 7.2v9.1a1.6 1.6 0 0 1-1.6 1.6h-4.7v-6.4H9.8v6.4H5.1a1.6 1.6 0 0 1-1.6-1.6z"/><path d="M8.2 21.5h7.6"/></svg>`,
  paths:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20.5c0-3.7 2.1-5.2 4.8-6.8 2.9-1.7 5.2-3.1 5.2-7.2"/><path d="m12.8 8.8 2.3-2.4 2.4 2.3"/><circle cx="5" cy="20" r="2"/><circle cx="16" cy="5" r="2"/></svg>`,
  chart:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V9.5h4V20zm6 0V4h4v16zm6 0v-7h4v7z"/><path d="M2.5 20.5h19"/></svg>`,
  profile:`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="3.5"/><path d="M4.8 20c.6-4 3.2-6.3 7.2-6.3s6.6 2.3 7.2 6.3"/></svg>`,
  doctrine:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 5.2A2.7 2.7 0 0 1 7.2 2.5H11v17H7.2a2.7 2.7 0 0 0-2.7 2.7z"/><path d="M19.5 5.2a2.7 2.7 0 0 0-2.7-2.7H13v17h3.8a2.7 2.7 0 0 1 2.7 2.7z"/><path d="M7 7h2m6 0h2"/></svg>`,
  narrative:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20c1.1-5.7 3.9-9.8 8.5-12.6"/><path d="M10.8 5.2c3.8-2.2 6.5-.9 7.7-.2-.3 3.2-2 5.7-5.7 7-2.3.8-4.1.3-5.2-.3"/><path d="M4 20h6"/></svg>`,
  church:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21h16M6 21V10.5L12 6l6 4.5V21"/><path d="M10 21v-5h4v5M12 2v4M10.3 3.6h3.4M8.5 11.5h2m3 0h2"/></svg>`,
  ethics:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M6 6h12M4 20h16"/><path d="m6 6-3 6h6zm12 0-3 6h6z"/></svg>`,
  progress:`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`,
  shield:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8 19 5v6.2c0 4.5-2.6 8.1-7 10-4.4-1.9-7-5.5-7-10V5z"/><path d="m8.7 12 2.1 2.1 4.7-5"/></svg>`,
  chevron:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>`,
  star:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/><circle cx="12" cy="10" r="1.1"/></svg>`,
  compass:`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z"/><path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2"/></svg>`
};
function iconSvg(name){return ICONS[name]||ICONS.star}
function modeIconName(id){return {doctrine:"doctrine",narrative:"narrative",church:"church",ethics:"ethics"}[id]||"star"}
function hydrateStaticIcons(){document.querySelectorAll("[data-icon]").forEach(el=>{el.innerHTML=iconSvg(el.dataset.icon)})}


const MODE_ORDER = ["doctrine", "narrative", "church", "ethics"];

const AXES = {
  ...A,
  ethics:{n:"Discernimiento ético",l:"Normas estables y deberes",r:"Contexto, conciencia y consecuencias"},
  pastoral:{n:"Enfoque pastoral",l:"Claridad, límites y responsabilidad",r:"Acompañamiento, proceso y restauración"}
};

const EXTENSIONS = {
  "Baptiste":{ethics:-.25,pastoral:.05},
  "Réformée":{ethics:-.35,pastoral:.05},
  "Wesleyenne":{ethics:.15,pastoral:.55},
  "Pentecôtiste / charismatique":{ethics:.05,pastoral:.35},
  "Anabaptiste":{ethics:.55,pastoral:.65},
  "Anglicane":{ethics:.25,pastoral:.45},
  "Luthérienne":{ethics:-.15,pastoral:.35},
  "Évangélique non confessionnelle":{ethics:.05,pastoral:.2}
};
const TRADITIONS = {};
Object.entries(T).forEach(([name,data])=>{
  TRADITIONS[name]={adjective:data.a,values:{...data.v,...EXTENSIONS[name]}};
});
TRADITIONS["Catholique"]={adjective:"católica",values:{authority:.92,governance:.94,sacraments:1,spirit:.12,salvation:.2,mission:.45,worship:.92,ministry:-.72,ethics:-.28,pastoral:.4}};
TRADITIONS["Orthodoxe"]={adjective:"ortodoxa",values:{authority:.86,governance:.72,sacraments:1,spirit:.3,salvation:.12,mission:.34,worship:1,ministry:-.82,ethics:-.22,pastoral:.48}};

const CERTAINTIES = {
  firm:{label:"Convicción firme",weight:1,description:"Esta respuesta estructura realmente su postura."},
  current:{label:"Postura actual",weight:.78,description:"Es su mejor respuesta hoy, pero puede evolucionar."},
  open:{label:"Cuestión abierta",weight:.46,description:"Se inclina por esta respuesta sin una convicción plenamente estabilizada."}
};

const RADAR_DIMENSIONS = [
  {key:"scripture",label:"Autoridad de la Escritura",short:"Escritura",source:"authority",value:v=>50-v.authority*50,explain:"Utiliza la Escritura como marco principal de evaluación y decisión."},
  {key:"tradition",label:"Tradición y herencia",short:"Tradición",source:"authority",value:v=>50+v.authority*50,explain:"Concede importancia a la continuidad histórica y a la memoria de la Iglesia."},
  {key:"community",label:"Discernimiento comunitario",short:"Comunidad",source:"governance",value:v=>50-v.governance*42,explain:"Desea que las decisiones sean reconocidas, discutidas y asumidas colectivamente."},
  {key:"sacramental",label:"Sensibilidad sacramental",short:"Sacramentos",source:"sacraments",value:v=>50+v.sacraments*50,explain:"Atribuye al bautismo y a la Cena una importancia eclesial y espiritual significativa."},
  {key:"spirit",label:"Apertura al Espíritu Santo",short:"Espíritu Santo",source:"spirit",value:v=>50+v.spirit*50,explain:"Está abierto a una acción actual y perceptible de los dones espirituales."},
  {key:"mission",label:"Impulso misionero",short:"Misión",source:"mission",value:v=>50+Math.abs(v.mission)*42,explain:"La misión constituye una prioridad estructurante, tanto si se expresa mediante el anuncio como mediante el servicio."},
  {key:"justice",label:"Justicia y compromiso social",short:"Justicia",source:"mission",value:v=>50+v.mission*50,explain:"Relaciona la misión de la Iglesia con la hospitalidad, la justicia y la presencia social."},
  {key:"conscience",label:"Libertad de conciencia",short:"Conciencia",source:"ethics",value:v=>50+v.ethics*38-v.governance*12,explain:"Concede un lugar importante al contexto, la conciencia y la responsabilidad personal."}
];

const TRADITION_DISPLAY = {
  "Baptiste":"Bautista",
  "Réformée":"Reformada",
  "Wesleyenne":"Wesleyana",
  "Pentecôtiste / charismatique":"Pentecostal / carismática",
  "Anabaptiste":"Anabautista",
  "Anglicane":"Anglicana",
  "Luthérienne":"Luterana",
  "Évangélique non confessionnelle":"Evangélica no denominacional",
  "Catholique":"Católica",
  "Orthodoxe":"Ortodoxa"
};

const TRADITION_SUMMARIES = {
  "Bautista":"Profesión personal de fe, autonomía local y responsabilidad de la comunidad.",
  "Reformada":"Gracia soberana, coherencia doctrinal e importancia de la predicación.",
  "Wesleyana":"Gracia ofrecida, responsabilidad humana y transformación de la vida.",
  "Pentecostal / carismática":"Apertura a los dones espirituales y expectativa de una acción actual del Espíritu.",
  "Anabautista":"Discipulado concreto, comunidad fraterna y compromiso ético.",
  "Anglicana":"Equilibrio entre Escritura, tradición, liturgia y vida eclesial.",
  "Luterana":"Centralidad de la gracia, predicación y fuerte comprensión sacramental.",
  "Evangélica no denominacional":"Autoridad bíblica, flexibilidad eclesial y cultura misionera.",
  "Católica":"Continuidad institucional, tradición viva y visión sacramental de la Iglesia.",
  "Ortodoxa":"Fe recibida, liturgia, misterio y continuidad de la Iglesia histórica."
};

function blankState(){
  return {
    activeMode:null,
    integral:false,
    modules:Object.fromEntries(MODE_ORDER.map(id=>[id,{index:0,answers:{},certainties:{},done:false}])),
    updatedAt:null
  };
}
let state=blankState();
let selected=[];
let selectedCertainty="current";
let currentResultTab="overview";

const $=id=>document.getElementById(id);
const screens=["home","moduleIntro","question","results","profile"];

function showScreen(id){
  screens.forEach(name=>$(name).classList.toggle("hidden",name!==id));
  updateDock(id);
  window.scrollTo({top:0,behavior:"smooth"});
}
function updateDock(screenId){
  const active=screenId==="results"?"results":screenId==="profile"?"profile":["moduleIntro","question"].includes(screenId)?"paths":"home";
  document.querySelectorAll(".dockItem").forEach(btn=>btn.classList.toggle("active",btn.dataset.dock===active));
}
function showToast(message){
  const toast=$("appToast");
  toast.textContent=message;
  toast.classList.remove("hidden");
  clearTimeout(showToast.timer);
  showToast.timer=setTimeout(()=>toast.classList.add("hidden"),2200);
}
function save(){
  state.updatedAt=new Date().toISOString();
  localStorage.setItem(KEY,JSON.stringify(state));
  renderHomeStatus();
}
function load(){
  try{
    const raw=JSON.parse(localStorage.getItem(KEY));
    if(!raw||!raw.modules)return;
    const fresh=blankState();
    MODE_ORDER.forEach(id=>{
      const old=raw.modules[id]||{};
      fresh.modules[id]={...fresh.modules[id],...old,answers:old.answers||{},certainties:old.certainties||{}};
    });
    fresh.activeMode=raw.activeMode||null;
    fresh.integral=!!raw.integral;
    fresh.updatedAt=raw.updatedAt||null;
    state=fresh;
  }catch(e){state=blankState()}
}
function getMode(id=state.activeMode){return MODE_DEFINITIONS[id]}
function getModule(id=state.activeMode){return state.modules[id]}
function itemOptions(item){return item.options||item.o||[]}
function optionText(option){return option.text||option.x||""}
function optionScores(option){return option.scores||option.s||{}}
function itemBody(item){return item.body||item.intro||[]}
function itemVoices(item){return item.voices||item.talk||[]}
function itemMeta(item,mode){
  if(mode.id==="church")return [item.date,item.place].filter(Boolean).join(" · ");
  return item.meta||mode.tag;
}
function optionOutcome(option){return option.out||"Su posición queda registrada. Se interpretará junto con el conjunto de sus otras decisiones."}
function optionTension(option){return option.tension||option.ten||"Esta postura protege un valor importante, dejando al mismo tiempo otra cuestión abierta."}
function optionReactions(option){return option.react||[]}
function answerIndexes(answer){return answer===undefined?[]:(Array.isArray(answer)?answer:[answer])}
function answerLabel(item,answer){return answerIndexes(answer).map(i=>optionText(itemOptions(item)[i])).join(" + ")}
function answeredCount(modeId){return Object.keys(state.modules[modeId].answers).length}
function totalAnswered(){return MODE_ORDER.reduce((n,id)=>n+answeredCount(id),0)}
function totalItems(){return MODE_ORDER.reduce((n,id)=>n+MODE_DEFINITIONS[id].data.length,0)}

function renderHomeStatus(){
  const answered=totalAnswered();
  const done=MODE_ORDER.filter(id=>state.modules[id].done).length;
  $("profileBtn").hidden=answered===0;
  $("globalStatus").innerHTML=answered===0
    ? `<strong>Ningún análisis iniciado</strong><p>Elija libremente un recorrido o comience el análisis integral.</p>`
    : `<strong>${done} recorrido${done!==1?"s":""} completado${done!==1?"s":""} de 4</strong><p>${answered} decisión${answered!==1?"es":""} registrada${answered!==1?"s":""}. Su retrato ya puede consultarse y seguirá evolucionando.</p>`;
  renderModeCards();
}
function modeStatus(id){
  const m=state.modules[id], count=answeredCount(id), total=MODE_DEFINITIONS[id].data.length;
  if(m.done)return {label:"Completado",className:"done",detail:`${total} respuestas analizadas`};
  if(count)return {label:"En curso",className:"active",detail:`${count} respuesta${count!==1?"s":""} registrada${count!==1?"s":""}`};
  return {label:"No iniciado",className:"idle",detail:"Recorrido independiente"};
}
function renderModeCards(){
  $("modeGrid").innerHTML=MODE_ORDER.map(id=>{
    const mode=MODE_DEFINITIONS[id], status=modeStatus(id);
    return `<article class="modeCard ${mode.tone}">
      <div class="modeNumber">${mode.number}</div>
      <div class="modeCardHeader">
        <div class="modeIcon">${iconSvg(modeIconName(id))}</div>
        <div class="modeHeading"><span class="modeTag">${mode.tag}</span><h3>${mode.title}</h3></div>
      </div>
      <p>${mode.description}</p>
      <div class="modeFooter">
        <div><span class="status ${status.className}">${status.label}</span><small>${status.detail}</small></div>
        <button class="cardButton" data-open-mode="${id}"><span>${status.className==="idle"?"Descubrir":"Abrir"}</span>${iconSvg("chevron")}</button>
      </div>
    </article>`;
  }).join("");
  document.querySelectorAll("[data-open-mode]").forEach(btn=>btn.onclick=()=>openModeIntro(btn.dataset.openMode));
}

function openModeIntro(id){
  state.activeMode=id;
  save();
  const mode=getMode(id), module=getModule(id), count=answeredCount(id);
  $("introTag").textContent=mode.tag;
  $("introTitle").textContent=mode.title;
  $("introLead").textContent=mode.lead;
  $("introDetails").innerHTML=mode.details.map(x=>`<div>${x}</div>`).join("");
  $("introNotice").textContent=mode.notice;
  $("startModeBtn").textContent=module.done?"Reiniciar este recorrido":count?"Retomar el recorrido":"Comenzar el recorrido";
  $("modeResultBtn").hidden=count===0;
  $("introAside").className=`moduleCover ${mode.tone}`;
  $("introAside").innerHTML=`<div class="largeIcon">${iconSvg(modeIconName(mode.id))}</div><p class="overline">${mode.short}</p><h2>${mode.title}</h2><p>${mode.description}</p><div class="coverFact"><strong>${mode.data.length}</strong><span>${mode.id==="church"?"expedientes":"situaciones"}</span></div>`;
  showScreen("moduleIntro");
}
function startCurrentMode(){
  const mode=getMode(), module=getModule();
  if(module.done){
    const ok=window.confirm("Reiniciar este recorrido borrará únicamente sus respuestas. Los demás recorridos se conservarán. ¿Continuar?");
    if(!ok)return;
    state.modules[mode.id]={index:0,answers:{},certainties:{},done:false};
  }
  if(module.index>=mode.data.length)state.modules[mode.id].index=0;
  save();
  renderQuestion();
}
function startIntegral(){
  state.integral=true;
  const next=MODE_ORDER.find(id=>!state.modules[id].done);
  if(!next){renderResults();return}
  openModeIntro(next);
}
function nextIntegralMode(){
  if(!state.integral)return false;
  const currentIndex=MODE_ORDER.indexOf(state.activeMode);
  const next=MODE_ORDER.slice(currentIndex+1).find(id=>!state.modules[id].done)||MODE_ORDER.find(id=>!state.modules[id].done);
  if(next){openModeIntro(next);return true}
  state.integral=false;save();return false;
}

function renderQuestion(){
  const mode=getMode(), module=getModule(), item=mode.data[module.index];
  if(!item){finishMode();return}
  const existing=module.answers[item.id];
  selected=answerIndexes(existing);
  selectedCertainty=module.certainties[item.id]||"current";
  $("caseMode").textContent=mode.short;
  $("caseMeta").textContent=itemMeta(item,mode);
  $("caseTitle").textContent=item.title;
  $("caseBody").innerHTML=itemBody(item).map(p=>`<p>${p}</p>`).join("");
  const voices=itemVoices(item);
  $("caseVoices").innerHTML=voices.length?voices.map(v=>`<blockquote><strong>${v[0]}</strong><p>« ${v[1]} »</p></blockquote>`).join(""):"";
  $("casePrompt").textContent=item.prompt;
  $("caseHelp").textContent=item.multi?`Seleccione exactamente ${item.multi} prioridades.`:"Elija la respuesta más cercana a su postura real, no la que parezca más esperada.";
  $("choices").innerHTML=itemOptions(item).map((opt,i)=>`<button class="choice ${selected.includes(i)?"selected":""}" data-choice="${i}"><span>${String.fromCharCode(65+i)}</span>${optionText(opt)}</button>`).join("");
  document.querySelectorAll("[data-choice]").forEach(btn=>btn.onclick=()=>toggleChoice(+btn.dataset.choice,item));
  $("certaintyWrap").classList.toggle("hidden",!item.certainty);
  if(item.certainty){
    $("certaintyChoices").innerHTML=Object.entries(CERTAINTIES).map(([key,c])=>`<button class="certaintyOption ${selectedCertainty===key?"selected":""}" data-certainty="${key}"><strong>${c.label}</strong><span>${c.description}</span></button>`).join("");
    document.querySelectorAll("[data-certainty]").forEach(btn=>btn.onclick=()=>{
      selectedCertainty=btn.dataset.certainty;
      document.querySelectorAll("[data-certainty]").forEach(x=>x.classList.toggle("selected",x.dataset.certainty===selectedCertainty));
      validateQuestion(item);
    });
  }
  $("previousBtn").style.visibility=module.index===0?"hidden":"visible";
  $("sideModeTitle").textContent=mode.title;
  $("sideModeText").textContent=sideDescription(mode.id);
  $("sideContext").innerHTML=renderSideContext(item,mode);
  $("commitBtn").textContent=existing!==undefined?"Actualizar esta respuesta":"Validar esta respuesta";
  validateQuestion(item);
  showScreen("question");
}
function sideDescription(id){
  return {
    doctrine:"Sus convicciones se registran por separado de sus decisiones concretas para permitir una comparación real.",
    narrative:"El relato observa sobre todo su postura pastoral, su comprensión de la experiencia y el lugar que concede a la comunidad.",
    church:"Participa en las decisiones de la Iglesia de la Esperanza durante un año de transición.",
    ethics:"Cada opción da prioridad a determinados bienes y acepta ciertos riesgos. Ninguna elección elimina completamente el conflicto."
  }[id];
}
function renderSideContext(item,mode){
  if(mode.id==="church"&&item.people){
    return `<p class="overline">Personas presentes</p>${item.people.map(id=>{
      const p=P[id]; return p?`<div class="miniPerson"><span style="background:${p[3]}">${p[1]}</span><div><strong>${p[0]}</strong><small>${p[2]}</small></div></div>`:"";
    }).join("")}`;
  }
  const previous=Object.keys(getModule().answers).length;
  return `<div class="contextStatement"><strong>${previous}</strong><span>respuesta${previous!==1?"s":""} ya registrada${previous!==1?"s":""} en este recorrido</span></div>`;
}
function toggleChoice(index,item){
  const max=item.multi||1;
  if(max>1){
    if(selected.includes(index))selected=selected.filter(x=>x!==index);
    else if(selected.length<max)selected=[...selected,index];
    else selected=[...selected.slice(1),index];
  }else selected=[index];
  document.querySelectorAll("[data-choice]").forEach(btn=>btn.classList.toggle("selected",selected.includes(+btn.dataset.choice)));
  validateQuestion(item);
}
function validateQuestion(item){
  const needed=item.multi||1;
  $("commitBtn").disabled=selected.length!==needed||(item.certainty&&!selectedCertainty);
}
function commitAnswer(){
  const mode=getMode(), module=getModule(), item=mode.data[module.index];
  module.answers[item.id]=item.multi?[...selected].sort((a,b)=>a-b):selected[0];
  if(item.certainty)module.certainties[item.id]=selectedCertainty;
  save();
  advanceAfterAnswer();
}
function advanceAfterAnswer(){
  const mode=getMode(), module=getModule();
  if(module.index>=mode.data.length-1){finishMode();return}
  module.index++;
  save();
  renderQuestion();
}
function previousQuestion(){
  const module=getModule();
  if(module.index===0)return;
  module.index--;
  save();
  renderQuestion();
}
function finishMode(){
  const module=getModule();
  module.done=true;
  save();
  if(nextIntegralMode())return;
  renderResults();
}

function collectProfile(){
  const overall=emptyAccumulator();
  const byMode=Object.fromEntries(MODE_ORDER.map(id=>[id,emptyAccumulator()]));
  const evidence=[];
  MODE_ORDER.forEach(modeId=>{
    const mode=MODE_DEFINITIONS[modeId], module=state.modules[modeId];
    mode.data.forEach(item=>{
      const answer=module.answers[item.id];
      if(answer===undefined)return;
      const certainty=item.certainty?CERTAINTIES[module.certainties[item.id]||"current"].weight:1;
      answerIndexes(answer).forEach(index=>{
        const option=itemOptions(item)[index], scores=optionScores(option);
        let strength=0;
        Object.entries(scores).forEach(([axis,value])=>{
          if(!AXES[axis])return;
          const weighted=value*certainty;
          addValue(overall,axis,weighted,certainty);
          addValue(byMode[modeId],axis,weighted,certainty);
          strength+=Math.abs(weighted);
        });
        evidence.push({modeId,item,answer:optionText(option),strength});
      });
    });
  });
  const profile=finalizeAccumulator(overall);
  const modeProfiles=Object.fromEntries(MODE_ORDER.map(id=>[id,finalizeAccumulator(byMode[id])]));
  const scores=Object.entries(TRADITIONS).map(([name,t])=>{
    const axes=Object.keys(AXES).filter(k=>profile.counts[k]>0);
    if(!axes.length)return{name:TRADITION_DISPLAY[name]||name,adjective:t.adjective,score:0};
    const distance=axes.reduce((sum,k)=>sum+Math.abs(profile.values[k]-(t.values[k]??0)),0)/axes.length;
    const score=Math.round(Math.max(10,Math.min(95,96-distance*42)));
    return{name:TRADITION_DISPLAY[name]||name,adjective:t.adjective,score};
  }).sort((a,b)=>b.score-a.score);
  return {profile,modeProfiles,scores,evidence:evidence.sort((a,b)=>b.strength-a.strength)};
}
function emptyAccumulator(){
  return {sums:Object.fromEntries(Object.keys(AXES).map(k=>[k,0])),weights:Object.fromEntries(Object.keys(AXES).map(k=>[k,0])),counts:Object.fromEntries(Object.keys(AXES).map(k=>[k,0]))};
}
function addValue(acc,axis,value,weight){acc.sums[axis]+=value;acc.weights[axis]+=weight;acc.counts[axis]++}
function finalizeAccumulator(acc){
  const values={};
  Object.keys(AXES).forEach(k=>values[k]=acc.weights[k]?clamp(acc.sums[k]/acc.weights[k],-1,1):0);
  return {values,counts:{...acc.counts}};
}
function clamp(n,min,max){return Math.max(min,Math.min(max,n))}

function renderResults(){
  if(totalAnswered()===0){showScreen("home");return}
  const result=collectProfile(), top=result.scores.slice(0,3), profile=result.profile;
  $("profileTitle").textContent=`Perfil dominante: ${top[0].name}`;
  $("profileSummary").textContent=`Afinidades secundarias: ${top[1].name} (${top[1].score} %) y ${top[2].name} (${top[2].score} %). El retrato completo cruza convicciones, decisiones y discernimiento.`;
  const reliability=calculateReliability(profile);
  $("reliabilityValue").textContent=reliability.label;
  $("reliabilityText").textContent=reliability.text;
  renderOverview(result);
  renderTraditions(result.scores);
  renderAxes(profile);
  renderCoherence(result.modeProfiles);
  renderEvidence(result.evidence);
  switchTab(currentResultTab);
  showScreen("results");
}
function calculateReliability(profile){
  const answered=totalAnswered(), completed=MODE_ORDER.filter(id=>state.modules[id].done).length;
  const pct=Math.round((answered/totalItems())*72+(completed/MODE_ORDER.length)*28);
  const covered=Object.values(profile.counts).filter(n=>n>=2).length;
  if(pct>=85&&covered>=9)return{label:"Profundo",text:"Los cuatro caminos están ampliamente explorados y la comparación entre teoría y práctica es sólida dentro de este prototipo."};
  if(pct>=58&&covered>=7)return{label:"Sólido",text:"Convergen varias perspectivas. Algunas dimensiones todavía pueden precisarse mediante los recorridos restantes."};
  if(pct>=28)return{label:"Parcial",text:"El retrato ya es legible, pero todavía depende mucho del recorrido o de los recorridos realizados."};
  return{label:"Inicial",text:"Esta primera lectura debe considerarse una hipótesis que todavía necesita enriquecerse."};
}
function buildProfileSummary(v,top){
  const parts=[`Sus respuestas muestran actualmente la mayor proximidad con la familia ${top[0].name.toLowerCase()}, acompañada de afinidades ${top[1].adjective} y ${top[2].adjective}. Este retrato no se reduce a una única pertenencia.`];
  parts.push(v.authority<-.38?"Concede a la Escritura una función normativa muy directa.":v.authority>.38?"Concede un peso importante a la continuidad histórica y a la autoridad interpretativa de la Iglesia.":"Busca articular exégesis bíblica, discernimiento comunitario y herencia cristiana.");
  parts.push(v.spirit>.38?"Su perfil está abierto a una acción actual y perceptible de los dones espirituales.":v.spirit<-.38?"Adopta una prudencia marcada ante las manifestaciones carismáticas públicas.":"Su apertura a los dones espirituales permanece prudente y encuadrada.");
  parts.push(v.mission>.35?"Su comprensión de la misión integra fuertemente la justicia, la hospitalidad y la presencia social.":v.mission<-.35?"Da una prioridad clara al anuncio explícito del Evangelio y a la formación de discípulos.":"Busca un equilibrio entre proclamación y servicio.");
  return parts.join(" ");
}
function radarMetrics(profile){
  return RADAR_DIMENSIONS.map(d=>({
    ...d,
    score:Math.round(clamp(d.value(profile.values),0,100)),
    count:profile.counts[d.source]||0
  }));
}
function radarSvg(metrics,compact=false){
  const width=compact?300:520, height=compact?286:455;
  const cx=width/2, cy=compact?132:205, radius=compact?88:145;
  const point=(i,scale)=>{
    const angle=-Math.PI/2+i*(Math.PI*2/metrics.length);
    return [cx+Math.cos(angle)*radius*scale,cy+Math.sin(angle)*radius*scale];
  };
  const polygon=scale=>metrics.map((_,i)=>point(i,scale).map(n=>n.toFixed(1)).join(',')).join(' ');
  const dataPolygon=metrics.map((m,i)=>point(i,m.score/100).map(n=>n.toFixed(1)).join(',')).join(' ');
  const rings=[.25,.5,.75,1].map((r,i)=>`<polygon class="radarRing ring${i}" points="${polygon(r)}"></polygon>`).join('');
  const axes=metrics.map((m,i)=>{const [x,y]=point(i,1);return `<line class="radarAxis" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"></line>`}).join('');
  const dots=metrics.map((m,i)=>{const [x,y]=point(i,m.score/100);return `<circle class="radarDot" cx="${x}" cy="${y}" r="${compact?3.2:5}"><title>${m.label} : ${m.score} %</title></circle>`}).join('');
  const labels=compact?'':metrics.map((m,i)=>{
    const angle=-Math.PI/2+i*(Math.PI*2/metrics.length), lr=radius+42;
    const x=cx+Math.cos(angle)*lr, y=cy+Math.sin(angle)*lr;
    const anchor=Math.cos(angle)>.28?'start':Math.cos(angle)<-.28?'end':'middle';
    const lines=m.label.split(' '), midpoint=Math.ceil(lines.length/2);
    const first=lines.slice(0,midpoint).join(' '), second=lines.slice(midpoint).join(' ');
    return `<text class="radarLabel" x="${x}" y="${y}" text-anchor="${anchor}"><tspan x="${x}" dy="0">${first}</tspan>${second?`<tspan x="${x}" dy="15">${second}</tspan>`:''}<tspan class="radarValue" x="${x}" dy="17">${m.score} %</tspan></text>`;
  }).join('');
  const centerMark=`<circle class="radarCenter" cx="${cx}" cy="${cy}" r="${compact?10:15}"></circle><path class="radarCompass" d="M ${cx} ${cy-(compact?17:25)} L ${cx+(compact?5:7)} ${cy} L ${cx} ${cy+(compact?17:25)} L ${cx-(compact?5:7)} ${cy} Z"></path>`;
  return `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true" focusable="false">${rings}${axes}<polygon class="radarArea" points="${dataPolygon}"></polygon>${dots}${centerMark}${labels}</svg>`;
}
function renderRadar(profile){
  const metrics=radarMetrics(profile);
  $("radarChart").innerHTML=radarSvg(metrics);
  $("radarChart").setAttribute("aria-label",metrics.map(m=>`${m.label} ${m.score} por ciento`).join(', '));
  return metrics;
}
function renderStrengths(metrics,profile){
  const top=metrics.filter(m=>m.count>0).sort((a,b)=>b.score-a.score).slice(0,4);
  $("strengths").innerHTML=top.map((m,i)=>`<article class="strengthItem"><span class="strengthRank">0${i+1}</span><div><div class="strengthHead"><strong>${m.label}</strong><b>${m.score} %</b></div><div class="strengthTrack"><i style="width:${m.score}%"></i></div><p>${m.explain}</p></div></article>`).join('');
  const uncertain=metrics.filter(m=>m.count<2).sort((a,b)=>a.count-b.count)[0]||metrics.slice().sort((a,b)=>Math.abs(a.score-50)-Math.abs(b.score-50))[0];
  $("profileUncertainty").innerHTML=`<span>Dimensión todavía abierta</span><strong>${uncertain.label}</strong><p>${uncertain.count<2?'Esta lectura todavía se apoya en muy pocas decisiones para considerarse estable.':'Su postura permanece intermedia y podría evolucionar mediante situaciones más precisas.'}</p>`;
}
function renderOverviewAffinities(scores){
  $("overviewAffinities").innerHTML=scores.slice(0,5).map((x,i)=>`<article class="affinityMini ${i===0?'leading':''}"><div class="affinityMiniTop"><span>${i+1}</span><div><strong>${x.name}</strong><p>${TRADITION_SUMMARIES[x.name]||'Proximidad calculada a partir de sus decisiones en varios ejes.'}</p></div><b>${x.score} %</b></div><div class="affinityMiniTrack"><i style="width:${x.score}%"></i></div></article>`).join('');
}
function renderOverviewCoherence(modeProfiles){
  const items=coherenceItems(modeProfiles);
  if(!items.length){
    $("overviewCoherence").innerHTML=`<div class="coherenceEmpty"><span>Comparación pendiente</span><p>Complete al menos dos recorridos para comparar convicciones declaradas y decisiones concretas.</p></div>`;
    return;
  }
  $("overviewCoherence").innerHTML=items.slice(0,2).map(item=>`<article class="coherencePreview ${item.spread>=.58?'tension':''}"><span>${item.spread<.25?'Convergencia':item.spread<.58?'Matiz contextual':'Tensión fecunda'}</span><strong>${AXES[item.axis].n}</strong><p>${item.interpretation}</p></article>`).join('');
}
function renderSharePreview(result,metrics){
  const top=result.scores.slice(0,3);
  const best=metrics.filter(m=>m.count>0).sort((a,b)=>b.score-a.score).slice(0,4);
  $("sharePreview").innerHTML=`<div class="sharePreviewTop"><span class="shareLogo">✦</span><div><strong>Teoscopio V1.3.1</strong><small>Mi retrato teológico</small></div></div><h4>${top[0].adjective.charAt(0).toUpperCase()+top[0].adjective.slice(1)}, en diálogo con las sensibilidades ${top[1].adjective} y ${top[2].adjective}</h4><div class="shareMiniGrid"><div class="shareMiniRadar">${radarSvg(metrics,true)}</div><div class="shareMiniStats">${best.map(m=>`<div><span>${m.short}</span><b>${m.score} %</b></div>`).join('')}</div></div><div class="shareAffinities">${top.map(x=>`<span>${x.name} <b>${x.score} %</b></span>`).join('')}</div><small class="shareDisclaimer">Resultado exploratorio · Afinidades independientes</small>`;
}
function renderOverview(result){
  const v=result.profile.values;
  $("portraitEditorial").textContent=buildProfileSummary(v,result.scores.slice(0,3));
  const metrics=renderRadar(result.profile);
  renderStrengths(metrics,result.profile);
  renderOverviewAffinities(result.scores);
  renderOverviewCoherence(result.modeProfiles);
  renderSharePreview(result,metrics);

  const strongest=Object.keys(AXES).filter(k=>result.profile.counts[k]>0).sort((a,b)=>Math.abs(v[b])-Math.abs(v[a])).slice(0,4);
  const icons=['✦','⌁','◇','◉'];
  const insights=strongest.map((k,i)=>`<div class="insight"><span class="insightIcon">${icons[i]}</span><div><strong>${AXES[k].n}</strong><p>${axisInterpretation(k,v[k])}</p></div></div>`);
  const coherence=coherenceItems(result.modeProfiles);
  if(coherence.length)insights.push(`<div class="insight accent"><span class="insightIcon">⇄</span><div><strong>${coherence[0].level}</strong><p>${coherence[0].interpretation}</p></div></div>`);
  $("insights").innerHTML=insights.join("");
  $("completedModes").innerHTML=MODE_ORDER.map(id=>{
    const m=MODE_DEFINITIONS[id], s=modeStatus(id);
    return `<div class="completedMode"><span class="status ${s.className}">${s.label}</span><div><strong>${m.title}</strong><small>${s.detail}</small></div></div>`;
  }).join("");
  const missing=[];
  MODE_ORDER.filter(id=>!state.modules[id].done).forEach(id=>missing.push(`<div><strong>${MODE_DEFINITIONS[id].title}</strong><p>${missingModeReason(id)}</p></div>`));
  Object.keys(AXES).filter(k=>result.profile.counts[k]<2).slice(0,3).forEach(k=>missing.push(`<div><strong>${AXES[k].n}</strong><p>Esta dimensión todavía se basa en muy pocas decisiones para interpretarse con confianza.</p></div>`));
  $("missingAreas").innerHTML=missing.length?missing.join(""):`<div><strong>Exploración completa</strong><p>Los diez ejes disponen de varios indicios. Sin embargo, los resultados siguen perteneciendo a un modelo simplificado.</p></div>`;
}
function missingModeReason(id){
  return {
    doctrine:"Permitiría distinguir sus convicciones explícitas de sus reacciones en situación.",
    narrative:"Profundizaría su teología del sufrimiento, la duda, el llamado y la pertenencia.",
    church:"Mostraría cómo sus principios se convierten en decisiones institucionales concretas.",
    ethics:"Precisaría su método de discernimiento entre normas, conciencia, consecuencias y protección."
  }[id];
}
function renderTraditions(scores){
  $("traditions").innerHTML=scores.map((x,i)=>`<div class="scoreRow ${i<3?"top":""}"><div class="scoreHead"><span>${i+1}. ${x.name}</span><strong>${x.score} %</strong></div><div class="scoreTrack"><div style="width:${x.score}%"></div></div></div>`).join("");
}
function renderAxes(profile){
  $("axes").innerHTML=Object.entries(AXES).map(([key,axis])=>{
    const value=profile.values[key], count=profile.counts[key], pos=Math.round((value+1)*50);
    return `<div class="axisRow ${count===0?"unexplored":""}">
      <div class="axisHead"><strong>${axis.n}</strong><span>${count?axisPosition(value):"No explorado"}</span></div>
      <div class="axisScale"><i style="left:${count?pos:50}%"></i></div>
      <div class="axisLabels"><span>${axis.l}</span><span>${axis.r}</span></div>
      <p>${count?axisInterpretation(key,value):"Ninguna decisión permite todavía situar este eje."}</p>
    </div>`;
  }).join("");
}
function axisPosition(v){return v<-.58?"Orientación clara hacia la izquierda":v<-.2?"Tendencia hacia la izquierda":v>.58?"Orientación clara hacia la derecha":v>.2?"Tendencia hacia la derecha":"Posición intermedia"}
function axisInterpretation(key,v){
  const low={
    authority:"Privilegia una normatividad bíblica directa y mantiene prudencia ante las autoridades interpretativas externas.",
    governance:"Privilegia la responsabilidad y la autonomía de la comunidad local.",
    sacraments:"Comprende principalmente el bautismo y la Cena como signos de fe y obediencia.",
    spirit:"Exige criterios estrictos y mantiene reservas ante las manifestaciones carismáticas públicas.",
    salvation:"Insiste en la iniciativa soberana de Dios y en la perseverancia que él concede.",
    mission:"Coloca en primer plano el anuncio explícito del Evangelio y la formación de discípulos.",
    worship:"Privilegia un culto sencillo, flexible y poco dependiente de las formas históricas.",
    ministry:"Distingue algunas funciones de gobierno o enseñanza según el sexo o el orden eclesial.",
    ethics:"Concede una prioridad fuerte a las normas estables, los deberes y la coherencia de las reglas.",
    pastoral:"Da prioridad a la claridad de los límites, la responsabilidad y la protección de la institución o del grupo."
  };
  const mid={
    authority:"Busca mantener unidos el estudio bíblico, el discernimiento comunitario y la recepción histórica.",
    governance:"Favorece una dirección local acompañada por mecanismos más amplios de rendición de cuentas.",
    sacraments:"Su enfoque mantiene unidos la fe personal, la pertenencia comunitaria y el alcance espiritual de los signos.",
    spirit:"Permanece abierto a los dones espirituales dentro de un marco de discernimiento prudente.",
    salvation:"No polariza fuertemente su comprensión de la salvación entre soberanía divina y respuesta humana.",
    mission:"Busca un equilibrio entre proclamación, servicio y presencia pública.",
    worship:"Valora una estructura preparada que conserva espacio para la adaptación y la espontaneidad.",
    ministry:"Su postura distingue o matiza las diferentes formas de enseñanza, predicación y gobierno.",
    ethics:"Busca mantener principios comunes teniendo en cuenta las circunstancias y las consecuencias.",
    pastoral:"Articula límites claros, acompañamiento progresivo y posibilidad de restauración."
  };
  const high={
    authority:"Lee la Escritura dentro de una continuidad histórica, comunitaria e institucional más amplia.",
    governance:"Considera que las estructuras sinodales, episcopales o externas ofrecen una protección real a la Iglesia local.",
    sacraments:"Concede al bautismo y a la Cena un alcance sacramental y eclesial que supera la expresión individual.",
    spirit:"Espera una acción actual, perceptible y normalmente buscada de los dones espirituales.",
    salvation:"Insiste en la respuesta libre, la cooperación con la gracia y la posibilidad real de apartarse de ella.",
    mission:"Concibe la misión como una presencia integral que une anuncio, justicia, hospitalidad y transformación social.",
    worship:"Es sensible a la liturgia, los textos históricos y la continuidad de las formas de celebración.",
    ministry:"Considera que todos los ministerios deben ser accesibles según el llamado, los dones y el reconocimiento eclesial.",
    ethics:"Concede un peso importante al contexto, las consecuencias y la conciencia en la aplicación de las normas.",
    pastoral:"Privilegia el acompañamiento, los procesos graduales y la restauración de las personas."
  };
  return v<-.34?low[key]:v>.34?high[key]:mid[key];
}

function coherenceItems(modeProfiles){
  const labels=Object.fromEntries(MODE_ORDER.map(id=>[id,MODE_DEFINITIONS[id].title]));
  const items=[];
  Object.keys(AXES).forEach(axis=>{
    const available=MODE_ORDER.filter(id=>modeProfiles[id].counts[axis]>0).map(id=>({id,label:labels[id],value:modeProfiles[id].values[axis],count:modeProfiles[id].counts[axis]}));
    if(available.length<2)return;
    const min=available.reduce((a,b)=>a.value<b.value?a:b), max=available.reduce((a,b)=>a.value>b.value?a:b), spread=max.value-min.value;
    let level,interpretation;
    if(spread<.25){
      level=`Fuerte convergencia en «${AXES[axis].n}»`;
      interpretation="Sus distintos recorridos conducen a una orientación comparable en este eje. La postura parece relativamente estable entre convicción declarada y decisión concreta.";
    }else if(spread<.58){
      level=`Matiz contextual en «${AXES[axis].n}»`;
      interpretation=`Su postura varía moderadamente entre ${min.label.toLowerCase()} y ${max.label.toLowerCase()}. Puede expresar una adaptación al contexto más que una contradicción.`;
    }else{
      level=`Diferencia marcada en «${AXES[axis].n}»`;
      interpretation=specificCoherence(axis,min,max);
    }
    items.push({axis,spread,available,level,interpretation});
  });
  return items.sort((a,b)=>b.spread-a.spread);
}
function specificCoherence(axis,min,max){
  const base=`Su orientación se acerca claramente más a «${AXES[axis].l}» en ${min.label.toLowerCase()}, y a «${AXES[axis].r}» en ${max.label.toLowerCase()}. `;
  const tails={
    authority:"Puede afirmar una fuente de autoridad en teoría y buscar otra forma de seguridad cuando la situación se vuelve concreta.",
    governance:"Su ideal de gobierno no siempre corresponde a la autoridad que moviliza durante una crisis.",
    sacraments:"Su formulación doctrinal y su respuesta a los relatos personales no conceden exactamente el mismo peso al rito, la fe y la pertenencia.",
    spirit:"Su apertura a la experiencia espiritual varía según sus consecuencias sean personales, públicas o institucionales.",
    salvation:"Su sistema doctrinal y su acompañamiento de las personas en ruptura no describen siempre la gracia y la libertad con los mismos acentos.",
    mission:"Su definición de la misión evoluciona cuando los recursos, los riesgos o las necesidades inmediatas se vuelven concretos.",
    worship:"Su preferencia declarada por una forma de culto se matiza cuando entran en juego la experiencia, la unidad o la historia de la comunidad.",
    ministry:"Su principio general sobre los ministerios se precisa o se restringe al distinguir enseñanza, predicación y gobierno.",
    ethics:"Su método declarado de aplicación de las normas se transforma ante consecuencias humanas reales.",
    pastoral:"No sitúa del mismo modo el equilibrio entre límite y acompañamiento cuando razona desde la doctrina, el relato o la responsabilidad institucional."
  };
  return base+tails[axis];
}
function renderCoherence(modeProfiles){
  const items=coherenceItems(modeProfiles);
  if(!items.length){
    $("coherence").innerHTML=`<div class="emptyResult"><strong>La comparación todavía no es posible</strong><p>Realice al menos dos recorridos que aborden ejes comunes para distinguir convicciones declaradas y decisiones concretas.</p></div>`;
    return;
  }
  $("coherence").innerHTML=items.slice(0,8).map(item=>`<article class="coherenceItem">
    <div class="coherenceTitle"><strong>${item.level}</strong><span>${item.spread<.25?"Convergencia":item.spread<.58?"Matiz":"Tensión"}</span></div>
    <p>${item.interpretation}</p>
    <div class="modePositions">${item.available.map(m=>`<div><span>${m.label}</span><div class="miniScale"><i style="left:${Math.round((m.value+1)*50)}%"></i></div><small>${axisPosition(m.value)}</small></div>`).join("")}</div>
  </article>`).join("");
}
function renderEvidence(evidence){
  $("evidence").innerHTML=evidence.slice(0,14).map(e=>`<article class="evidence"><span>${MODE_DEFINITIONS[e.modeId].title}</span><strong>${e.item.title}</strong><p>${e.answer}</p></article>`).join("");
}

function renderProfile(){
  const answered=totalAnswered();
  const total=totalItems();
  const done=MODE_ORDER.filter(id=>state.modules[id].done).length;
  const percent=Math.round(answered/total*100);
  $("profileStats").innerHTML=`
    <article class="profileStat"><span class="profileStatIcon">${iconSvg("chart")}</span><div><strong>${answered}</strong><span>respuestas registradas de ${total}</span></div></article>
    <article class="profileStat"><span class="profileStatIcon">${iconSvg("paths")}</span><div><strong>${done}/4</strong><span>recorridos completados</span></div></article>
    <article class="profileStat"><span class="profileStatIcon">${iconSvg("progress")}</span><div><strong>${percent} %</strong><span>de la exploración completa</span></div></article>`;
  $("profileModes").innerHTML=MODE_ORDER.map(id=>{
    const mode=MODE_DEFINITIONS[id], st=modeStatus(id);
    return `<button class="profileModeRow" data-profile-mode="${id}"><span class="profileModeIcon ${mode.tone}">${iconSvg(modeIconName(id))}</span><span class="profileModeCopy"><strong>${mode.title}</strong><small>${st.detail}</small></span><span class="status ${st.className}">${st.label}</span><span class="rowChevron">${iconSvg("chevron")}</span></button>`;
  }).join("");
  document.querySelectorAll("[data-profile-mode]").forEach(btn=>btn.onclick=()=>openModeIntro(btn.dataset.profileMode));
  $("profileResultsBtn").disabled=answered===0;
  showScreen("profile");
}
function openPaths(){
  renderHomeStatus();
  showScreen("home");
  updateDock("moduleIntro");
  setTimeout(()=>document.getElementById("parcoursSection").scrollIntoView({behavior:"smooth",block:"start"}),80);
}
function openResultsFromDock(){
  if(totalAnswered()===0){showToast("Comience un recorrido para generar su retrato.");openPaths();return}
  renderResults();
}

function switchTab(tab){
  currentResultTab=tab;
  document.querySelectorAll("#resultTabs button").forEach(btn=>btn.classList.toggle("active",btn.dataset.tab===tab));
  document.querySelectorAll(".tabPanel").forEach(panel=>panel.classList.toggle("hidden",panel.id!==`tab-${tab}`));
}
function copySummary(){
  const result=collectProfile();
  const top=result.scores.slice(0,5).map(x=>`${x.name}: ${x.score} %`).join("\n");
  const done=MODE_ORDER.filter(id=>state.modules[id].done).map(id=>MODE_DEFINITIONS[id].title).join(", ")||"ningún recorrido completado";
  const text=`Teoscopio V1.3.1
${$("profileTitle").textContent}

${$("profileSummary").textContent}

Recorridos completados: ${done}

${top}

Resultado exploratorio: los porcentajes indican afinidades independientes y no suman 100 %.`;
  navigator.clipboard.writeText(text).then(()=>{
    const old=$("copyBtn").textContent;$("copyBtn").textContent="Resumen copiado";setTimeout(()=>$("copyBtn").textContent=old,1500);
  }).catch(()=>window.prompt("Copie el resumen:",text));
}
function resetAll(){
  if(!window.confirm("¿Borrar todas las respuestas de los cuatro recorridos? Esta acción es definitiva en este navegador."))return;
  localStorage.removeItem(KEY);state=blankState();renderHomeStatus();showScreen("home");
}
function goHome(){save();renderHomeStatus();showScreen("home")}

$("homeBrand").onclick=goHome;
document.querySelectorAll("[data-home]").forEach(btn=>btn.onclick=goHome);
$("integralBtn").onclick=startIntegral;
$("profileBtn").onclick=renderResults;
$("startModeBtn").onclick=startCurrentMode;
$("modeResultBtn").onclick=renderResults;
$("commitBtn").onclick=commitAnswer;
$("previousBtn").onclick=previousQuestion;
$("copyBtn").onclick=copySummary;
$("continueAnalysisBtn").onclick=openPaths;
$("resetBtn").onclick=resetAll;
$("profileResultsBtn").onclick=openResultsFromDock;
$("profileResumeBtn").onclick=openPaths;
$("profileResetBtn").onclick=resetAll;
document.querySelectorAll(".dockItem").forEach(btn=>btn.onclick=()=>{
  if(btn.dataset.dock==="home")goHome();
  if(btn.dataset.dock==="paths")openPaths();
  if(btn.dataset.dock==="results")openResultsFromDock();
  if(btn.dataset.dock==="profile")renderProfile();
});
$("resultTabs").onclick=e=>{const btn=e.target.closest("button[data-tab]");if(btn)switchTab(btn.dataset.tab)};
document.addEventListener("click",e=>{const btn=e.target.closest("[data-open-tab]");if(btn){switchTab(btn.dataset.openTab);window.scrollTo({top:document.getElementById("resultTabs").offsetTop-20,behavior:"smooth"});}});
const modal=$("modal");
$("methodBtn").onclick=()=>modal.classList.remove("hidden");
$("closeModal").onclick=()=>modal.classList.add("hidden");
modal.onclick=e=>{if(e.target===modal)modal.classList.add("hidden")};
document.addEventListener("keydown",e=>{if(e.key==="Escape")modal.classList.add("hidden")});

hydrateStaticIcons();
load();
renderHomeStatus();
showScreen("home");
