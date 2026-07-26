const KEY = "theoscope-v03-state";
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
  ethics:{n:"Discernement éthique",l:"Normes stables et devoirs",r:"Contexte, conscience et conséquences"},
  pastoral:{n:"Posture pastorale",l:"Clarté, limite et responsabilité",r:"Accompagnement, processus et restauration"}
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
TRADITIONS["Catholique"]={adjective:"catholique",values:{authority:.92,governance:.94,sacraments:1,spirit:.12,salvation:.2,mission:.45,worship:.92,ministry:-.72,ethics:-.28,pastoral:.4}};
TRADITIONS["Orthodoxe"]={adjective:"orthodoxe",values:{authority:.86,governance:.72,sacraments:1,spirit:.3,salvation:.12,mission:.34,worship:1,ministry:-.82,ethics:-.22,pastoral:.48}};

const CERTAINTIES = {
  firm:{label:"Conviction ferme",weight:1,description:"Cette réponse structure réellement votre position."},
  current:{label:"Position actuelle",weight:.78,description:"C’est votre meilleure réponse aujourd’hui, mais elle peut évoluer."},
  open:{label:"Question ouverte",weight:.46,description:"Vous inclinez vers cette réponse sans conviction stabilisée."}
};

const RADAR_DIMENSIONS = [
  {key:"scripture",label:"Autorité de l’Écriture",short:"Écriture",source:"authority",value:v=>50-v.authority*50,explain:"Vous utilisez l’Écriture comme cadre principal d’évaluation et de décision."},
  {key:"tradition",label:"Tradition et héritage",short:"Tradition",source:"authority",value:v=>50+v.authority*50,explain:"Vous accordez du poids à la continuité historique et à la mémoire de l’Église."},
  {key:"community",label:"Discernement communautaire",short:"Communauté",source:"governance",value:v=>50-v.governance*42,explain:"Vous souhaitez que les décisions soient reconnues, discutées et portées collectivement."},
  {key:"sacramental",label:"Sensibilité sacramentelle",short:"Sacrements",source:"sacraments",value:v=>50+v.sacraments*50,explain:"Vous attribuez au baptême et à la Cène une portée ecclésiale et spirituelle importante."},
  {key:"spirit",label:"Ouverture au Saint-Esprit",short:"Saint-Esprit",source:"spirit",value:v=>50+v.spirit*50,explain:"Vous êtes disponible à une action actuelle et perceptible des dons spirituels."},
  {key:"mission",label:"Élan missionnel",short:"Mission",source:"mission",value:v=>50+Math.abs(v.mission)*42,explain:"La mission constitue une priorité structurante, qu’elle s’exprime par l’annonce ou par le service."},
  {key:"justice",label:"Justice et engagement social",short:"Justice",source:"mission",value:v=>50+v.mission*50,explain:"Vous reliez la mission de l’Église à l’hospitalité, la justice et la présence sociale."},
  {key:"conscience",label:"Liberté de conscience",short:"Conscience",source:"ethics",value:v=>50+v.ethics*38-v.governance*12,explain:"Vous laissez une place importante au contexte, à la conscience et à la responsabilité personnelle."}
];

const TRADITION_SUMMARIES = {
  "Baptiste":"Profession personnelle de foi, autonomie locale et responsabilité de la communauté.",
  "Réformée":"Grâce souveraine, cohérence doctrinale et importance de la prédication.",
  "Wesleyenne":"Grâce offerte, responsabilité humaine et transformation de la vie.",
  "Pentecôtiste / charismatique":"Ouverture aux dons spirituels et attente d’une action actuelle de l’Esprit.",
  "Anabaptiste":"Discipulat concret, communauté fraternelle et engagement éthique.",
  "Anglicane":"Équilibre entre Écriture, tradition, liturgie et vie ecclésiale.",
  "Luthérienne":"Centralité de la grâce, prédication et forte compréhension sacramentelle.",
  "Évangélique non confessionnelle":"Autorité biblique, flexibilité ecclésiale et culture missionnelle.",
  "Catholique":"Continuité institutionnelle, tradition vivante et vision sacramentelle de l’Église.",
  "Orthodoxe":"Foi reçue, liturgie, mystère et continuité de l’Église historique."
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
function optionOutcome(option){return option.out||"Votre position est consignée. Elle sera interprétée avec l’ensemble de vos autres décisions."}
function optionTension(option){return option.tension||option.ten||"Cette position protège une valeur importante, tout en laissant une autre question ouverte."}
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
    ? `<strong>Aucune analyse commencée</strong><p>Choisissez librement un parcours ou lancez l’analyse intégrale.</p>`
    : `<strong>${done} parcours terminé${done>1?"s":""} sur 4</strong><p>${answered} décision${answered>1?"s":""} prise${answered>1?"s":""}. Votre portrait peut déjà être consulté et continuera d’évoluer.</p>`;
  renderModeCards();
}
function modeStatus(id){
  const m=state.modules[id], count=answeredCount(id), total=MODE_DEFINITIONS[id].data.length;
  if(m.done)return {label:"Terminé",className:"done",detail:`${total} réponses analysées`};
  if(count)return {label:"En cours",className:"active",detail:`${count} réponse${count>1?"s":""} consignée${count>1?"s":""}`};
  return {label:"Non commencé",className:"idle",detail:"Parcours indépendant"};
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
        <button class="cardButton" data-open-mode="${id}"><span>${status.className==="idle"?"Découvrir":"Ouvrir"}</span>${iconSvg("chevron")}</button>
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
  $("startModeBtn").textContent=module.done?"Recommencer ce parcours":count?"Reprendre le parcours":"Commencer le parcours";
  $("modeResultBtn").hidden=count===0;
  $("introAside").className=`moduleCover ${mode.tone}`;
  $("introAside").innerHTML=`<div class="largeIcon">${iconSvg(modeIconName(mode.id))}</div><p class="overline">${mode.short}</p><h2>${mode.title}</h2><p>${mode.description}</p><div class="coverFact"><strong>${mode.data.length}</strong><span>${mode.id==="church"?"dossiers":"situations"}</span></div>`;
  showScreen("moduleIntro");
}
function startCurrentMode(){
  const mode=getMode(), module=getModule();
  if(module.done){
    const ok=window.confirm("Recommencer ce parcours effacera uniquement ses réponses. Les autres parcours seront conservés. Continuer ?");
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
  $("caseHelp").textContent=item.multi?`Sélectionnez exactement ${item.multi} priorités.`:"Choisissez la réponse la plus proche de votre position réelle, pas celle qui semble la plus attendue.";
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
  $("commitBtn").textContent=existing!==undefined?"Mettre à jour cette réponse":"Valider cette réponse";
  validateQuestion(item);
  showScreen("question");
}
function sideDescription(id){
  return {
    doctrine:"Vos convictions sont enregistrées séparément de vos décisions concrètes afin de permettre ensuite une véritable comparaison.",
    narrative:"Le récit observe surtout votre posture pastorale, votre compréhension de l’expérience et la place que vous donnez à la communauté.",
    church:"Vous participez aux décisions de l’Église de l’Espérance pendant une année de transition.",
    ethics:"Chaque option donne priorité à certains biens et accepte certains risques. Aucun choix ne supprime entièrement le conflit."
  }[id];
}
function renderSideContext(item,mode){
  if(mode.id==="church"&&item.people){
    return `<p class="overline">Personnes présentes</p>${item.people.map(id=>{
      const p=P[id]; return p?`<div class="miniPerson"><span style="background:${p[3]}">${p[1]}</span><div><strong>${p[0]}</strong><small>${p[2]}</small></div></div>`:"";
    }).join("")}`;
  }
  const previous=Object.keys(getModule().answers).length;
  return `<div class="contextStatement"><strong>${previous}</strong><span>réponse${previous>1?"s":""} déjà consignée${previous>1?"s":""} dans ce parcours</span></div>`;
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
    if(!axes.length)return{name,adjective:t.adjective,score:0};
    const distance=axes.reduce((sum,k)=>sum+Math.abs(profile.values[k]-(t.values[k]??0)),0)/axes.length;
    const score=Math.round(Math.max(10,Math.min(95,96-distance*42)));
    return{name,adjective:t.adjective,score};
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
  $("profileTitle").textContent=`Profil dominant : ${top[0].name}`;
  $("profileSummary").textContent=`Affinités secondaires : ${top[1].name} (${top[1].score} %) et ${top[2].name} (${top[2].score} %). Le portrait complet croise convictions, décisions et discernement.`;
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
  if(pct>=85&&covered>=9)return{label:"Approfondi",text:"Les quatre chemins sont largement explorés et la comparaison entre théorie et pratique est robuste pour ce prototype."};
  if(pct>=58&&covered>=7)return{label:"Solide",text:"Plusieurs angles convergent. Certaines dimensions peuvent encore être précisées par les parcours restants."};
  if(pct>=28)return{label:"Partiel",text:"Le portrait est déjà lisible, mais il dépend encore fortement du ou des parcours réalisés."};
  return{label:"Initial",text:"Cette première lecture doit être considérée comme une hypothèse à enrichir."};
}
function buildProfileSummary(v,top){
  const parts=[`Vos réponses présentent aujourd’hui la plus forte proximité avec la famille ${top[0].name.toLowerCase()}, accompagnée d’affinités ${top[1].adjective} et ${top[2].adjective}. Ce portrait ne se réduit pas à une appartenance unique.`];
  parts.push(v.authority<-.38?"Vous donnez à l’Écriture une fonction normative très directe.":v.authority>.38?"Vous accordez un poids important à la continuité historique et à l’autorité interprétative de l’Église.":"Vous cherchez à articuler exégèse biblique, discernement communautaire et héritage chrétien.");
  parts.push(v.spirit>.38?"Votre profil est ouvert à une action actuelle et perceptible des dons spirituels.":v.spirit<-.38?"Vous adoptez une prudence marquée face aux manifestations charismatiques publiques.":"Votre ouverture aux dons spirituels demeure prudente et encadrée.");
  parts.push(v.mission>.35?"Votre compréhension de la mission intègre fortement la justice, l’hospitalité et la présence sociale.":v.mission<-.35?"Vous donnez une priorité nette à l’annonce explicite de l’Évangile et à la formation des disciples.":"Vous recherchez un équilibre entre proclamation et service.");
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
  $("radarChart").setAttribute("aria-label",metrics.map(m=>`${m.label} ${m.score} pour cent`).join(', '));
  return metrics;
}
function renderStrengths(metrics,profile){
  const top=metrics.filter(m=>m.count>0).sort((a,b)=>b.score-a.score).slice(0,4);
  $("strengths").innerHTML=top.map((m,i)=>`<article class="strengthItem"><span class="strengthRank">0${i+1}</span><div><div class="strengthHead"><strong>${m.label}</strong><b>${m.score} %</b></div><div class="strengthTrack"><i style="width:${m.score}%"></i></div><p>${m.explain}</p></div></article>`).join('');
  const uncertain=metrics.filter(m=>m.count<2).sort((a,b)=>a.count-b.count)[0]||metrics.slice().sort((a,b)=>Math.abs(a.score-50)-Math.abs(b.score-50))[0];
  $("profileUncertainty").innerHTML=`<span>Dimension encore ouverte</span><strong>${uncertain.label}</strong><p>${uncertain.count<2?'Cette lecture repose encore sur trop peu de décisions pour être considérée comme stable.':'Votre position reste intermédiaire et pourrait évoluer avec des situations plus précises.'}</p>`;
}
function renderOverviewAffinities(scores){
  $("overviewAffinities").innerHTML=scores.slice(0,5).map((x,i)=>`<article class="affinityMini ${i===0?'leading':''}"><div class="affinityMiniTop"><span>${i+1}</span><div><strong>${x.name}</strong><p>${TRADITION_SUMMARIES[x.name]||'Proximité calculée à partir de vos décisions sur plusieurs axes.'}</p></div><b>${x.score} %</b></div><div class="affinityMiniTrack"><i style="width:${x.score}%"></i></div></article>`).join('');
}
function renderOverviewCoherence(modeProfiles){
  const items=coherenceItems(modeProfiles);
  if(!items.length){
    $("overviewCoherence").innerHTML=`<div class="coherenceEmpty"><span>Comparaison à venir</span><p>Terminez au moins deux parcours pour comparer convictions déclarées et décisions concrètes.</p></div>`;
    return;
  }
  $("overviewCoherence").innerHTML=items.slice(0,2).map(item=>`<article class="coherencePreview ${item.spread>=.58?'tension':''}"><span>${item.spread<.25?'Convergence':item.spread<.58?'Nuance contextuelle':'Tension féconde'}</span><strong>${AXES[item.axis].n}</strong><p>${item.interpretation}</p></article>`).join('');
}
function renderSharePreview(result,metrics){
  const top=result.scores.slice(0,3);
  const best=metrics.filter(m=>m.count>0).sort((a,b)=>b.score-a.score).slice(0,4);
  $("sharePreview").innerHTML=`<div class="sharePreviewTop"><span class="shareLogo">✦</span><div><strong>Théoscope V1.3.1</strong><small>Mon portrait théologique</small></div></div><h4>${top[0].adjective.charAt(0).toUpperCase()+top[0].adjective.slice(1)}, en dialogue avec les sensibilités ${top[1].adjective} et ${top[2].adjective}</h4><div class="shareMiniGrid"><div class="shareMiniRadar">${radarSvg(metrics,true)}</div><div class="shareMiniStats">${best.map(m=>`<div><span>${m.short}</span><b>${m.score} %</b></div>`).join('')}</div></div><div class="shareAffinities">${top.map(x=>`<span>${x.name} <b>${x.score} %</b></span>`).join('')}</div><small class="shareDisclaimer">Résultat exploratoire · Affinités indépendantes</small>`;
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
  Object.keys(AXES).filter(k=>result.profile.counts[k]<2).slice(0,3).forEach(k=>missing.push(`<div><strong>${AXES[k].n}</strong><p>Cette dimension repose encore sur trop peu de décisions pour être interprétée avec confiance.</p></div>`));
  $("missingAreas").innerHTML=missing.length?missing.join(""):`<div><strong>Exploration complète</strong><p>Les dix axes disposent de plusieurs indices. Les résultats restent néanmoins ceux d’un modèle simplifié.</p></div>`;
}
function missingModeReason(id){
  return {
    doctrine:"Permettrait de distinguer vos convictions explicites de vos réactions en situation.",
    narrative:"Approfondirait votre théologie de la souffrance, du doute, de l’appel et de l’appartenance.",
    church:"Montrerait comment vos principes deviennent des décisions institutionnelles concrètes.",
    ethics:"Préciserait votre méthode de discernement entre normes, conscience, conséquences et protection."
  }[id];
}
function renderTraditions(scores){
  $("traditions").innerHTML=scores.map((x,i)=>`<div class="scoreRow ${i<3?"top":""}"><div class="scoreHead"><span>${i+1}. ${x.name}</span><strong>${x.score} %</strong></div><div class="scoreTrack"><div style="width:${x.score}%"></div></div></div>`).join("");
}
function renderAxes(profile){
  $("axes").innerHTML=Object.entries(AXES).map(([key,axis])=>{
    const value=profile.values[key], count=profile.counts[key], pos=Math.round((value+1)*50);
    return `<div class="axisRow ${count===0?"unexplored":""}">
      <div class="axisHead"><strong>${axis.n}</strong><span>${count?axisPosition(value):"Non exploré"}</span></div>
      <div class="axisScale"><i style="left:${count?pos:50}%"></i></div>
      <div class="axisLabels"><span>${axis.l}</span><span>${axis.r}</span></div>
      <p>${count?axisInterpretation(key,value):"Aucune décision ne permet encore de situer cet axe."}</p>
    </div>`;
  }).join("");
}
function axisPosition(v){return v<-.58?"Orientation nette à gauche":v<-.2?"Tendance à gauche":v>.58?"Orientation nette à droite":v>.2?"Tendance à droite":"Position intermédiaire"}
function axisInterpretation(key,v){
  const low={
    authority:"Vous privilégiez une normativité biblique directe et restez prudent envers les autorités interprétatives extérieures.",
    governance:"Vous privilégiez la responsabilité et l’autonomie de la communauté locale.",
    sacraments:"Vous comprenez surtout le baptême et la Cène comme des signes de foi et d’obéissance.",
    spirit:"Vous exigez des critères stricts et restez réservé face aux manifestations charismatiques publiques.",
    salvation:"Vous insistez sur l’initiative souveraine de Dieu et la persévérance qu’il accorde.",
    mission:"Vous placez l’annonce explicite de l’Évangile et la formation des disciples au premier plan.",
    worship:"Vous privilégiez un culte simple, flexible et peu dépendant des formes historiques.",
    ministry:"Vous distinguez certaines fonctions de gouvernement ou d’enseignement selon le sexe ou l’ordre ecclésial.",
    ethics:"Vous accordez une priorité forte aux normes stables, aux devoirs et à la cohérence des règles.",
    pastoral:"Vous donnez priorité à la clarté des limites, à la responsabilité et à la protection de l’institution ou du groupe."
  };
  const mid={
    authority:"Vous cherchez à tenir ensemble étude biblique, discernement communautaire et réception historique.",
    governance:"Vous favorisez une direction locale accompagnée de mécanismes de redevabilité plus larges.",
    sacraments:"Votre approche tient ensemble foi personnelle, appartenance communautaire et portée spirituelle des signes.",
    spirit:"Vous restez ouvert aux dons spirituels dans un cadre de discernement prudent.",
    salvation:"Vous ne polarisez pas fortement votre compréhension du salut entre souveraineté divine et réponse humaine.",
    mission:"Vous cherchez un équilibre entre proclamation, service et présence publique.",
    worship:"Vous appréciez une structure préparée qui conserve une place à l’adaptation et à la spontanéité.",
    ministry:"Votre position distingue ou nuance les différentes formes d’enseignement, de prédication et de gouvernement.",
    ethics:"Vous cherchez à maintenir des principes communs tout en tenant compte des circonstances et des conséquences.",
    pastoral:"Vous articulez limites claires, accompagnement progressif et possibilité de restauration."
  };
  const high={
    authority:"Vous lisez volontiers l’Écriture dans une continuité historique, communautaire et institutionnelle plus large.",
    governance:"Vous voyez dans les structures synodales, épiscopales ou extérieures une protection réelle pour l’Église locale.",
    sacraments:"Vous accordez au baptême et à la Cène une portée sacramentelle et ecclésiale qui dépasse l’expression individuelle.",
    spirit:"Vous attendez une action actuelle, perceptible et normalement recherchée des dons spirituels.",
    salvation:"Vous insistez sur la réponse libre, la coopération avec la grâce et la possibilité réelle de s’en détourner.",
    mission:"Vous concevez la mission comme une présence intégrale associant annonce, justice, hospitalité et transformation sociale.",
    worship:"Vous êtes sensible à la liturgie, aux textes historiques et à la continuité des formes de célébration.",
    ministry:"Vous considérez que l’ensemble des ministères doit être accessible selon l’appel, les dons et la reconnaissance ecclésiale.",
    ethics:"Vous accordez un poids important au contexte, aux conséquences et à la conscience dans l’application des normes.",
    pastoral:"Vous privilégiez l’accompagnement, les processus graduels et la restauration des personnes."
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
      level=`Forte convergence sur « ${AXES[axis].n} »`;
      interpretation=`Vos différents parcours conduisent à une orientation comparable sur cet axe. La position semble relativement stable entre conviction déclarée et décision concrète.`;
    }else if(spread<.58){
      level=`Nuance contextuelle sur « ${AXES[axis].n} »`;
      interpretation=`Votre position varie modérément entre ${min.label.toLowerCase()} et ${max.label.toLowerCase()}. Cela peut traduire une adaptation au contexte plutôt qu’une contradiction.`;
    }else{
      level=`Écart marqué sur « ${AXES[axis].n} »`;
      interpretation=specificCoherence(axis,min,max);
    }
    items.push({axis,spread,available,level,interpretation});
  });
  return items.sort((a,b)=>b.spread-a.spread);
}
function specificCoherence(axis,min,max){
  const base=`Votre orientation est nettement plus proche de « ${AXES[axis].l} » dans ${min.label.toLowerCase()}, et de « ${AXES[axis].r} » dans ${max.label.toLowerCase()}. `;
  const tails={
    authority:"Vous pouvez affirmer une source d’autorité en théorie tout en rechercher une autre forme de sécurisation lorsque la situation devient concrète.",
    governance:"Votre idéal de gouvernement ne correspond pas toujours à l’autorité que vous mobilisez en période de crise.",
    sacraments:"Votre formulation doctrinale et votre réponse aux histoires personnelles ne donnent pas exactement le même poids au rite, à la foi et à l’appartenance.",
    spirit:"Votre ouverture à l’expérience spirituelle varie selon que ses conséquences sont personnelles, publiques ou institutionnelles.",
    salvation:"Votre système doctrinal et votre accompagnement des personnes en rupture ne décrivent pas toujours la grâce et la liberté avec les mêmes accents.",
    mission:"Votre définition de la mission évolue lorsque les ressources, les risques ou les besoins immédiats deviennent concrets.",
    worship:"Votre préférence déclarée pour une forme de culte se nuance lorsque l’expérience, l’unité ou l’histoire de la communauté entrent en jeu.",
    ministry:"Votre principe général sur les ministères se précise ou se restreint lorsqu’il faut distinguer enseignement, prédication et gouvernement.",
    ethics:"Votre méthode déclarée d’application des normes se transforme face aux conséquences humaines réelles.",
    pastoral:"Vous ne placez pas au même endroit l’équilibre entre limite et accompagnement selon que vous raisonnez en doctrine, en récit ou en responsabilité institutionnelle."
  };
  return base+tails[axis];
}
function renderCoherence(modeProfiles){
  const items=coherenceItems(modeProfiles);
  if(!items.length){
    $("coherence").innerHTML=`<div class="emptyResult"><strong>Comparaison encore impossible</strong><p>Réalisez au moins deux parcours abordant des axes communs pour distinguer convictions déclarées et décisions concrètes.</p></div>`;
    return;
  }
  $("coherence").innerHTML=items.slice(0,8).map(item=>`<article class="coherenceItem">
    <div class="coherenceTitle"><strong>${item.level}</strong><span>${item.spread<.25?"Convergence":item.spread<.58?"Nuance":"Tension"}</span></div>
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
    <article class="profileStat"><span class="profileStatIcon">${iconSvg("chart")}</span><div><strong>${answered}</strong><span>réponses consignées sur ${total}</span></div></article>
    <article class="profileStat"><span class="profileStatIcon">${iconSvg("paths")}</span><div><strong>${done}/4</strong><span>parcours terminés</span></div></article>
    <article class="profileStat"><span class="profileStatIcon">${iconSvg("progress")}</span><div><strong>${percent} %</strong><span>de l’exploration complète</span></div></article>`;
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
  if(totalAnswered()===0){showToast("Commencez un parcours pour générer votre portrait.");openPaths();return}
  renderResults();
}

function switchTab(tab){
  currentResultTab=tab;
  document.querySelectorAll("#resultTabs button").forEach(btn=>btn.classList.toggle("active",btn.dataset.tab===tab));
  document.querySelectorAll(".tabPanel").forEach(panel=>panel.classList.toggle("hidden",panel.id!==`tab-${tab}`));
}
function copySummary(){
  const result=collectProfile();
  const top=result.scores.slice(0,5).map(x=>`${x.name} : ${x.score} %`).join("\n");
  const done=MODE_ORDER.filter(id=>state.modules[id].done).map(id=>MODE_DEFINITIONS[id].title).join(", ")||"aucun parcours complet";
  const text=`Théoscope V1.3.1\n${$("profileTitle").textContent}\n\n${$("profileSummary").textContent}\n\nParcours terminés : ${done}\n\n${top}\n\nRésultat exploratoire : les pourcentages indiquent des affinités indépendantes et ne totalisent pas 100 %.`;
  navigator.clipboard.writeText(text).then(()=>{
    const old=$("copyBtn").textContent;$("copyBtn").textContent="Résumé copié";setTimeout(()=>$("copyBtn").textContent=old,1500);
  }).catch(()=>window.prompt("Copiez le résumé :",text));
}
function resetAll(){
  if(!window.confirm("Effacer toutes les réponses des quatre parcours ? Cette action est définitive dans ce navigateur."))return;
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
