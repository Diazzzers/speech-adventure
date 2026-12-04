(()=>{
'use strict';
const A = name => 'assets/'+name+'.webp';
const $ = sel => document.querySelector(sel);
const app = $('#app');
const STORE='soile-balapan-v3';
const chapters={
 garden:{title:'Сиқырлы бақ',subtitle:'Тыныс алу · Артикуляция · Дауыс · Босаңсу',desc:'Балапанмен бірге гүлдер мен көбелектер әлеміне саяхатта.',icon:'🌸',bg:'garden_bg',color:'#e0f8e4',steps:[
  {id:'breeze',title:'Самал мен көбелек',tag:'Сөйлеу тынысы',desc:'Көбелекті гүлге жеткізейік. Әр басқан сайын ол алға ұшады.',note:'Балаға тынысын күштеуді немесе ұзақ ұстап тұруды талап етпеңіз. Жайлы тынысты бірге бақылаңыз.',type:'breeze'},
  {id:'mirror',title:'Көңілді айна',tag:'Артикуляция',desc:'Айнаға қара. Әр әріпті түртіп, Балапанмен бірге қызықтырып көр.',note:'Қозғалыстар мен дыбыстарды логопедтің ұсынысына сай, күш салмай орындауға болады.',type:'mirror'},
  {id:'relax',title:'Жұмсақ бұлт',tag:'Босаңсу',desc:'Кішкентай демалыс! Үш жайлы әрекетті таңдап көр.',note:'Жаттығуды әрқашан баланың қалауы мен жайлылығына қарай тоқтатуға болады.',type:'relax'},
  {id:'voice',title:'Дауысты гүлдер',tag:'Дауыс',desc:'Гүлдерге көмектес: олардағы жылы сөздерді бір-бірден аш.',note:'Сөздерді айту міндетті емес. Дауысты қолдану тапсырмаларын маман жеке таңдай алады.',type:'voice'}
 ]},
 train:{title:'Ырғақты пойыз',subtitle:'Ырғақ · Қарқын · Сөйлеудің бірқалыптылығы',desc:'Көңілді пойызға отырып, сөздер мен сөйлемдерді жина!',icon:'🚂',bg:'train_bg',color:'#e5f3ff',steps:[
  {id:'rhythm',title:'Пойыздың ырғағы',tag:'Қарқын мен ырғақ',desc:'Пойыздың төрт шамын ретімен жақ. Әр шамды қалаған уақытыңда бас.',note:'Мұнда жылдамдық жарысы жоқ. Баланың өзіне жайлы қарқын маңызды.',type:'rhythm'},
  {id:'syllables',title:'Буындарды біріктір',tag:'Буын және сөз',desc:'Вагондарды ретімен жинап, «Балапан» сөзін құрастыр.',note:'Бала қаласа, сөзді ересек адаммен бірге өз ырғағында айта алады.',type:'syllables'},
  {id:'sentence',title:'Сөйлем құрастыр',tag:'Бірқалыпты сөйлеу',desc:'Сөздерді ретімен таңдап, Балапанның сөйлемін құрастыр.',note:'Сөйлемді қайталау міндетті емес. Сөздерді асықпай айтуға уақыт беріңіз.',type:'sentence'}
 ]},
 city:{title:'Достар қаласы',subtitle:'Сөздік қор · Әңгіме · Қарым-қатынас',desc:'Дүкенге кір, досыңмен таныс, қызықты оқиға құрастыр.',icon:'🏡',bg:'city_bg',color:'#fff0dc',steps:[
  {id:'shop',title:'Дүкендегі кездесу',tag:'Сөздік қор',desc:'Дүкенші Балапанға алма алуға көмектесуді сұрады. Алманы тауып бер.',note:'Мүмкіндік болса, «Маған алма беріңізші» деген тіркесті бірге айтып көріңіздер.',type:'shop'},
  {id:'dialog',title:'Қоянмен сөйлес',tag:'Қарым-қатынас',desc:'Қоян сені көргеніне қуанышты! Оған жылы сөздер айтатын батырмаларды таңда.',note:'Сөйлеу кезінде баланы бөлмеңіз және асықтырмаңыз. Таңдау арқылы жауап беру де жарайды.',type:'dialog'},
  {id:'story',title:'Оқиғаны ретте',tag:'Байланыстырып сөйлеу',desc:'Үш суретті ретімен орналастырып, шағын оқиға құрастыр.',note:'Бала қаласа, оқиғаны өзі айтады немесе суреттерді көрсетіп береді.',type:'story'},
  {id:'together',title:'Бірге ойнайық',tag:'Қолдау және бірлескен ойын',desc:'Өз көңіл-күйіңді таңдап, достарыңмен жылы сөз бөліс.',note:'Бұл тапсырманы бала мен ересек адам кезектесіп жасай алады. Негізгі мақсат — жағымды қарым-қатынас.',type:'together'}
 ]}
};
const chapterOrder=['garden','train','city'];
const totalTasks=chapterOrder.reduce((n,k)=>n+chapters[k].steps.length,0);
const initSaved=()=>({done:{garden:[],train:[],city:[]},reduce:false});
function loadSaved(){try{let raw=JSON.parse(localStorage.getItem(STORE)||'null');if(!raw || !raw.done)return initSaved();let r=initSaved();for(const k of chapterOrder)r.done[k]=Array.isArray(raw.done[k])?raw.done[k].filter(x=>Number.isInteger(x)&&x>=0&&x<chapters[k].steps.length):[];r.reduce=!!raw.reduce;return r}catch{return initSaved()}}
let saved=loadSaved();
let ui={page:'home',area:null,index:0,task:{},resetAsk:false};
function persist(){try{localStorage.setItem(STORE,JSON.stringify(saved))}catch(e){/* Can still play privately */}}
function doneCount(k){return saved.done[k].length}
function completed(k){return doneCount(k)===chapters[k].steps.length}
function countChapters(){return chapterOrder.filter(completed).length}
function countTasks(){return chapterOrder.reduce((n,k)=>n+doneCount(k),0)}
function progress(k){return Math.round(doneCount(k)/chapters[k].steps.length*100)}
function pill(icon,title){return `<span class="tag">${icon} ${title}</span>`}
function home(){return `<section class="view">
 <div class="home-hero">
  <div class="hero-text">
   ${pill('✨','Қазақша интерактивті ойын')}
   <h1>Сөйле, <em>балапан!</em></h1>
   <p>Балапан сені сиқырлы саяхатқа шақырады! Үш қызықты әлемде ойна, достармен таныс, сөздер құрастыр. Мұнда әркім өз ырғағымен ойнайды.</p>
   <div class="button-row"><button class="badge-art-button" data-action="map" aria-label="Саяхатты бастау">${img('ui_start','','Бастау')}</button><button class="secondary-btn" data-action="enter" data-area="${chapterOrder[0]}">🌸 Бірінші әлем</button></div>
   <div class="hero-tags"><span>🗺 3 сиқырлы әлем</span><span>⭐ ${totalTasks} шағын тапсырма</span><span>💚 Асықпай ойна</span></div>
  </div>
  <div class="hero-image"><img class="hero-world" src="${A('garden_bg')}" alt=""/><span class="hero-spark" aria-hidden="true">✦</span><img class="hero-mascot" src="${A('mascot')}" alt="Көк орамал таққан сары балапан"/><span class="floating-label label-top">👋 Сәлем, досым!</span><span class="floating-label label-bottom">⭐ Кеттік!</span></div>
 </div>
 <div class="section-head"><div><span class="eyebrow">Ойын әлемдері</span><h2>Қайда саяхаттаймыз?</h2></div><p>Қалаған әлемді таңдай аласың</p></div>
 <div class="level-grid">${chapterOrder.map(levelCard).join('')}</div>
 </section>`}
function levelCard(k){let o=chapters[k];return `<button type="button" data-action="enter" data-area="${k}" class="level-card" aria-label="${o.title}: ойынды ашу"><div class="card-art"><img src="${A(o.bg)}" alt="${o.title} әлемінің суреті"/><span class="card-icon">${o.icon}</span></div><div class="card-content"><span class="eyebrow">${o.steps.length} тапсырма</span><h3>${o.title}</h3><p>${o.desc}</p><div class="card-foot"><span>${completed(k)?'✅ Аяқталды':'Ойнау →'}</span><span class="meter"><span style="width:${progress(k)}%"></span></span></div></div></button>`}
function mapView(){return `<section class="view"><div class="map-header"><div><span class="eyebrow">Балапанның әлемі</span><h1>Саяхат картасы 🗺️</h1><p>Картадағы бір жерді таңда. Барлық әлем әрқашан ашық!</p></div><button class="secondary-btn" data-action="home">← Басты бет</button></div>
<div class="map-frame"><img src="${A('map')}" alt="Үш локациясы бар ойын картасы: сиқырлы бақ, ырғақты пойыз және достар қаласы"/>
 ${chapterOrder.map(k=>{let target={garden:'target-garden',train:'target-train',city:'target-city'}[k];return `<button class="map-target ${target}" data-action="enter" data-area="${k}"><span>${chapters[k].icon}</span><span>${chapters[k].title}</span>${completed(k)?'<span class="check">✓</span>':''}</button>`}).join('')}
</div>
<div class="map-info">${chapterOrder.map(k=>{let o=chapters[k];return `<button data-action="enter" data-area="${k}"><span class="map-symbol">${o.icon}</span><span><strong>${o.title}</strong><small>${doneCount(k)}/${o.steps.length} тапсырма ${completed(k)?'· ⭐ Аяқталды':''}</small></span></button>`}).join('')}</div>
<div class="map-note">💛 Балаға жауап беру үшін уақыт беріңіз. Ойында сөйлеудегі кідірістерге баға берілмейді — әр қадам еркін әрі қолдаушы түрде өтеді.</div>
</section>`}
function enterArea(k,index){if(!chapters[k])return;ui.area=k;ui.page='play';let first=chapters[k].steps.findIndex((_,i)=>!saved.done[k].includes(i));ui.index=Number.isInteger(index)?index:Math.max(first,0);if(first===-1 && index==null){ui.page='areaDone'}ui.task={};navigateRender()}
function isCurrentComplete(){return saved.done[ui.area]?.includes(ui.index) && ui.task.finished}
function finishCurrent(){let arr=saved.done[ui.area];if(!arr.includes(ui.index))arr.push(ui.index);ui.task.finished=true;ui.task.tip='';persist();render()}
function goNext(){let o=chapters[ui.area];if(ui.index<o.steps.length-1){ui.index++;ui.task={};navigateRender()}else{ui.page='areaDone';ui.task={};navigateRender()}}
function displayProgressDots(){let tasks=chapters[ui.area].steps;return `<div class="progress-dots">${tasks.map((_,i)=>`<i class="${i<=ui.index?'on':''}"></i>`).join('')}</div>`}
function play(){let o=chapters[ui.area],t=o.steps[ui.index];return `<section class="view"><div class="game-heading"><div><span class="eyebrow">${o.icon} ${o.title}</span><h1>${t.title}</h1><p>${t.tag} · Тапсырма ${ui.index+1} / ${o.steps.length}</p></div><div class="game-tools"><div class="pill-progress">⭐ ${doneCount(ui.area)}/${o.steps.length}</div><button class="secondary-btn" data-action="map">← Карта</button></div></div>
<div class="game-layout"><div class="world-board ${ui.area}"><img class="world-bg" src="${A(o.bg)}" alt="${o.title} ойын сахнасы"/><span class="world-tag">${o.icon} ${o.title}</span>${boardVisual(t)}<div class="board-bottom">💚 Өз ырғағыңмен ойна!</div></div>
<div class="lesson-panel"><div class="step-counter"><span>${t.tag}</span>${displayProgressDots()}</div><h2>${t.title}</h2><p class="lesson-description">${t.desc}</p>${activity(t)}<div class="teacher-note"><span aria-hidden="true">💛</span><span><strong>Бірге ойнауға болады.</strong> ${t.note}</span></div><div class="lesson-actions">${ui.task.finished?`<div class="status-check">✅ Жарайсың! Келесі қызыққа дайынсың ба?</div>${ui.index===o.steps.length-1?'<button class="primary-btn" data-action="next">⭐ Әлемді аяқтау</button>':'<button class="badge-art-button" data-action="next" aria-label="Келесі тапсырма">'+img('ui_next','','Келесі')+'</button>'}`:actionButton(t)}<p class="small-hint">Бұл ойында жауапты асықтыратын уақыт өлшегіш жоқ.</p></div></div></div>
</section>`}
function img(name,cl,alt=''){return `<img class="${cl||''}" src="${A(name)}" alt="${alt}"/>`}
function boardVisual(t){let mode=t.type;let bal=img('mascot','scene-character with-scarf','Балапан');let quote={breeze:'Көбелек, ұша ғой! 🦋',mirror:'Айнаның сыры қандай?',relax:'Бірге тынығайық ☁️',voice:'Жылы сөздер қандай әдемі!',rhythm:'Тоқтамай, асықпай!',syllables:'Ба — ла — пан',sentence:'Мен баққа барамын',shop:'Сәлем! Не аласың?',dialog:'Сәлем, досым!',story:'Бір күні...',together:'Бәріміз доспыз!'}[mode]||'';
 let bubble=`<div class="scene-bubble">${quote}</div>`;
 if(mode==='breeze')return `${bal}${img('item_kobelek','scene-butterfly')}${img('item_gul','scene-flower')}${bubble.replace(quote,'Әдемі көбелек! 🦋')}`.replace('class="scene-butterfly"',`class="scene-butterfly" style="left:${20+Math.min(ui.task.count||0,3)*20}%;top:${22+((ui.task.count||0)%2)*5}%"`);
 if(mode==='mirror')return `${bal}${img('mirror_large','scene-mirror','Сиқырлы айна')}${bubble}`;
 if(mode==='relax')return `${bal}${img('item_bult','scene-cloud')}${bubble}`;
 if(mode==='voice')return `${bal}${img('item_gul','scene-flower')}${img('item_bult','scene-cloud')}${bubble}`;
 if(['rhythm','syllables','sentence'].includes(mode)){let steps=mode==='rhythm'?4:3;let n=mode==='rhythm'?(ui.task.count||0):(ui.task.words||[]).length;return `${img('mascot_simple','scene-character','Балапан')}${img('train','scene-train','Музыкалық пойыз').replace('class="scene-train"',`class="scene-train" style="transform:translateX(${n*3}%)"`)}${bubble}`;}
 if(mode==='shop')return `${img('mascot_simple','scene-character')}${img('shopkeeper','scene-other','Дүкенші')}${(ui.task.stage||0)>0?`<div class="scene-items">${img('item_alma','','Алма')}</div>`:''}${bubble}`;
 if(mode==='dialog')return `${bal}${img('rabbit','scene-other','Қоян')}${bubble}`;
 if(mode==='story')return `${bal}${img('aibek','scene-other','Айбек')}${bubble}`;
 if(mode==='together')return `${img('aruna','scene-character','Аруна')}${img('aibek','scene-other','Айбек')}${bubble}`;
 return `${bal}${bubble}`;
}
function buttonChoice(id,label,selected=false,extra=''){return `<button class="option ${selected?'selected':''}" data-action="choice" data-value="${id}" ${extra}>${label}</button>`}
function pickedActivity(title,values,arr){let picked=ui.task.picked||[];return `<div class="activity"><p class="activity-label">${title}</p><div class="activity-grid">${values.map(v=>buttonChoice(v.id,v.label,picked.includes(v.id),picked.includes(v.id)?'disabled':'' )).join('')}</div><div class="button-tip">${picked.length}/${arr} таңдалды ${ui.task.tip||''}</div></div>`}
function activity(t){let task=ui.task;
 switch(t.type){
 case 'breeze':return `<div class="activity"><p class="activity-label">Көбелекке үш рет көмектес:</p><div class="count-bubbles">${[1,2,3].map(n=>`<span class="${(task.count||0)>=n?'on':''}">${(task.count||0)>=n?'✓':'✦'}</span>`).join('')}</div><div class="single-choice-text">🦋 Көбелек өз жолымен, ал сен өзіңе жайлы қарқынмен қозғаласың.</div></div>`;
 case 'mirror':return pickedActivity('Әріптерді аш:',[{id:'a',label:'А'},{id:'o',label:'О'},{id:'u',label:'У'}].map(x=>({...x,label:`<span style="font-size:37px">${x.label}</span>`})),3);
 case 'relax':return pickedActivity('Кішкентай демалыс:',[{id:'shoulders',label:'🙆<small>Иықты босат</small>'},{id:'face',label:'😊<small>Жүзіңді босат</small>'},{id:'pause',label:'☁️<small>Сәл тынық</small>'}],3);
 case 'voice':return pickedActivity('Жылы сөздерді таңда:',[{id:'hi',label:'👋<small>Сәлем!</small>'},{id:'thanks',label:'💛<small>Рақмет!</small>'},{id:'yay',label:'🌟<small>Жарайсың!</small>'}],3);
 case 'rhythm':return `<div class="activity"><p class="activity-label">Шамдарды ретімен жақ:</p><div class="count-bubbles">${[1,2,3,4].map(n=>`<span class="${(task.count||0)>=n?'on':''}">${(task.count||0)>=n?'✓':n}</span>`).join('')}</div><div class="tap-sequence">${[1,2,3,4].map(n=>`<span class="${(task.count||0)>=n?'on':''}"></span>`).join('')}</div><div class="single-choice-text">🚂 Пойыз асықпай жүреді. Өз қарқыныңды таңда.</div></div>`;
 case 'syllables':return wordActivity(['Ба','ла','пан'],['пан','Ба','ла'],'Балапан');
 case 'sentence':return wordActivity(['Мен','баққа','барамын'],['барамын','Мен','баққа'],'Мен баққа барамын');
 case 'shop':return `<div class="activity"><p class="activity-label">${(task.stage||0)===0?'Қай зат керек?':'Алма табылды!'}</p><div class="activity-grid">${[{id:'alma',name:'Алма',img:'item_alma'},{id:'banan',name:'Банан',img:'item_banan'},{id:'shyryn',name:'Шырын',img:'item_shyryn'}].map(i=>`<button class="option ${task.stage===1&&i.id==='alma'?'selected':''}" data-action="choice" data-value="${i.id}" ${task.stage===1?'disabled':''}>${img(i.img,'',i.name)}<small>${i.name}</small></button>`).join('')}</div>${task.stage===1?'<div class="single-choice-text" style="margin-top:14px">💬 «Маған алма беріңізші».<br/> Дүкенші: «Міне, ал!»</div>':''}<div class="button-tip">${task.tip||''}</div></div>`;
 case 'dialog':return `<div class="activity"><p class="activity-label">${(task.count||0)===0?'Қоянмен амандасайық:':'Қоянға жауап берейік:'}</p><div class="activity-grid two">${((task.count||0)===0?[['hi','👋 Сәлем!'],['hello','🌷 Қайырлы күн!']]:[['play',img('item_dop','','Доп')+'<small>Бірге ойнайық!</small>'],['good',img('item_kitap','','Кітап')+'<small>Кітап оқиық!</small>']]).map(([id,label])=>buttonChoice(id,label)).join('')}</div><div class="single-choice-text" style="margin-top:16px">${task.count===1?'🐰 «Сәлем! Мен сені көргеніме қуаныштымын!»':'🐰 «Сәлем, досым!»'}</div></div>`;
 case 'story':return `<div class="activity"><p class="activity-label">Оқиға суреттерін ретімен таңда:</p>${wordDisplay(['Дүкенге бардым','Алма алдым','Досыма бердім'])}<div class="activity-grid">${[{id:'2',label:'2',img:'item_alma',t:'Алма алдым'},{id:'3',label:'3',img:'item_syilyq',t:'Досыма бердім'},{id:'1',label:'1',img:'city_bg',t:'Дүкенге бардым'}].map(i=>`<button class="option story ${(task.words||[]).includes(i.id)?'selected':''}" data-action="choice" data-value="${i.id}" ${(task.words||[]).includes(i.id)?'disabled':''}>${img(i.img,'',i.t)}<small>${i.t}</small></button>`).join('')}</div><div class="button-tip">${task.tip||''}</div></div>`;
 case 'together':return `<div class="activity"><p class="activity-label">Көңіл-күйің қандай?</p><div class="activity-grid">${[{id:'happy',name:'Қуанышты',img:'emotion_1'},{id:'calm',name:'Сәлемдесу',img:'emotion_2'},{id:'thought',name:'Ойлану',img:'emotion_3'},{id:'surprised',name:'Таңғалу',img:'emotion_4'},{id:'support',name:'Қолдау',img:'emotion_5'}].map(i=>`<button class="option ${task.mood===i.id?'selected':''}" data-action="choice" data-value="${i.id}" ${task.mood?'disabled':''}>${img(i.img,'',i.name)}<small>${i.name}</small></button>`).join('')}</div>${task.mood?`<div class="single-choice-text" style="margin-top:16px">💚 Сенің сезімің маңызды!<br/>Енді бірге жылы сөз айтайық.</div>`:''}</div>`;
 default:return '';
 }
}
function wordDisplay(names){let n=ui.task.words||[];return `<div class="choice-display">${n.length?n.map(x=>`<span class="choice-chip">${names[Number(x)-1]||x}</span>`).join(''):'<span class="choice-placeholder">Таңдалған сөздер осында пайда болады...</span>'}</div>`}
function wordActivity(expected,shuffled,full){let n=ui.task.words||[];return `<div class="activity"><p class="activity-label">${full}:</p><div class="choice-display">${n.length?n.map(x=>`<span class="choice-chip">${x}</span>`).join(''):'<span class="choice-placeholder">Сөздер осы жерге жиналады...</span>'}</div><div class="activity-grid">${shuffled.map(w=>buttonChoice(w,`<span style="font-size:20px">${w}</span>`,n.includes(w),n.includes(w)?'disabled':'')).join('')}</div><div class="button-tip">${ui.task.tip||''}</div>${n.length>0?`<button class="soft-btn" style="width:100%;margin-top:8px;min-height:43px" data-action="clear">↶ Қайта жинау</button>`:''}</div>`}
function actionButton(t){if(t.type==='breeze')return `<button class="primary-btn" data-action="step-action">🦋 Көбелекті ұшыр</button>`;
 if(t.type==='rhythm')return `<button class="primary-btn" data-action="step-action">🚂 Келесі шам</button>`;
 if(t.type==='shop'&&ui.task.stage===1)return `<button class="primary-btn" data-action="step-action">💛 Рақмет айту</button>`;
 if(t.type==='together'&&ui.task.mood)return `<button class="primary-btn" data-action="step-action">🤝 Бірге ойнайық!</button>`;
 return `<div class="activity-card-note">👆 Жоғарыдағы суреттерді немесе батырмаларды таңда.</div>`;
}
function areaDone(){let k=ui.area,o=chapters[k];let isAll=chapterOrder.every(completed);let next=chapterOrder.find(x=>!completed(x));return `<section class="view completed-area"><div><span class="mission-badge">⭐ Жаңа жетістік!</span><h1>${isAll?'Саяхат аяқталды!':'Тамаша, балапан!'}</h1><p>${isAll?'Сен барлық үш әлемді араладың. Ең маңыздысы — сен қызығып ойнадың және өз ойыңды еркін білдірдің.':'«'+o.title+'» әлеміндегі барлық тапсырма орындалды. Ешқайда асықпай, өз ырғағыңмен алға жылжыдың!'}</p><div class="finished-tasks"><span>⭐ ${countChapters()}/3 әлем</span><span>🌟 ${countTasks()}/${totalTasks} тапсырма</span></div><div class="end-buttons"><button class="primary-btn" data-action="${next?'enter':'map'}" ${next?'data-area="'+next+'"':''}>${next?'Келесі әлем →':'🗺 Картаны ашу'}</button><button class="secondary-btn" data-action="map">Әлем картасы</button></div></div><div class="complete-art">${img('mascot','mascot-done','Қуанышты балапан')}${img('ui_star','complete-star')}${img('ui_praise','complete-praise')}</div></section>`}
function settings(){return `<section class="view settings-screen"><div class="eyebrow">Ойын параметрлері</div><h1>Параметрлер ⚙️</h1><p>Ойын жайлы әрі түсінікті болуы үшін бірнеше баптауды таңдауға болады.</p><div class="settings-line"><span><strong>Анимацияларды азайту</strong><small>Қозғалыс көп болса, оны азайт</small></span><button class="toggle ${saved.reduce?'on':''}" role="switch" aria-checked="${saved.reduce}" data-action="reduce" aria-label="Анимацияларды азайту"></button></div><div class="settings-line"><span><strong>Жетістіктер</strong><small>Өткен әлемдер: ${countChapters()}/3 · Тапсырмалар: ${countTasks()}/${totalTasks}</small></span><span style="font-size:28px">⭐</span></div><div class="settings-line"><span><strong>Ойын прогресін тазалау</strong><small>Барлық орындалған тапсырмаларды қайта бастау</small></span><button class="pink-btn" data-action="reset-ask">Қайта бастау</button></div>${ui.resetAsk?`<div class="activity-card-note" style="margin-top:16px">Барлық жинаған жұлдыздар өшеді. Сенімдісің бе?<div class="button-row" style="margin-top:12px"><button class="pink-btn" data-action="reset-confirm">Иә, тазалау</button><button class="secondary-btn" data-action="reset-cancel">Жоқ</button></div></div>`:''}<div class="settings-buttons"><button class="primary-btn" data-action="map">Картаға оралу →</button></div><p class="footer-note">Микрофон, жеке аккаунт және интернетке қосылу қажет емес. Жетістіктер тек осы браузерде сақталады.</p></section>`}
function render(){document.body.classList.toggle('reduce-motion',saved.reduce);$('#global-counter').innerHTML=`<span>⭐</span><strong>${countChapters()}/3</strong>`;$('#nav-home').classList.toggle('is-active',ui.page==='home');$('#nav-map').classList.toggle('is-active',ui.page==='map');let s=ui.page==='home'?home():ui.page==='map'?mapView():ui.page==='play'?play():ui.page==='areaDone'?areaDone():settings();app.innerHTML=s}
function navigateRender(){render();window.scrollTo({top:0,behavior:'instant'})}
function choose(value){let t=chapters[ui.area]?.steps[ui.index];if(!t || ui.task.finished)return;let task=ui.task;task.tip='';
 switch(t.type){
 case 'mirror':case 'relax':case 'voice':{
 task.picked=task.picked||[];if(!task.picked.includes(value))task.picked.push(value);if(task.picked.length>=3){finishCurrent()}else render();break;}
 case 'syllables':case 'sentence':{
 let seq=t.type==='syllables'?['Ба','ла','пан']:['Мен','баққа','барамын'];task.words=task.words||[];
 if(value===seq[task.words.length]){task.words.push(value);if(task.words.length===seq.length)finishCurrent();else render()}else{task.tip='Келесі бөлікті асықпай таңда 🌼';render()}
 break;}
 case 'shop':{if(value==='alma'){task.stage=1;render()}else{task.tip='Балапан алма іздеп тұр 🍎';render()}break;}
 case 'dialog':{task.count=(task.count||0)+1;if(task.count>=2)finishCurrent();else render();break;}
 case 'story':{let seq=['1','2','3'];task.words=task.words||[];if(value===seq[task.words.length]){task.words.push(value);if(task.words.length===3)finishCurrent();else render()}else{task.tip='Алдымен не болғанын ойланып көр 🌷';render()}break;}
 case 'together':{task.mood=value;render();break;}
 }
}
function handleClick(e){const btn=e.target.closest('[data-action]');if(!btn||btn.disabled)return;let action=btn.dataset.action;
 switch(action){
 case 'home':ui.page='home';ui.task={};navigateRender();break;
 case 'map':ui.page='map';ui.task={};navigateRender();break;
 case 'settings':ui.page='settings';ui.resetAsk=false;navigateRender();break;
 case 'enter':enterArea(btn.dataset.area);break;
 case 'next':if(ui.task.finished)goNext();break;
 case 'choice':choose(btn.dataset.value);break;
 case 'step-action':{
 let t=chapters[ui.area].steps[ui.index];if(t.type==='breeze'){ui.task.count=(ui.task.count||0)+1;if(ui.task.count>=3)finishCurrent();else render()}
 else if(t.type==='rhythm'){ui.task.count=(ui.task.count||0)+1;if(ui.task.count>=4)finishCurrent();else render()}
 else if(t.type==='shop'&&ui.task.stage===1)finishCurrent();
 else if(t.type==='together'&&ui.task.mood)finishCurrent();break;}
 case 'clear':ui.task.words=[];ui.task.tip='';render();break;
 case 'reduce':saved.reduce=!saved.reduce;persist();render();break;
 case 'reset-ask':ui.resetAsk=true;render();break;
 case 'reset-cancel':ui.resetAsk=false;render();break;
 case 'reset-confirm':{let r=initSaved();r.reduce=saved.reduce;saved=r;persist();ui.resetAsk=false;ui.page='home';ui.area=null;ui.index=0;ui.task={};navigateRender();break;}
 case 'replay':saved.done[ui.area]=[];persist();enterArea(ui.area,0);break;
 }
}
document.addEventListener('click',handleClick);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&(ui.page==='play'||ui.page==='areaDone')){ui.page='map';navigateRender()}});
render();
})();
