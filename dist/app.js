const NOTES=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
const RIFF_SLIDE_SECONDS=.06;
const CHROMATIC=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
const OPEN=['E','B','G','D','A','E'];
const OPEN_SEMITONES=[4,11,7,2,9,4];
const TRIADS={major:{label:'major',intervals:[0,4,7],formula:['1','3','5']},minor:{label:'minor',intervals:[0,3,7],formula:['1','♭3','5']},diminished:{label:'diminished',intervals:[0,3,6],formula:['1','♭3','♭5']}};
const CHORD_TYPES={major:{label:'major',intervals:[0,4,7],formula:['1','3','5']},minor:{label:'minor',intervals:[0,3,7],formula:['1','♭3','5']},diminished:{label:'diminished',intervals:[0,3,6],formula:['1','♭3','♭5']},'7':{label:'7',intervals:[0,4,7,10],formula:['1','3','5','♭7']},maj7:{label:'major 7',intervals:[0,4,7,11],formula:['1','3','5','7']},min7:{label:'minor 7',intervals:[0,3,7,10],formula:['1','♭3','5','♭7']}};
const CHORD_USES={major:'Use it for a clear home chord, a confident ending, or the I, IV and V chords in a major key.',minor:'Use it as a reflective home chord, or as ii, iii and vi to bring contrast inside a major key.','7':'Use it as V7 when you want a strong pull into the next chord; it is also central to blues and rock.',maj7:'Use it for a settled but luminous tonic in jazz, soul and dreamier pop.',min7:'Use it for mellow minor harmony, funk and neo-soul, or as ii in a jazz ii–V–I.',diminished:'Use it as a passing chord between stable chords, or when you want suspense that resolves by a fret.'};
const INTERVALS=[
  {symbol:'1',name:'Unison',ratio:'1:1',tension:4,description:'The same pitch twice. The frequencies align completely, so the two notes fuse into one centre.'},
  {symbol:'♭2',name:'Minor second',ratio:'16:15',tension:96,description:'Adjacent frets rub strongly because their frequencies are very close. It creates urgency, bite and an immediate need to move.'},
  {symbol:'2',name:'Major second',ratio:'9:8',tension:66,description:'A whole-step gap is less rough than a minor second but still feels mobile. It is common in melodies and suspended chords.'},
  {symbol:'♭3',name:'Minor third',ratio:'6:5',tension:34,description:'This is the colour-defining note in a minor chord. Against the root it sounds dark, inward or plaintive without being harsh.'},
  {symbol:'3',name:'Major third',ratio:'5:4',tension:27,description:'This is the colour-defining note in a major chord. Four semitones above the root gives the triad its bright, open identity.'},
  {symbol:'4',name:'Perfect fourth',ratio:'4:3',tension:43,description:'A strong, simple relationship. It sounds stable on its own, but above a bass root it can feel suspended because it sits one fret above the third.'},
  {symbol:'♭5',name:'Tritone',ratio:'45:32',tension:92,description:'Six semitones split the octave exactly in half. The symmetry makes the tonal direction ambiguous, creating the classic pull inside dominant and diminished chords.'},
  {symbol:'5',name:'Perfect fifth',ratio:'3:2',tension:10,description:'After the octave, this is the strongest consonance. Its simple frequency relationship reinforces the root without deciding major or minor.'},
  {symbol:'♭6',name:'Minor sixth',ratio:'8:5',tension:53,description:'A wide, expressive interval and the inversion of a major third. It can sound dramatic or yearning depending on the bass and voicing.'},
  {symbol:'6',name:'Major sixth',ratio:'5:3',tension:31,description:'Warm and open. It is the inversion of a minor third and often softens a major chord into a more spacious colour.'},
  {symbol:'♭7',name:'Minor seventh',ratio:'9:5',tension:58,description:'Wide but unresolved. Added to a major triad it creates the dominant seventh sound, whose inner tritone strongly points toward the next chord.'},
  {symbol:'7',name:'Major seventh',ratio:'15:8',tension:78,description:'Only one fret below the octave, so it presses upward toward the root. In a major-7 chord that tension feels smooth, luminous and sophisticated.'}
];
const CHORD_REASONS={
  major:{title:'1–3–5 means alternate scale notes.',body:'Count through the major scale and keep every other note: 1, skip 2, take 3, skip 4, take 5. That stacks a major third (4 frets) then a minor third (3 frets).',steps:[['1 · ROOT','Names home','The root is the pitch every other note is measured from.'],['3 · 5:4','Makes it major','The major third is four frets above the root. Its relatively simple wave relationship sounds clear and bright.'],['5 · 3:2','Locks the frame','The perfect fifth strongly reinforces the root. Major and minor chords both share this stable note.']]},
  minor:{title:'The third moves; the frame stays.',body:'A minor triad is still 1–3–5 by scale position, but its third is flattened. Now the stack is 3 frets then 4: the root and fifth stay fixed while one fret changes the mood.',steps:[['1 · ROOT','Names home','The root remains the tonal centre.'],['♭3 · 6:5','Makes it minor','The minor third is three frets above the root. Its darker colour is the chord’s defining change.'],['5 · 3:2','Keeps it grounded','The same perfect fifth gives major and minor chords a shared, stable frame.']]},
  diminished:{title:'Both stacked thirds are small.',body:'A diminished triad stacks two minor thirds: 3 frets + 3 frets. That puts ♭5 only six frets above the root, replacing the stable perfect fifth with a tritone.',steps:[['1 · ROOT','Names home','The root tries to act as the centre.'],['♭3 · 6:5','Starts minor','The flattened third gives the first layer a minor colour.'],['♭5 · 45:32','Removes the anchor','The tritone divides the octave in half. Without a 3:2 fifth, the chord feels suspended and wants to move.']]},
  '7':{title:'The chord contains its own argument.',body:'Start with a major 1–3–5, then add ♭7. The 3 and ♭7 are six frets apart — a tritone — so they pull in opposite directions toward the next chord.',steps:[['1–3–5','Major foundation','The major triad sounds stable on its own.'],['♭7 · 9:5','Opens the top','The flat seventh weakens the sense of arrival and adds bluesy colour.'],['3 ↔ ♭7','Creates direction','This inner tritone usually resolves inward by a fret, making V–I feel inevitable.']]},
  maj7:{title:'Home and longing sound together.',body:'A major 1–3–5 says “arrived”, while 7 sits one fret below the octave root. You hear the settled triad and the upward pull at the same time.',steps:[['1–3–5','Stable foundation','The major triad establishes a clear home.'],['7 · 15:8','Leans upward','The major seventh is one fret below the octave and strongly anticipates it.'],['BOTH','Creates shimmer','Stability underneath delicate tension is the major-7 colour.']]},
  min7:{title:'Minor colour, gentler tension.',body:'Add ♭7 to a minor 1–♭3–5. There is no tritone between the third and seventh, so the chord stays colourful without the dominant seventh’s urgent demand to resolve.',steps:[['1–♭3–5','Minor foundation','The flat third gives the chord its inward colour.'],['♭7 · 9:5','Adds space','The flat seventh broadens the chord without pointing sharply upward.'],['NO TRITONE','Softens the pull','The guide tones do not fight each other, so the sound can rest or keep moving.']]}
};
const MODES=[
  {name:'Ionian',family:'major',intervals:[0,2,4,5,7,9,11],formula:['1','2','3','4','5','6','7'],characteristic:11,characteristicName:'Major seventh',description:'The major scale itself: bright, balanced and strongly resolved.',colour:'The 7 sits one fret below the root, creating a clear upward pull into home.',parentOffset:0},
  {name:'Dorian',family:'minor',intervals:[0,2,3,5,7,9,10],formula:['1','2','♭3','4','5','6','♭7'],characteristic:9,characteristicName:'Natural sixth',description:'A minor sound with lift, motion and a little more light than natural minor.',colour:'The natural 6 separates Dorian from ordinary minor and gives it its hopeful, soulful rise.',parentOffset:10},
  {name:'Phrygian',family:'minor',intervals:[0,1,3,5,7,8,10],formula:['1','♭2','♭3','4','5','♭6','♭7'],characteristic:1,characteristicName:'Flat second',description:'Dark, compressed and immediately tense around the root.',colour:'The ♭2 is only one fret above home. That close rub creates Phrygian’s unmistakable bite.',parentOffset:8},
  {name:'Lydian',family:'major',intervals:[0,2,4,6,7,9,11],formula:['1','2','3','♯4','5','6','7'],characteristic:6,characteristicName:'Sharp fourth',description:'A major sound made weightless, open and slightly otherworldly.',colour:'The ♯4 avoids the ordinary fourth’s pull down to the third and floats toward the fifth instead.',parentOffset:7},
  {name:'Mixolydian',family:'major',intervals:[0,2,4,5,7,9,10],formula:['1','2','3','4','5','6','♭7'],characteristic:10,characteristicName:'Flat seventh',description:'Major without the formal leading tone: earthy, bluesy and built for dominant grooves.',colour:'The ♭7 softens the pull into the octave and creates the sound of a dominant seventh chord.',parentOffset:5},
  {name:'Aeolian',family:'minor',intervals:[0,2,3,5,7,8,10],formula:['1','2','♭3','4','5','♭6','♭7'],characteristic:8,characteristicName:'Flat sixth',description:'The natural minor scale: dark, familiar and emotionally direct.',colour:'The ♭6 deepens the minor colour and often falls to the fifth in a strong, dramatic gesture.',parentOffset:3},
  {name:'Locrian',family:'diminished',intervals:[0,1,3,5,6,8,10],formula:['1','♭2','♭3','4','♭5','♭6','♭7'],characteristic:6,characteristicName:'Flat fifth',description:'Unstable by design: its home chord is diminished, so even the tonic feels unresolved.',colour:'The ♭5 removes the root’s stable perfect fifth. Home has tension built into its frame.',parentOffset:1}
];
const SAMPLE_FILES=['audio/high-e.ogg','audio/b.ogg','audio/g.ogg','audio/d.ogg','audio/a.ogg','audio/low-e.ogg'];
const STRING_MIDI=[64,59,55,50,45,40];
let target='C', view='all', traceConnections=true, learnMemory=false, harmonyQuality='major', chordType='major', selectedInterval=4, selectedMode=0, circleDirection='fifths', audioEngine=null, samplePromise=null, progressionTimers=[], modeTimers=[], formulaTimers=[], startedAt=null, timerId=null, misses=0, found=new Set();

const enharmonicIndex={'D♭':1,'D♯':3,'G♭':6,'G♯':8,'A♯':10};
const idx=n=>enharmonicIndex[n] ?? CHROMATIC.indexOf(n);
const noteAt=(stringIndex,fret)=>CHROMATIC[(OPEN_SEMITONES[stringIndex]+fret)%12];
const keyFor=(s,f)=>`${s}-${f}`;
const targetCells=()=>{const cells=[];for(let s=0;s<6;s++)for(let f=0;f<=12;f++)if(noteAt(s,f)===target)cells.push(keyFor(s,f));return cells};

function buildPicker(){
  const picker=document.querySelector('#notePicker');
  picker.innerHTML=NOTES.map(n=>`<button class="note-btn ${n===target?'active':''}" data-pick="${n}" aria-pressed="${n===target}">${n}</button>`).join('');
  picker.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>setTarget(b.dataset.pick)));
}

function buildBoard(el,quiz=false){
  el.innerHTML='';
  for(let s=0;s<6;s++){
    const label=document.createElement('button');label.className='cell';label.type='button';label.dataset.string=s;label.dataset.fret=0;label.innerHTML=`<span class="string-letter">${OPEN[s]}</span>`;
    label.setAttribute('aria-label',`${OPEN[s]} string, open ${OPEN[s]}`);
    const openMatch=OPEN[s]===target;
    if(openMatch){label.dataset.target='true';label.classList.add('open-target');label.innerHTML=`<span class="note-dot anchor">${target}</span>`;if(!quiz)label.addEventListener('click',()=>learnMemory?memoryGuess(label,true):pluck(s,0,label));else label.addEventListener('click',()=>guess(label,true))}
    else if(quiz)label.addEventListener('click',()=>guess(label,false));
    else if(!learnMemory)label.tabIndex=-1;else label.addEventListener('click',()=>memoryGuess(label,false));
    el.append(label);
    for(let f=1;f<=12;f++){
      const cell=document.createElement('button');
      cell.className='cell';cell.type='button';cell.dataset.string=s;cell.dataset.fret=f;
      cell.setAttribute('aria-label',`${OPEN[s]} string, fret ${f}, ${noteAt(s,f)}`);
      if([3,5,7,9,12].includes(f))cell.classList.add('marker');
      const match=noteAt(s,f)===target;
      if(match){cell.dataset.target='true';const dot=document.createElement('span');dot.className='note-dot';if(s===0||s===5||f===12)dot.classList.add('anchor');dot.textContent=target;cell.append(dot)}
      else{const num=document.createElement('span');num.className='fret-num';num.textContent=s===0?f:'';cell.append(num)}
      if(quiz)cell.addEventListener('click',()=>guess(cell,match));
      else if(match)cell.addEventListener('click',()=>learnMemory?memoryGuess(cell,true):pluck(s,f,cell));
      else if(learnMemory)cell.addEventListener('click',()=>memoryGuess(cell,false));else cell.tabIndex=-1;
      el.append(cell);
    }
  }
  el.classList.toggle('anchor-hidden',view==='anchors');
  el.classList.toggle('connections-off',!traceConnections);
  el.classList.toggle('memory-mode',learnMemory&&!quiz);
  if(!quiz)requestAnimationFrame(()=>drawConnections(el));
}

function memoryGuess(cell,match){
  if(match){cell.classList.add('memory-found');pluck(+cell.dataset.string,+cell.dataset.fret,cell)}
  else{cell.classList.remove('memory-wrong');void cell.offsetWidth;cell.classList.add('memory-wrong');setTimeout(()=>cell.classList.remove('memory-wrong'),420)}
}

function drawConnections(board){
  board.querySelector('.connection-layer')?.remove();
  const targets=[...board.querySelectorAll('[data-target="true"]')];if(targets.length<2)return;
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.classList.add('connection-layer');
  const w=board.clientWidth,h=board.clientHeight;svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
  const points=targets.map(el=>{const s=+el.dataset.string,f=+el.dataset.fret;return{x:el.offsetLeft+el.offsetWidth/2,y:el.offsetTop+el.offsetHeight/2,midi:[64,59,55,50,45,40][s]+f}});
  const byMidi=new Map();for(const point of points){if(!byMidi.has(point.midi))byMidi.set(point.midi,[]);byMidi.get(point.midi).push(point)}const groups=[...byMidi.entries()].sort((a,b)=>a[0]-b[0]);let routeIndex=0;
  const addRoute=(a,b,kind)=>{const path=document.createElementNS('http://www.w3.org/2000/svg','path'),midY=(a.y+b.y)/2;path.classList.add('connection-path',kind);path.style.animationDelay=`${routeIndex++*.13}s`;path.setAttribute('d',`M ${a.x} ${a.y} V ${midY} H ${b.x} V ${b.y}`);svg.append(path);return{x:(a.x+b.x)/2,y:midY}};
  for(const [,group] of groups){const ordered=group.slice().sort((a,b)=>a.y-b.y);for(let i=0;i<ordered.length-1;i++)addRoute(ordered[i],ordered[i+1],'unison-route')}
  for(let i=0;i<groups.length-1;i++){
    const lower=groups[i][1],upper=groups[i+1][1];let best={d:Infinity};for(const a of lower)for(const b of upper){const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<best.d)best={a,b,d}}
    const at=addRoute(best.a,best.b,'octave-route'),label=document.createElementNS('http://www.w3.org/2000/svg','text');label.classList.add('route-label');label.setAttribute('x',at.x);label.setAttribute('y',at.y-7);label.textContent='+12';svg.append(label);
  }
  board.append(svg);
}

function setTarget(note){
  clearProgressionAnimation();
  target=CHROMATIC[idx(note)];document.querySelectorAll('[data-note]').forEach(el=>el.textContent=target);document.querySelector('#heroNote').textContent=target;
  buildPicker();buildBoard(document.querySelector('#learnBoard'));resetQuiz();
  const positionCount=targetCells().length;
  document.querySelector('#shapeStrip').innerHTML=`<span class="shape-chip"><i></i>${positionCount} positions</span><span class="shape-chip"><i></i>6 strings</span><span class="shape-chip"><i></i>1 repeating pattern</span>`;
  renderTheory();
}

function getAudio(){
  if(audioEngine)return audioEngine;const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return null;const ctx=new AudioCtx(),input=ctx.createGain(),rumble=ctx.createBiquadFilter(),compressor=ctx.createDynamicsCompressor(),master=ctx.createGain();rumble.type='highpass';rumble.frequency.value=48;rumble.Q.value=.55;compressor.threshold.value=-16;compressor.knee.value=12;compressor.ratio.value=2.2;compressor.attack.value=.004;compressor.release.value=.18;master.gain.value=.78;input.connect(rumble).connect(compressor).connect(master).connect(ctx.destination);audioEngine={ctx,input,buffers:[]};return audioEngine;
}

async function fetchSample(file,attempt=0){try{const response=await fetch(file);if(!response.ok)throw new Error(`Could not load ${file}`);return await response.arrayBuffer()}catch(error){if(attempt<2){await new Promise(resolve=>setTimeout(resolve,180*(attempt+1)));return fetchSample(file,attempt+1)}throw error}}
function loadSamples(){
  const engine=getAudio();if(!engine)return Promise.resolve(null);if(engine.buffers.length===6)return Promise.resolve(engine);if(samplePromise)return samplePromise;samplePromise=Promise.all(SAMPLE_FILES.map(async file=>engine.ctx.decodeAudioData(await fetchSample(file)))).then(buffers=>{engine.buffers=buffers;return engine}).catch(error=>{samplePromise=null;console.error(error);return null});return samplePromise;
}

const ELECTRIC_PITCHES=[40,41,45,48,50,52,55,59,61,64,67,71,74,77];
let electricLoad;

function loadElectricSamples(){
  const engine=getAudio();
  if(!engine)return Promise.resolve(null);
  if(engine.electric)return Promise.resolve(engine);
  electricLoad??=Promise.all(ELECTRIC_PITCHES.map(async midi=>{
    const takes=await Promise.all(['01','02'].map(async take=>
      engine.ctx.decodeAudioData(await fetchSample(`audio/electric/${midi}-${take}.mp3`))
    ));
    return {midi,takes,next:0};
  })).then(samples=>{
    engine.electric=samples;
    return engine;
  }).catch(error=>{
    electricLoad=null;
    console.error(error);
    return null;
  });
  return electricLoad;
}

function bestStringForMidi(midi){let best=5,bestScore=Infinity;STRING_MIDI.forEach((base,s)=>{const fret=midi-base,score=fret>=0&&fret<=12?fret:100+Math.abs(fret);if(score<bestScore){best=s;bestScore=score}});return best}

async function playSample(midi,stringIndex=null,delay=0,velocity=1){
  const engine=await loadSamples();
  if(!engine)return;
  if(engine.ctx.state==='suspended')await engine.ctx.resume();
  scheduleGuitar(engine,midi,stringIndex,engine.ctx.currentTime+delay,velocity);
}

function scheduleGuitar(engine,midi,stringIndex,at,velocity,maxLength=4.2,technique,electric=false){
  const s=stringIndex??bestStringForMidi(midi);
  const source=engine.ctx.createBufferSource(), gain=engine.ctx.createGain();
  let samplePitch=STRING_MIDI[s];
  if(electric){
    const sample=engine.electric.reduce((nearest,item)=>
      Math.abs(item.midi-midi)<Math.abs(nearest.midi-midi)?item:nearest
    );
    source.buffer=sample.takes[sample.next];
    sample.next=(sample.next+1)%sample.takes.length;
    samplePitch=sample.midi;
  }else source.buffer=engine.buffers[s];
  source.playbackRate.value=2**((midi-samplePitch)/12);
  const length=Math.min(maxLength,source.buffer.duration/source.playbackRate.value);
  if(technique==='bend'||technique==='nudge'){
    const cents=technique==='bend'?200:45;
    source.detune.setValueAtTime(0,at);
    source.detune.linearRampToValueAtTime(cents,at+length*.32);
    if(technique==='bend'){
      source.detune.setValueAtTime(cents,at+length*.64);
      source.detune.linearRampToValueAtTime(0,at+length*.92);
    }
  }else if(technique==='slide'){
    source.detune.setValueAtTime(-200,at);
    source.detune.linearRampToValueAtTime(0,at+RIFF_SLIDE_SECONDS);
  }else if(technique==='vibrato'){
    source.detune.setValueAtTime(0,at);
    for(let i=1;i*.085<length;i++){
      source.detune.linearRampToValueAtTime(i%2?22:0,at+i*.085);
    }
  }
  const level=Math.max(.001,.88*velocity);
  gain.gain.setValueAtTime(level,at);
  if(electric&&technique!=='muted')gain.gain.setValueAtTime(level,at+Math.max(0,length-Math.min(.095,length*.28)));
  gain.gain.exponentialRampToValueAtTime(.001,at+length);
  source.connect(gain);
  if(technique==='muted'||technique==='bass'){
    const filter=engine.ctx.createBiquadFilter();
    filter.type='lowpass';
    filter.frequency.value=technique==='bass'?740:1900;
    filter.Q.value=.6;
    gain.connect(filter).connect(engine.input);
  }else gain.connect(engine.input);
  source.start(at);
  source.stop(at+length);
  return source;
}

function playPitch(midi,delay=0,velocity=1){return playSample(midi,null,delay,velocity)}

function pluck(s,f,sourceCell,delay=0){
  vibrateString(sourceCell?.closest('.fretboard'),s);playSample(STRING_MIDI[s]+f,s,delay,.92);
}

function vibrateString(board,s){
  if(!board)return;const cells=[...board.querySelectorAll(`[data-string="${s}"]`)];cells.forEach(cell=>{cell.classList.remove('string-vibrating');void cell.offsetWidth;cell.classList.add('string-vibrating')});setTimeout(()=>cells.forEach(cell=>cell.classList.remove('string-vibrating')),560);
}

function guess(cell,match){
  if(document.querySelector('#quizResult').classList.contains('show'))return;
  if(!startedAt){startedAt=Date.now();timerId=setInterval(updateTimer,500)}
  const key=keyFor(cell.dataset.string,cell.dataset.fret);
  if(match){if(found.has(key))return;found.add(key);cell.classList.add('correct');pluck(+cell.dataset.string,+cell.dataset.fret,cell)}
  else{misses++;cell.classList.remove('wrong');void cell.offsetWidth;cell.classList.add('wrong')}
  updateScore();
  if(found.size===targetCells().length)finishQuiz();
}

function updateTimer(){if(!startedAt)return;const sec=Math.floor((Date.now()-startedAt)/1000);document.querySelector('#timer').textContent=`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`}
function updateScore(){const total=targetCells().length;document.querySelector('#foundCount').textContent=found.size;document.querySelector('#missCount').textContent=misses;document.querySelector('#progressBar').style.width=`${found.size/total*100}%`}
function finishQuiz(){clearInterval(timerId);updateTimer();const time=document.querySelector('#timer').textContent;document.querySelector('#resultDetail').textContent=`${targetCells().length} positions in ${time}, with ${misses} ${misses===1?'miss':'misses'}.`;document.querySelector('#quizResult').classList.add('show');unlockSoloBonus(target)}
function resetQuiz(){clearInterval(timerId);startedAt=null;timerId=null;misses=0;found=new Set();document.querySelector('#timer').textContent='0:00';document.querySelector('#quizResult').classList.remove('show');buildBoard(document.querySelector('#quizBoard'),true);updateScore()}

function toneRole(note,quality=harmonyQuality){
  const diff=(idx(note)-idx(target)+12)%12,def=TRIADS[quality],at=def.intervals.indexOf(diff);if(at<0)return null;return[{cls:'root',short:'R',name:'Root'},{cls:'third',short:def.formula[1],name:'Third'},{cls:'fifth',short:def.formula[2],name:'Fifth'}][at];
}

let triadVoicings=[], voicingIndex=0, nextVoicing=0;

function buildRoleBoard(path=triadVoicings[voicingIndex]){
  const board=document.querySelector('#intervalBoard');if(!board)return;board.innerHTML='';const route=new Map(path.map(pos=>[keyFor(pos.s,pos.f),pos.role]));
  document.querySelector('#triadFingering').textContent=path.map(({s,f})=>
    `${OPEN[s]} string ${f || 'open'}`).join(' · ');
  for(let s=0;s<6;s++)for(let f=0;f<=12;f++){
    const note=noteAt(s,f),role=toneRole(note),cell=document.createElement('button');cell.type='button';cell.className='cell';cell.dataset.string=s;cell.dataset.fret=f;cell.setAttribute('aria-label',`${f===0?'open':`fret ${f}`} ${note}${role?`, ${role.name}`:''}`);
    if([3,5,7,9,12].includes(f))cell.classList.add('marker');
    if(f===0&&!role)cell.innerHTML=`<span class="string-letter">${OPEN[s]}</span>`;
    else if(role){const routeStep=route.get(keyFor(s,f));if(routeStep!==undefined)cell.classList.add('role-route-cell');cell.innerHTML=`<span class="role-note ${role.cls}"${routeStep!==undefined?` data-role-step="${routeStep}"`:''}>${note}<em>${role.short}</em></span>`;cell.addEventListener('click',()=>pluck(s,f,cell))}
    else{const num=document.createElement('span');num.className='fret-num';num.textContent=s===0?f:'';cell.append(num);cell.tabIndex=-1}
    board.append(cell);
  }
}

function renderTheory(){
  const rootPicker=document.querySelector('#harmonyRoot');if(!rootPicker)return;
  rootPicker.innerHTML=NOTES.map(n=>`<button class="${n===target?'active':''}" data-root="${n}" aria-pressed="${n===target}">${n}</button>`).join('');rootPicker.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>setTarget(b.dataset.root)));
  document.querySelectorAll('#triadQuality button').forEach(b=>b.classList.toggle('active',b.dataset.quality===harmonyQuality));
  const def=TRIADS[harmonyQuality],notes=def.intervals.map(n=>CHROMATIC[(idx(target)+n)%12]);document.querySelector('#triadName').textContent=`${target} ${def.label}`;document.querySelector('#triadFormula').innerHTML=def.formula.map(x=>`<span>${x}</span>`).join('');
  const classes=['root','third','fifth'],names=['ROOT','THIRD','FIFTH'];document.querySelector('#toneRoles').innerHTML=notes.map((note,i)=>`<button class="tone-role ${classes[i]}" data-tone-role="${i}" aria-label="Play ${note}, the ${names[i].toLowerCase()}"><i>${note}</i><b>${names[i]}</b><small>${def.formula[i]}</small></button>`).join('');document.querySelectorAll('#toneRoles button').forEach(button=>button.addEventListener('click',()=>playToneRole(+button.dataset.toneRole)));
  triadVoicings=findTriadVoicings(idx(target),harmonyQuality);
  voicingIndex=0;
  nextVoicing=0;
  buildRoleBoard();renderChordLab();renderCircle();renderModes();
}

function animateToneRole(index,delay=0){setTimeout(()=>{const tone=document.querySelector(`[data-tone-role="${index}"]`);if(!tone)return;tone.classList.remove('playing');void tone.offsetWidth;tone.classList.add('playing');setTimeout(()=>tone.classList.remove('playing'),520)},delay*1000)}
function animateRoleBoard(index,delay=0){
  const note=document.querySelector(`.role-note[data-role-step="${index}"]`);
  setTimeout(()=>{
    if(!note?.isConnected)return;
    note.classList.add('playing');
    vibrateString(note.closest('.fretboard'),+note.closest('.cell').dataset.string);
    setTimeout(()=>note.classList.remove('playing'),560);
  },delay*1000);
}

function playToneRole(index){
  const position=triadVoicings[voicingIndex].find(pos=>pos.role===index);
  playSample(position.midi,position.s,0,.82);animateToneRole(index);animateRoleBoard(index);
}

function findTriadVoicings(rootClass,quality){
  const intervals=TRIADS[quality].intervals;
  const positions=STRING_MIDI.map((base,s)=>Array.from({length:13},(_,f)=>{
    const midi=base+f;
    return {s,f,midi,role:intervals.indexOf((midi-rootClass+12)%12)};
  }).filter(pos=>pos.role>=0));
  const voicings=[];
  for(let s=5;s>=2;s--){
    for(const bass of positions[s])for(const middle of positions[s-1])for(const treble of positions[s-2]){
      const path=[bass,middle,treble];
      if(new Set(path.map(pos=>pos.role)).size!==3 || bass.midi>=middle.midi || middle.midi>=treble.midi)continue;
      const fretted=path.filter(pos=>pos.f>0).map(pos=>pos.f);
      const high=Math.max(0,...fretted);
      const span=fretted.length ? high-Math.min(...fretted) : 0;
      // Open strings need no finger. Keep the fretted notes within one four-fret position.
      if(span>3)continue;
      const score=(bass.role!==0 ? 8 : 0)+high*.4+span;
      voicings.push({path,score});
    }
  }
  return voicings.sort((a,b)=>a.score-b.score).map(({path})=>path);
}

function modeRole(note){
  const mode=MODES[selectedMode],distance=(idx(note)-idx(target)+12)%12,degree=mode.intervals.indexOf(distance);if(degree<0)return null;
  return{degree,formula:mode.formula[degree],kind:distance===0?'root':distance===mode.characteristic?'colour':'scale'};
}

function spellModeNotes(){
  const mode=MODES[selectedMode],letters=['C','D','E','F','G','A','B'],naturals={C:0,D:2,E:4,F:5,G:7,A:9,B:11},rootLetter=target[0],start=letters.indexOf(rootLetter),root=idx(target);return mode.intervals.map((step,i)=>{const letter=letters[(start+i)%7],wanted=(root+step)%12,diff=(wanted-naturals[letter]+12)%12,accidental=diff===0?'':diff===1?'♯':diff===11?'♭':diff===2?'𝄪':'♭♭';return letter+accidental});
}

function getModePath(){
  const mode=MODES[selectedMode],rootClass=idx(target),lowEFret=(rootClass-4+12)%12,aFret=(rootClass-9+12)%12,rootString=lowEFret<=5?5:4,rootFret=rootString===5?lowEFret:aFret,rootMidi=STRING_MIDI[rootString]+rootFret,stringPattern=rootString===5?[5,5,5,4,4,4,3,3]:[4,4,3,3,3,2,2,2];return [...mode.intervals,12].map((step,i)=>{const midi=rootMidi+step,s=stringPattern[i];return{s,f:midi-STRING_MIDI[s],midi,step:i,degree:i%7}});
}

function buildModeBoard(){
  const board=document.querySelector('#modeBoard');if(!board)return;board.innerHTML='';const path=getModePath(),route=new Map(path.map(pos=>[keyFor(pos.s,pos.f),pos])),spelled=spellModeNotes();
  for(let s=0;s<6;s++)for(let f=0;f<=12;f++){
    const note=noteAt(s,f),position=route.get(keyFor(s,f)),role=modeRole(note),cell=document.createElement('button');cell.type='button';cell.className='cell';cell.dataset.string=s;cell.dataset.fret=f;cell.setAttribute('aria-label',`${f===0?'open':`fret ${f}`} ${role?spelled[role.degree]:note}${position?`, suggested route step ${position.step+1}`:role?', another available scale position':''}`);
    if([3,5,7,9,12].includes(f))cell.classList.add('marker');
    if(f===0&&!role)cell.innerHTML=`<span class="string-letter">${OPEN[s]}</span>`;
    else if(position){cell.classList.add('route-cell');cell.innerHTML=`<span class="mode-note ${role.kind}" data-mode-degree="${role.degree}" data-path-step="${position.step}"><b>${spelled[role.degree]}</b><em>${role.formula}</em></span>`;cell.addEventListener('click',()=>pluck(s,f,cell))}
    else if(role){cell.classList.add('possible-cell');cell.innerHTML=`<span class="mode-note possible"><b>${spelled[role.degree]}</b><em>${role.formula}</em></span>`;cell.addEventListener('click',()=>pluck(s,f,cell))}
    else{const num=document.createElement('span');num.className='fret-num';num.textContent=s===0?f:'';cell.append(num);cell.tabIndex=-1}
    board.append(cell);
  }
}

function clearModeAnimation(){modeTimers.forEach(clearTimeout);modeTimers=[];document.querySelectorAll('.mode-scale-note.playing,.mode-note.playing').forEach(el=>el.classList.remove('playing'))}
function renderModes(){
  const tabs=document.querySelector('#modeTabs');if(!tabs)return;clearModeAnimation();const mode=MODES[selectedMode],root=idx(target),notes=spellModeNotes();
  tabs.innerHTML=MODES.map((item,i)=>`<button class="${i===selectedMode?'active':''}" data-mode="${i}" aria-pressed="${i===selectedMode}"><span>${i+1}</span><b>${item.name}</b><small>${item.family}</small></button>`).join('');tabs.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{selectedMode=+button.dataset.mode;renderModes()}));
  document.querySelector('#modeFamily').textContent=`${mode.family.toUpperCase()} FAMILY`;document.querySelector('#modeName').textContent=mode.name;document.querySelector('#modeDescription').textContent=mode.description;document.querySelector('#modeCharacteristic').textContent=mode.formula[mode.intervals.indexOf(mode.characteristic)];document.querySelector('#modeCharacteristicName').textContent=mode.characteristicName;document.querySelector('#modeCharacteristicCopy').textContent=mode.colour;
  document.querySelector('#modeNotes').innerHTML=notes.map((note,i)=>`<span class="mode-scale-note ${i===0?'root':mode.intervals[i]===mode.characteristic?'colour':''}" data-mode-degree="${i}"><b>${note}</b><small>${mode.formula[i]}</small></span>`).join('');document.querySelector('#modeFormula').innerHTML=mode.formula.map((degree,i)=>`<span class="${i===0?'root':mode.intervals[i]===mode.characteristic?'colour':''}">${degree}</span>`).join('');
  const parent=CHROMATIC[(root+mode.parentOffset)%12];document.querySelector('#parentScale').innerHTML=selectedMode===0?`<b>${target} Ionian is the ${target} major scale.</b> Its major 3rd and leading-tone 7 define the sound.`:`Its notes come from <b>${parent} major</b>, but phrases resolve to <b>${target}</b>. That new tonal centre changes every interval you hear.`;buildModeBoard();
}

function playSelectedMode(){
  clearModeAnimation();const mode=MODES[selectedMode],root=48+idx(target),sequence=[...mode.intervals,12],path=getModePath();sequence.forEach((step,i)=>{const delay=i*.38,position=path[i];playSample(root+step,position.s,delay,.78);modeTimers.push(setTimeout(()=>{document.querySelectorAll('.mode-scale-note.playing,.mode-note.playing').forEach(el=>el.classList.remove('playing'));document.querySelector(`.mode-scale-note[data-mode-degree="${i%7}"]`)?.classList.add('playing');document.querySelector(`.mode-note[data-path-step="${i}"]`)?.classList.add('playing');vibrateString(document.querySelector('#modeBoard'),position.s)},delay*1000))});modeTimers.push(setTimeout(clearModeAnimation,sequence.length*380+500));
}

function renderChordLab(){
  const def=CHORD_TYPES[chordType];if(!def)return;document.querySelectorAll('#chordMenu button').forEach(b=>b.classList.toggle('active',b.dataset.chord===chordType));document.querySelector('#chordName').textContent=`${target} ${def.label}`;
  const notes=def.intervals.map(n=>CHROMATIC[(idx(target)+n)%12]);document.querySelector('#noteStack').innerHTML=notes.map((n,i)=>`<span class="stack-note" title="${def.formula[i]}">${n}</span>`).join('');
  document.querySelector('#chordUse').textContent=CHORD_USES[chordType];
  const heights=[68,112,156,196];document.querySelector('#voicingVisual').innerHTML=notes.map((n,i)=>`<div class="voice-bar" style="height:${heights[i]}px"><span>${n}</span></div>`).join('');
  renderRelationshipLab();
}

function renderRelationshipLab(){
  const rail=document.querySelector('#intervalRail');if(!rail)return;rail.innerHTML=INTERVALS.map((interval,i)=>`<button class="interval-step ${i===selectedInterval?'active':''}" data-interval="${i}" aria-pressed="${i===selectedInterval}"><b>${CHROMATIC[(idx(target)+i)%12]}</b><span>${interval.symbol}</span></button>`).join('');rail.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{selectedInterval=+button.dataset.interval;renderRelationshipLab();rail.children[selectedInterval].focus();playRootInterval()}));
  const interval=INTERVALS[selectedInterval],other=CHROMATIC[(idx(target)+selectedInterval)%12],stability=interval.tension<=18?'VERY STABLE':interval.tension<=40?'CONSONANT':interval.tension<=65?'COLOURFUL':'DISSONANT',stabilityColor=interval.tension<=18?'#68d391':interval.tension<=40?'#a8d86e':interval.tension<=65?'#f2c14e':'#ff6b55';document.querySelector('#intervalSymbol').textContent=interval.symbol;document.querySelector('#intervalDistance').textContent=`${selectedInterval} ${selectedInterval===1?'SEMITONE':'SEMITONES'} · ${target} → ${other}`;document.querySelector('#intervalName').textContent=interval.name;document.querySelector('#intervalRatioBadge').textContent=interval.ratio;document.querySelector('#intervalDescription').textContent=interval.description;document.querySelector('#intervalRatio').textContent='Simple ratios mean the wave peaks meet more often. Fretted guitars use equal temperament, which closely approximates these ideal relationships.';document.querySelector('#stabilityLabel').textContent=stability;document.querySelector('#tensionBar').style.width=`${Math.max(10,100-interval.tension)}%`;document.querySelector('#intervalSymbol').style.background=stabilityColor;document.querySelector('#intervalRatioBadge').style.background=stabilityColor;document.querySelector('#tensionBar').style.background=stabilityColor;document.querySelector('#stabilityLabel').style.color=stabilityColor;
  const def=CHORD_TYPES[chordType],reason=CHORD_REASONS[chordType],steps=def.intervals.slice(1).map((n,i)=>n-def.intervals[i]);document.querySelector('#chordReason').innerHTML=`<div class="reason-formula-wrap"><div class="reason-formula">${def.formula.map((f,i)=>`${i?'<i>+</i>':''}<span data-formula-step="${i}">${f}</span>`).join('')}</div></div><div class="reason-copy"><small>${target.toUpperCase()} ${def.label.toUpperCase()}</small><h4>${reason.title}</h4><p>${reason.body}</p></div><div class="semitone-stack"><b>${steps.join(' + ')}</b><span>FRETS BETWEEN EACH STACKED NOTE</span></div>`;document.querySelector('#whySteps').innerHTML=reason.steps.map(([label,title,copy],i)=>`<article><span>${String(i+1).padStart(2,'0')}</span><small>${label}</small><h4>${title}</h4><p>${copy}</p></article>`).join('');
}

function playFormula(){formulaTimers.forEach(clearTimeout);formulaTimers=[];const def=CHORD_TYPES[chordType],root=60+idx(target);def.intervals.forEach((step,i)=>{playPitch(root+step,i*.46,.76);formulaTimers.push(setTimeout(()=>{document.querySelectorAll('[data-formula-step].playing').forEach(el=>el.classList.remove('playing'));document.querySelector(`[data-formula-step="${i}"]`)?.classList.add('playing')},i*460))});const chordDelay=def.intervals.length*.46+.18;formulaTimers.push(setTimeout(()=>{document.querySelectorAll('[data-formula-step]').forEach(el=>el.classList.add('playing'));playChordAt(idx(target),chordType)},chordDelay*1000));formulaTimers.push(setTimeout(()=>document.querySelectorAll('[data-formula-step].playing').forEach(el=>el.classList.remove('playing')),(chordDelay+.75)*1000))}

function playChordAt(rootIndex,type='major',delay=0,strum=.028){
  const def=CHORD_TYPES[type]||CHORD_TYPES.major,rootMidi=60+rootIndex,voicing=[rootMidi-12,rootMidi-5,...def.intervals.map(n=>rootMidi+n),rootMidi+12];voicing.forEach((m,i)=>playPitch(m,delay+i*strum,i===0?.78:.62));
}

function playSelectedChord(type=chordType){
  playChordAt(idx(target),type);const bars=[...document.querySelectorAll('.voice-bar')];bars.forEach((bar,i)=>setTimeout(()=>{bar.classList.add('playing');setTimeout(()=>bar.classList.remove('playing'),360)},i*55));
}

const CIRCLE=[
  {label:'C',i:0,minor:'A minor',sig:'NO SHARPS OR FLATS'},{label:'G',i:7,minor:'E minor',sig:'1 SHARP · F♯'},{label:'D',i:2,minor:'B minor',sig:'2 SHARPS · F♯ C♯'},{label:'A',i:9,minor:'F♯ minor',sig:'3 SHARPS · F♯ C♯ G♯'},
  {label:'E',i:4,minor:'C♯ minor',sig:'4 SHARPS · F♯ C♯ G♯ D♯'},{label:'B',i:11,minor:'G♯ minor',sig:'5 SHARPS · F♯ C♯ G♯ D♯ A♯'},{label:'F♯',i:6,minor:'E♭ minor',sig:'6 SHARPS / 6 FLATS'},{label:'D♭',i:1,minor:'B♭ minor',sig:'5 FLATS · B♭ E♭ A♭ D♭ G♭'},
  {label:'A♭',i:8,minor:'F minor',sig:'4 FLATS · B♭ E♭ A♭ D♭'},{label:'E♭',i:3,minor:'C minor',sig:'3 FLATS · B♭ E♭ A♭'},{label:'B♭',i:10,minor:'G minor',sig:'2 FLATS · B♭ E♭'},{label:'F',i:5,minor:'D minor',sig:'1 FLAT · B♭'}
];
const polar=(r,a)=>({x:260+r*Math.cos(a*Math.PI/180),y:260+r*Math.sin(a*Math.PI/180)});
function ringPath(r1,r2,a1,a2){const p1=polar(r1,a1),p2=polar(r1,a2),p3=polar(r2,a2),p4=polar(r2,a1);return`M ${p1.x} ${p1.y} A ${r1} ${r1} 0 0 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${r2} ${r2} 0 0 0 ${p4.x} ${p4.y} Z`}

let showRiffRelation=false;
function renderCircle(){
  const svg=document.querySelector('#circleSvg');if(!svg)return;svg.innerHTML='';const activeIndex=idx(target),ordered=CIRCLE;
  ordered.forEach((entry,n)=>{const start=-105+n*30,end=start+30,mid=start+15,majorPos=polar(202,mid),minorPos=polar(143,mid),g=document.createElementNS('http://www.w3.org/2000/svg','g');g.classList.add('circle-segment');g.dataset.keyIndex=entry.i;if(entry.i===activeIndex)g.classList.add('active');g.innerHTML=`<path class="circle-major" d="${ringPath(238,169,start,end)}"></path><path class="circle-minor" d="${ringPath(164,114,start,end)}"></path><text class="circle-label" x="${majorPos.x}" y="${majorPos.y+6}">${entry.label}</text><text class="circle-minor-label" x="${minorPos.x}" y="${minorPos.y+4}">${entry.minor.replace(' minor','m')}</text>`;g.addEventListener('click',()=>setTarget(CHROMATIC[entry.i]));svg.append(g)});
  const entry=CIRCLE.find(x=>x.i===activeIndex)||CIRCLE[0],ivIndex=(activeIndex+5)%12,vIndex=(activeIndex+7)%12,iv=CHROMATIC[ivIndex],v=CHROMATIC[vIndex];document.querySelector('#circleKey').textContent=entry.label;document.querySelector('#circleMinor').textContent=entry.minor;document.querySelector('#keySignature').textContent=entry.sig;document.querySelector('#keyName').textContent=entry.label;document.querySelector('#progression').innerHTML=[['I',target,activeIndex],['IV',iv,ivIndex],['V',v,vIndex],['I',target,activeIndex]].map(([d,n,k],step)=>`<div class="degree-card" data-key-index="${k}" data-step="${step}"><b>${d}</b><span>${n}</span></div>`).join('');document.querySelectorAll('[data-direction]').forEach(button=>{const active=button.dataset.direction===circleDirection;button.classList.toggle('active',active);button.setAttribute('aria-pressed',active)});
  const fourths=circleDirection==='fourths';
  document.querySelector('#fifthsLesson').hidden=fourths;
  document.querySelector('#fourthsLesson').hidden=!fourths;
  for(const [direction,selector] of [[1,'#fifthsSequence'],[-1,'#fourthsSequence']]){
    document.querySelector(selector).textContent=circleWalk(direction).map(entry=>entry.label).join(' → ');
  }
  document.querySelector('#wheelStatus').textContent='';
  const riffRelation=showRiffRelation&&target==='E';
  document.querySelector('#riffWheelLegend').hidden=!riffRelation;
  if(riffRelation){
    for(const note of ['B','D'])svg.querySelector(`[data-key-index="${idx(note)}"]`).classList.add('riff-relation');
  }
}

function clearProgressionAnimation(){progressionTimers.forEach(clearTimeout);progressionTimers=[];document.querySelectorAll('.circle-segment.playing,.degree-card.playing').forEach(el=>el.classList.remove('playing'))}
function highlightProgressionStep(keyIndex,step){document.querySelectorAll('.circle-segment.playing,.degree-card.playing').forEach(el=>el.classList.remove('playing'));document.querySelector(`.circle-segment[data-key-index="${keyIndex}"]`)?.classList.add('playing');document.querySelector(`.degree-card[data-step="${step}"]`)?.classList.add('playing')}
function playCircleProgression(){
  clearProgressionAnimation();const r=idx(target),steps=[[r,0],[r+5,1.15],[r+7,2.3],[r,3.45]];steps.forEach(([root,delay],step)=>{playChordAt(root%12,'major',delay,.022);progressionTimers.push(setTimeout(()=>highlightProgressionStep(root%12,step),delay*1000))});progressionTimers.push(setTimeout(clearProgressionAnimation,4600));
}

function circleWalk(direction){
  const start=CIRCLE.findIndex(entry=>entry.i===idx(target));
  return Array.from({length:13},(_,step)=>CIRCLE[(start+direction*step+12)%12]);
}

async function playWheel(){
  clearProgressionAnimation();
  const fifths=circleDirection==='fifths';
  const walk=circleWalk(fifths?1:-1), interval=fifths?7:5;
  const status=document.querySelector('#wheelStatus');
  const timers=progressionTimers;
  status.textContent='Starting at '+walk[0].label;
  const engine=getAudio();
  if(engine?.ctx.state==='suspended')await engine.ctx.resume().catch(()=>{});
  await loadSamples();
  if(timers!==progressionTimers)return;
  let pitch=48+idx(target);
  walk.forEach((entry,step)=>{
    const previous=pitch;
    if(step)pitch+=pitch+interval>72 ? interval-12 : interval;
    const midi=pitch;
    timers.push(setTimeout(()=>{
      playPitch(midi,0,.8);
      highlightProgressionStep(entry.i,-1);
      const movement=midi>previous ? `up ${interval} semitones` : `up ${interval} semitones, folded down an octave`;
      status.textContent=step ? `${walk[step-1].label} → ${entry.label} · ${movement}` : `Start on ${entry.label}`;
    },step*650));
  });
  timers.push(setTimeout(()=>{
    clearProgressionAnimation();
    status.textContent=`One full turn, back to ${walk[0].label}.`;
  },walk.length*650));
}

const SOLO_STORAGE_KEY='note-to-key:solo-unlock';
const SOLO_SCALES={
  major:{offsets:[0,2,4,7,9],degrees:['1','2','3','5','6'],strings:[0,0,0,1,1],letters:[0,1,2,4,5]},
  blues:{offsets:[0,3,5,6,7,10],degrees:['1','♭3','4','♭5','5','♭7'],strings:[0,0,1,1,1,2],letters:[0,2,3,4,4,6]}
};
const BLUES_FORM=[0,0,0,0,5,5,0,0,7,5,0,0];
const BLUES_GROOVES={
  boogie:{bpm:108,description:'A low guitar riff alternates between the fifth and sixth over swung eighth notes.'},
  slow:{bpm:64,description:'Hear all three subdivisions of each beat, with a slow bass pulse and ringing seventh chords.'},
  texas:{bpm:116,description:'Hear clipped seventh chords on the swung offbeats against a syncopated bass riff.'},
  uptown:{bpm:144,description:'Follow a walking bass line, short chord accents on two and four, and a swung cymbal pattern.'}
};
// Each entry gives a semitone offset, onset in beats and optional articulation.
const SOLO_LICKS={
  majorBend:{bpm:96,notes:[[4,0],[2,1,'bend'],[0,2.75,'vibrato']],end:4.5},
  tremolo:{bpm:88,notes:[[2,0],[4,.5],[7,1,'tremolo'],[9,3],[7,3.5]],end:4.65},
  walkUp:{bpm:96,notes:[[0,0],[3,2/3],[5,1,'bend'],[0,2.75]],end:3.5},
  answer:{bpm:96,notes:[[10,0],[7,2/3],[5,1],[3,1+2/3],[0,2,'vibrato']],end:3.5}
};
const TECHNIQUE_LABELS={bend:'Whole-step bend, hold and release',vibrato:'Finger vibrato',tremolo:'Tremolo picking · alternate down and up'};
const RIFF_D=[[4,5,'nudge'],[3,0]];
const RIFF_E5=[[4,7],[3,9]];
const RIFF_E_MAJOR=[...RIFF_E5,[2,9],[1,9]];
const RIFF_SLIDE_FROM=5;
// Beat zero is the slide's landing on B. The first chord is the next bar's downbeat.
const ROCK_INTRO=[
  {beat:0,length:.25,notes:[[5,7,'slide']],label:'B · low E string, fret 7'},
  {beat:.25,length:.5,notes:RIFF_D,label:'D · A string fret 5 and open D, held across the beat'},
  {beat:.75,length:.25,notes:[[5,7]],label:'B · back to fret 7 on the low E string'},
  {beat:1,length:.5,notes:RIFF_D,label:'D · bend the fretted note slightly against the open string'},
  ...Array.from({length:4},(_,beat)=>[
    {beat:1.5+beat,length:.24,notes:beat===0?RIFF_E_MAJOR:RIFF_E5,label:beat===0?'Beat 1 · E major accent':'Beat '+(beat+1)+' · E5'},
    ...[.25,.5,.75].map((sub,i)=>({beat:1.5+beat+sub,length:.18,notes:[[5,0,'muted']],label:'Palm-muted low E '+(i+1)+' of 3'}))
  ]).flat()
];
const BLUES_LEAD=[
  SOLO_LICKS.walkUp.notes,SOLO_LICKS.answer.notes,SOLO_LICKS.walkUp.notes,[],
  [[7,0],[6,2/3],[5,1],[3,2],[5,3]],[[3,0],[5,2/3],[7,1],[5,2]],
  SOLO_LICKS.walkUp.notes,[],
  [[10,0],[7,2/3],[5,1],[6,1+2/3],[7,2]],[[7,0],[6,2/3],[5,1],[3,2],[5,3]],
  SOLO_LICKS.answer.notes,[]
];
let soloKey, soloScale='major', soloPositions=[], soloTimers=[];
const backingSources=new Set();

function soloNoteNames(note,scale){
  const letters='CDEFGAB', natural=[0,2,4,5,7,9,11];
  return scale.offsets.map((offset,i)=>{
    const letter=(letters.indexOf(note[0])+scale.letters[i])%7;
    const accidental=(idx(note)+offset-natural[letter]+18)%12-6;
    return letters[letter]+(accidental<0?'♭'.repeat(-accidental):'♯'.repeat(accidental));
  });
}

function showSoloBonus(note){
  soloKey=note;
  document.querySelector('#bonusKey').textContent=note;
  document.querySelector('#bonusLocked').hidden=true;
  document.querySelector('#bonusLesson').hidden=false;
  renderSoloScale();
}

async function pluckElectric(string,fret,cell){
  const engine=getAudio();
  if(engine?.ctx.state==='suspended')await engine.ctx.resume().catch(()=>{});
  if(!await loadElectricSamples()){
    document.querySelector('#soloTechnique').textContent='Electric guitar audio could not load. Try again.';
    return;
  }
  if(!cell.isConnected)return;
  vibrateString(cell.closest('.fretboard'),string);
  scheduleGuitar(engine,STRING_MIDI[string]+fret,string,engine.ctx.currentTime,.68,2.4,undefined,true);
}

function renderSoloScale(){
  stopSolo();
  const scale=SOLO_SCALES[soloScale], rootClass=idx(soloKey);
  const rootString=(rootClass-4+12)%12<=5 ? 5 : 4;
  const rootFret=(rootClass-STRING_MIDI[rootString]%12+12)%12;
  const root=STRING_MIDI[rootString]+rootFret;
  const names=soloNoteNames(soloKey,scale);
  soloPositions=scale.offsets.map((offset,i)=>{
    const string=rootString-scale.strings[i], midi=root+offset;
    return {string,midi,fret:midi-STRING_MIDI[string]};
  });
  const blues=soloScale==='blues';
  document.querySelector('#soloMajorGuide').hidden=blues;
  document.querySelector('#soloBluesGuide').hidden=!blues;
  document.querySelector('#soloScaleNotes').textContent=names.map((name,i)=>name+' ('+scale.degrees[i]+')').join(' · ');
  document.querySelectorAll('[data-solo-scale]').forEach(button=>{
    const active=button.dataset.soloScale===soloScale;
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',active);
  });
  const board=document.querySelector('#soloBoard');
  board.replaceChildren();
  for(let s=0;s<6;s++)for(let f=0;f<=12;f++){
    const midi=STRING_MIDI[s]+f;
    const index=scale.offsets.indexOf((midi-rootClass+12)%12);
    const suggested=soloPositions.some(pos=>pos.string===s&&pos.fret===f);
    const cell=document.createElement(index<0?'div':'button');
    cell.className='cell';
    cell.dataset.string=s;
    cell.dataset.fret=f;
    if(index<0){
      if(f===0)cell.textContent=OPEN[s];
      else if(s===0)cell.innerHTML='<span class="fret-num">'+f+'</span>';
    }else{
      cell.type='button';
      cell.setAttribute('aria-label',names[index]+', string '+(s+1)+', '+(f?'fret '+f:'open'));
      cell.innerHTML='<span class="solo-dot '+(suggested?'suggested ':'')+(index===0?'solo-root ':'')+(blues&&index===3?'blue-tone':'')+'"><b>'+names[index]+'</b><small>'+scale.degrees[index]+'</small></span>';
      cell.addEventListener('click',()=>pluckElectric(s,f,cell));
      if(s===0&&f)cell.title='Fret '+f;
    }
    board.append(cell);
  }
  if(blues){
    const chords=soloNoteNames(soloKey,{offsets:[0,5,7],letters:[0,3,4]});
    document.querySelector('#bluesBars').innerHTML=BLUES_FORM.map((offset,i)=>{
      const chord=chords[[0,5,7].indexOf(offset)];
      return '<span data-blues-bar="'+i+'"><small>Bar '+(i+1)+'</small><b>'+chord+'7</b></span>';
    }).join('');
  }
}

function buildRiffBoard(){
  const board=document.querySelector('#riffBoard');
  const positions=new Set(ROCK_INTRO.flatMap(step=>step.notes.map(([s,f])=>keyFor(s,f))));
  positions.add(keyFor(5,RIFF_SLIDE_FROM));
  const roles={E:'1',B:'5',D:'♭7','G♯':'3',A:'4'};
  for(let s=0;s<6;s++)for(let f=0;f<=9;f++){
    const isRiffNote=positions.has(keyFor(s,f));
    const cell=document.createElement(isRiffNote?'button':'div');
    cell.className='cell';
    cell.dataset.string=s;
    cell.dataset.fret=f;
    if(s===0&&f)cell.innerHTML='<span class="fret-num">'+f+'</span>';
    else if(isRiffNote){
      const pitch=noteAt(s,f), note=pitch==='A♭'?'G♯':pitch, role=roles[note];
      cell.type='button';
      cell.setAttribute('aria-label',note+', string '+(s+1)+', '+(f?'fret '+f:'open'));
      cell.innerHTML='<span class="solo-dot suggested '+(role==='1'?'solo-root':'')+'"><b>'+note+'</b><small>'+role+'</small></span>';
      cell.addEventListener('click',()=>pluckElectric(s,f,cell));
    }else if(f===0)cell.textContent=OPEN[s];
    board.append(cell);
  }
}

function unlockSoloBonus(note){
  showSoloBonus(note);
  try{localStorage.setItem(SOLO_STORAGE_KEY,note)}catch{}
  document.querySelector('#bonusStatus').textContent='Soloing lesson unlocked with '+note+'.';
}

function highlightSoloPosition({string,fret},duration=.3,technique){
  const cell=document.querySelector('#soloBoard [data-string="'+string+'"][data-fret="'+fret+'"]');
  vibrateString(cell.closest('.fretboard'),string);
  document.querySelectorAll('#soloBoard .playing').forEach(item=>item.classList.remove('playing'));
  cell.classList.add('playing');
  document.querySelector('#soloTechnique').textContent=TECHNIQUE_LABELS[technique]??'';
  const scroller=cell.closest('.fretboard-scroll');
  const bounds=scroller.getBoundingClientRect(), noteBounds=cell.getBoundingClientRect();
  if(noteBounds.left<bounds.left||noteBounds.right>bounds.right){
    scroller.scrollLeft+=noteBounds.left-bounds.left-18;
  }
  soloTimers.push(setTimeout(()=>cell.classList.remove('playing'),duration*1000));
}

function stopSolo(){
  soloTimers.forEach(clearTimeout);
  soloTimers=[];
  backingSources.forEach(source=>source.stop());
  backingSources.clear();
  document.querySelectorAll('#riffBoard .playing,.circle-segment.riff-playing').forEach(step=>step.classList.remove('playing','riff-playing'));
  document.querySelector('#riffStatus').textContent='Tap the marked frets to hear the notes.';
  document.querySelector('#soloTechnique').textContent='';
  document.querySelectorAll('#soloBoard .playing,#bluesBars .playing').forEach(item=>item.classList.remove('playing'));
  document.querySelector('#stopBlues').disabled=true;
  document.querySelector('#bluesStatus').textContent='';
}

function trackBackingSource(source){
  backingSources.add(source);
  source.onended=()=>backingSources.delete(source);
}

function makeBluesDrums(ctx){
  const makeHit=(length,sample)=>{
    const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*length),ctx.sampleRate);
    const data=buffer.getChannelData(0);
    let previous=0;
    for(let i=0;i<data.length;i++){
      const noise=Math.random()*2-1, time=i/ctx.sampleRate;
      data[i]=sample(time,noise,previous)*Math.min(1,time*1000);
      previous=noise;
    }
    return buffer;
  };
  return {
    kick:makeHit(.22,t=>Math.sin(2*Math.PI*(49*t+1.8*(1-Math.exp(-t*50))))*Math.exp(-t*25)),
    snare:makeHit(.15,(t,n)=> (n*.65+Math.sin(2*Math.PI*165*t)*.35)*Math.exp(-t*34)),
    hat:makeHit(.065,(t,n,last)=>(n-last)*.5*Math.exp(-t*72))
  };
}

function scheduleBluesBar(engine,groove,root,nextRoot,start,beat,bar){
  const drums=engine.bluesDrums??=makeBluesDrums(engine.ctx);
  const swing={boogie:.66,slow:2/3,texas:.61,uptown:.58}[groove];
  const turnaround=bar%4===3;
  const changing=nextRoot!==root;
  const bassOctave=root>=48?-12:0;
  const guitar=(at,offset,level,length,style)=>trackBackingSource(
    scheduleGuitar(engine,root+offset,null,start+at*beat,level,length*beat,style,true)
  );
  const bass=(at,offset,level,length)=>guitar(at,offset+bassOctave,level,length,'bass');
  const hit=(voice,at,level)=>{
    const source=engine.ctx.createBufferSource(), gain=engine.ctx.createGain();
    source.buffer=drums[voice];
    gain.gain.value=level;
    source.connect(gain).connect(engine.input);
    source.start(start+at*beat);
    trackBackingSource(source);
  };
  const chord=(at,level,length,up=false)=>{
    const notes=up?[19,16,10]:[10,16,19];
    notes.forEach((offset,i)=>guitar(at+i*.018,offset,level*(1-i*.10),length));
  };
  for(let count=0;count<4;count++){
    const backbeat=count%2===1;
    const late=count+(backbeat?.022:0);
    hit('hat',count,[.085,.055,.075,.06][count]);
    if(groove!=='uptown'||backbeat)hit('hat',count+swing,.032);
    if(backbeat)hit('snare',late,groove==='slow'?.065:.105);
    else if(groove!=='uptown'||count===0)hit('kick',count,count===0?.16:.11);
    if(turnaround&&count===3)hit('snare',count+swing,.04);
    switch(groove){
      case 'boogie':
        bass(count,[0,0,7,changing?((nextRoot-root-1+12)%12):0][count],count===0?.34:.23,.53);
        for(const [timing,level] of [[count+.012,backbeat?.31:.37],[count+swing,.17]]){
          if(turnaround&&count===3&&timing>count+.2)break;
          guitar(timing,0,level,.38);
          guitar(timing,backbeat?9:7,level*.7,.38);
        }
        break;
      case 'slow':
        hit('hat',count+1/3,.025);
        bass(count,[0,7,0,changing?((nextRoot-root-1+12)%12):7][count],.29,.8);
        if(count===0)chord(count+.035,.18,1.24);
        if(count===2&&!turnaround)chord(count+swing,.15,.62,true);
        break;
      case 'texas':
        bass(count,[0,7,9,changing?((nextRoot-root-1+12)%12):7][count],count===0?.34:.25,.56);
        if(count!==2||bar%2===1)chord(count+swing,backbeat?.19:.23,.22,backbeat);
        if(count===2&&turnaround)hit('snare',count+swing,.034);
        break;
      case 'uptown': {
        const approach=changing ? (nextRoot-root+11)%12 : bar%2===0 ? 9 : 10;
        bass(count,[0,bar%2===0?4:7,bar%2===0?7:4,approach][count],count===0?.35:.27,.82);
        if(backbeat)chord(late,.20,.28,count===3);
        if(count===2&&turnaround)chord(count+swing,.12,.23,true);
        break;
      }
    }
  }
}

function getLickPositions(notes){
  const base=soloPositions[0];
  const raiseOctave=notes.some(([offset,,technique])=>
    base.midi+offset<=STRING_MIDI[5] && (base.midi+offset<STRING_MIDI[5]||technique==='vibrato'||technique==='bend'));
  let previous=base;
  return notes.map(([offset,,technique])=>{
    const needsFretted=technique==='bend'||technique==='vibrato';
    const patternNote=soloPositions.find(pos=>pos.midi===base.midi+offset);
    if(patternNote&&!raiseOctave&&(!needsFretted||patternNote.fret>0)){
      previous=patternNote;
      return previous;
    }
    const midi=base.midi+offset+(raiseOctave?12:0);
    const options=STRING_MIDI.map((open,string)=>({midi,string,fret:midi-open}))
      .filter(pos=>pos.fret>=(needsFretted?1:0)&&pos.fret<=12);
    const distance=pos=>Math.abs(pos.fret-base.fret)+Math.abs(pos.fret-previous.fret)+Math.abs(pos.string-previous.string);
    previous=options.sort((a,b)=>distance(a)-distance(b))[0];
    return previous;
  });
}

function scheduleSoloPhrase(engine,notes,end,start,beat){
  const positions=getLickPositions(notes);
  notes.forEach(([,onset,technique],i)=>{
    const duration=((notes[i+1]?.[1]??end)-onset)*beat;
    const position=positions[i], at=start+onset*beat;
    if(technique==='tremolo'){
      const subdivision=beat/4;
      const accents=[.68,.45,.54,.46];
      for(let pick=0;pick*subdivision<duration-.01;pick++){
        const offset=pick*subdivision+(pick%2?.006:0);
        const tail=Math.min(subdivision*1.14,duration-offset);
        trackBackingSource(scheduleGuitar(engine,position.midi,position.string,at+offset,accents[pick%4],tail,undefined,true));
      }
    }else{
      trackBackingSource(scheduleGuitar(engine,position.midi,position.string,at,.72,duration,technique,true));
    }
    soloTimers.push(setTimeout(()=>highlightSoloPosition(position,duration*.9,technique),Math.max(0,(at-engine.ctx.currentTime)*1000)));
  });
}

async function playLick(name){
  stopSolo();
  const timers=soloTimers;
  const engine=getAudio();
  if(engine?.ctx.state==='suspended')await engine.ctx.resume().catch(()=>{});
  const loaded=await loadElectricSamples();
  if(timers!==soloTimers)return;
  if(!loaded){document.querySelector('#soloTechnique').textContent='Electric guitar audio could not load. Try again.';return}
  const {bpm,notes,end}=SOLO_LICKS[name];
  scheduleSoloPhrase(engine,notes,end,engine.ctx.currentTime+.08,60/bpm);
}

async function playRockPickup(bpm){
  stopSolo();
  const timers=soloTimers;
  const engine=getAudio();
  if(engine?.ctx.state==='suspended')await engine.ctx.resume().catch(()=>{});
  const loaded=await loadElectricSamples();
  if(timers!==soloTimers)return;
  const status=document.querySelector('#riffStatus');
  if(!loaded){status.textContent='Electric guitar audio could not load. Try again.';return}
  const start=engine.ctx.currentTime+.16, beatSeconds=60/bpm;
  const highlight=(notes,label,at)=>{
    timers.push(setTimeout(()=>{
      document.querySelectorAll('#riffBoard .playing,.circle-segment.riff-playing').forEach(el=>el.classList.remove('playing','riff-playing'));
      for(const [string,fret] of notes){
        document.querySelector(`#riffBoard [data-string="${string}"][data-fret="${fret}"]`).classList.add('playing');
        document.querySelector(`.circle-segment[data-key-index="${idx(noteAt(string,fret))}"]`)?.classList.add('riff-playing');
      }
      status.textContent=label;
    },Math.max(0,(at-engine.ctx.currentTime)*1000)));
  };
  ROCK_INTRO.forEach(({notes,beat,length,label})=>{
    const at=start+beat*beatSeconds;
    const slide=notes[0][2]==='slide';
    const sustain=length*beatSeconds;
    const leadIn=slide?RIFF_SLIDE_SECONDS:0;
    if(slide)highlight([[5,RIFF_SLIDE_FROM]],'Low E string · slide from fret 5 to fret 7',at-leadIn);
    notes.forEach(([string,fret,technique],voice)=>{
      const level=technique==='muted'?.45:notes===RIFF_E_MAJOR?1:notes===RIFF_E5?.9:.72;
      trackBackingSource(scheduleGuitar(engine,STRING_MIDI[string]+fret,string,at-leadIn+voice*.005,level/Math.sqrt(notes.length),sustain+leadIn,technique,true));
    });
    highlight(notes,label,at);
  });
  timers.push(setTimeout(stopSolo,Math.max(0,(start+5.5*beatSeconds-engine.ctx.currentTime)*1000)));
}

async function playBlues(withLead){
  stopSolo();
  const timers=soloTimers;
  const engine=getAudio();
  if(engine?.ctx.state==='suspended')await engine.ctx.resume().catch(()=>{});
  const loaded=await loadElectricSamples();
  if(timers!==soloTimers)return;
  const status=document.querySelector('#bluesStatus');
  if(!loaded){status.textContent='The guitar audio could not load. Try playing again.';return}
  document.querySelector('#stopBlues').disabled=false;
  const groove=document.querySelector('#bluesBacking').value;
  const beat=60/BLUES_GROOVES[groove].bpm;
  const root=40+(idx(soloKey)-4+12)%12;
  const startTime=engine.ctx.currentTime+.12;
  const visualDelay=seconds=>Math.max(0,(startTime+seconds-engine.ctx.currentTime)*1000);
  BLUES_FORM.forEach((offset,bar)=>{
    const start=bar*4*beat;
    const chordRoot=root+offset;
    const nextRoot=root+(BLUES_FORM[bar+1]??0);
    scheduleBluesBar(engine,groove,chordRoot,nextRoot,startTime+start,beat,bar);
    const card=document.querySelector('[data-blues-bar="'+bar+'"]');
    timers.push(setTimeout(()=>{
      document.querySelector('#bluesBars .playing')?.classList.remove('playing');
      card.classList.add('playing');
      status.textContent=card.textContent;
    },visualDelay(start)));
    if(withLead && BLUES_LEAD[bar].length){
      scheduleSoloPhrase(engine,BLUES_LEAD[bar],3.85,startTime+start+.042,beat);
    }
  });
  timers.push(setTimeout(()=>{
    stopSolo();
    status.textContent='12 bars complete.';
  },visualDelay(BLUES_FORM.length*4*beat+.25)));
}

function showRule(rule){
  const board=document.querySelector('#learnBoard');if(!board)return;board.querySelectorAll('.teaching-highlight').forEach(el=>el.classList.remove('teaching-highlight'));const strings=rule==='e-strings'?[0,5]:rule==='octaves'?[5,4,3,2]:[2,0];strings.forEach(s=>board.querySelectorAll(`[data-target="true"][data-string="${s}"]`).forEach(cell=>cell.classList.add('teaching-highlight')));board.dataset.teachingRule=rule;
}
function clearRule(){const board=document.querySelector('#learnBoard');if(!board)return;board.querySelectorAll('.teaching-highlight').forEach(el=>el.classList.remove('teaching-highlight'));delete board.dataset.teachingRule}

document.querySelectorAll('.view-tab[data-view]').forEach(btn=>btn.addEventListener('click',()=>{view=btn.dataset.view;document.querySelectorAll('.view-tab[data-view]').forEach(b=>b.classList.toggle('active',b===btn));document.querySelector('#learnBoard').classList.toggle('anchor-hidden',view==='anchors')}));
document.querySelector('#traceToggle').addEventListener('click',e=>{traceConnections=!traceConnections;e.currentTarget.classList.toggle('active',traceConnections);e.currentTarget.setAttribute('aria-pressed',traceConnections);document.querySelector('#learnBoard').classList.toggle('connections-off',!traceConnections)});
document.querySelectorAll('[data-memory]').forEach(button=>button.addEventListener('click',()=>{learnMemory=button.dataset.memory==='hide';document.querySelectorAll('[data-memory]').forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',active)});buildBoard(document.querySelector('#learnBoard'))}));
document.querySelectorAll('[data-rule]').forEach(card=>{card.addEventListener('mouseenter',()=>showRule(card.dataset.rule));card.addEventListener('mouseleave',clearRule);card.addEventListener('focus',()=>showRule(card.dataset.rule));card.addEventListener('blur',clearRule)});
document.querySelector('#resetQuiz').addEventListener('click',resetQuiz);
document.querySelector('#nextNote').addEventListener('click',()=>{const next=NOTES[(NOTES.indexOf(target)+1)%NOTES.length];setTarget(next);document.querySelector('.picker-panel').scrollIntoView({behavior:'smooth'})});
document.querySelector('#heroNote').addEventListener('click',()=>document.querySelector('.picker-panel').scrollIntoView({behavior:'smooth'}));
document.querySelectorAll('#triadQuality button').forEach(btn=>btn.addEventListener('click',()=>{harmonyQuality=btn.dataset.quality;renderTheory()}));
document.querySelectorAll('#chordMenu button').forEach(btn=>btn.addEventListener('click',()=>{chordType=btn.dataset.chord;renderChordLab()}));
function playVoicing(spacing){
  triadVoicings[voicingIndex].forEach(({midi,s,role},i)=>{
    playSample(midi,s,i*spacing,.78);
    animateToneRole(role,i*spacing);
    animateRoleBoard(role,i*spacing);
  });
}

document.querySelector('#playTriad').addEventListener('click',()=>{
  voicingIndex=nextVoicing;
  nextVoicing=(nextVoicing+1)%triadVoicings.length;
  buildRoleBoard();
  const cells=[...document.querySelectorAll('#intervalBoard .role-route-cell')];
  const scroll=cells[0].closest('.fretboard-scroll');
  const boardBox=scroll.getBoundingClientRect();
  if(cells.some(cell=>cell.getBoundingClientRect().left<boardBox.left || cell.getBoundingClientRect().right>boardBox.right)){
    scroll.scrollLeft=Math.max(0,Math.min(...cells.map(cell=>cell.offsetLeft))-18);
  }
  playVoicing(.025);
});
document.querySelector('#playArpeggio').addEventListener('click',()=>playVoicing(.42));
document.querySelector('#strumChord').addEventListener('click',()=>playSelectedChord());
document.querySelector('#playChordRecipe').addEventListener('click',playFormula);
function playRootInterval(separate=false){
  const root=60+idx(target);
  playPitch(root,0,.78);
  playPitch(root+selectedInterval,separate?.55:0,.72);
}
document.querySelector('#playInterval').addEventListener('click',()=>playRootInterval());
document.querySelector('#playIntervalSeparate').addEventListener('click',()=>playRootInterval(true));
document.querySelector('#playProgression').addEventListener('click',playCircleProgression);
document.querySelectorAll('[data-direction]').forEach(button=>button.addEventListener('click',()=>{clearProgressionAnimation();circleDirection=button.dataset.direction;renderCircle()}));
document.querySelector('#playFifths').addEventListener('click',playWheel);
document.querySelector('#playFourths').addEventListener('click',playWheel);
document.querySelectorAll('[data-lick]').forEach(button=>button.addEventListener('click',()=>playLick(button.dataset.lick)));
buildRiffBoard();
document.querySelector('#playRockRiff').addEventListener('click',()=>playRockPickup(89));
document.querySelector('#playRockSlow').addEventListener('click',()=>playRockPickup(60));
document.querySelector('#riffCircle').addEventListener('click',()=>{
  showRiffRelation=true;
  setTarget('E');
});
document.querySelector('#loadBluesVideo').addEventListener('click',event=>{
  const frame=document.createElement('iframe');
  frame.src='https://www.youtube-nocookie.com/embed/kvHPOzDoCbQ';
  frame.title='15 Essential Blues Guitar Licks with Bobby Harrison';
  frame.allowFullscreen=true;
  document.querySelector('#bluesVideo').replaceChildren(frame);
  event.currentTarget.disabled=true;
  event.currentTarget.textContent='Video loaded';
});
document.querySelectorAll('[data-solo-scale]').forEach(button=>button.addEventListener('click',()=>{
  soloScale=button.dataset.soloScale;
  renderSoloScale();
}));
document.querySelector('#playBlues').addEventListener('click',()=>playBlues(true));
document.querySelector('#playBluesBacking').addEventListener('click',()=>playBlues(false));
document.querySelector('#stopBlues').addEventListener('click',stopSolo);
document.querySelector('#bluesBacking').addEventListener('change',event=>{
  stopSolo();
  document.querySelector('#bluesBackingDescription').textContent=BLUES_GROOVES[event.currentTarget.value].description;
});
document.querySelector('#playMode').addEventListener('click',playSelectedMode);
setTarget('C');
try{
  const completedNote=localStorage.getItem(SOLO_STORAGE_KEY);
  if(NOTES.includes(completedNote))showSoloBonus(completedNote);
}catch{}
