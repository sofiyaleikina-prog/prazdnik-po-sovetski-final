const screens = [...document.querySelectorAll('.screen')];
const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
let musicEnabled = true;
function startMusic(){if(!musicEnabled)return;music.play().catch(()=>{});}
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo(0,0);if(id!=='home')startMusic();}
document.getElementById('startBtn').addEventListener('click',()=>{startMusic();show('menu')});
musicToggle.addEventListener('click',()=>{musicEnabled=!musicEnabled;if(musicEnabled){startMusic();musicToggle.textContent='♫';musicToggle.setAttribute('aria-label','Выключить музыку')}else{music.pause();musicToggle.textContent='♪';musicToggle.setAttribute('aria-label','Включить музыку')}});
document.querySelectorAll('[data-home]').forEach(b=>b.addEventListener('click',()=>show('home')));
document.querySelectorAll('[data-menu]').forEach(b=>b.addEventListener('click',()=>show('menu')));
document.querySelectorAll('[data-round]').forEach(b=>b.addEventListener('click',()=>{show(b.dataset.round);if(b.dataset.round==='time')buildTimeBoard();if(b.dataset.round==='whatnext')startWhatNextRound();if(b.dataset.round==='guessphrase')startSymbolRound()}));
// Round 4 — one independently preloaded picture per riddle.
const symbolImages = [
  {src:'symbol-01-bayan.png', alt:'Коза с баяном и удивлённый деревенский мужчина'},
  {src:'symbol-02-garden.png', alt:'Козёл забирается в огород с грядками'},
  {src:'symbol-03-milk.png', alt:'Бородатый козёл и пустое ведро из-под молока'},
  {src:'symbol-04-grandma.png', alt:'Мужчина подъезжает к бабушке на козе с телегой'},
  {src:'symbol-05-sidorov.png', alt:'Комичная сцена с козлом и облачком с именем Сидоров'}
];
let symbolIndex = 0;
const symbolImage = document.getElementById('symbolImage');
const symbolNext = document.getElementById('symbolNext');
// Warm the browser image cache before guests advance through the riddles.
symbolImages.forEach(item => { const preload = new Image(); preload.src = item.src; });
function renderSymbolImage(){
  if(!symbolImage || !symbolNext) return;
  const item = symbolImages[symbolIndex];
  const nextSrc = new URL(item.src, document.baseURI).href;
  if (symbolImage.src !== nextSrc) symbolImage.src = item.src;
  symbolImage.dataset.symbolIndex = String(symbolIndex);
  symbolImage.alt = `Картинка-загадка ${symbolIndex+1} из ${symbolImages.length}: ${item.alt}`;
  symbolImage.parentElement.classList.remove('symbol-image-enter');
  void symbolImage.parentElement.offsetWidth;
  symbolImage.parentElement.classList.add('symbol-image-enter');
  symbolNext.textContent = symbolIndex === symbolImages.length-1 ? '✦ Завершить раунд ✦' : '✦ Следующая картинка ✦';
}
function startSymbolRound(){
  symbolIndex = 0;
  renderSymbolImage();
}
if(symbolNext){
  symbolNext.onclick = () => {
    const current = Number(symbolImage?.dataset.symbolIndex ?? symbolIndex);
    if(current < symbolImages.length - 1){
      symbolIndex = current + 1;
      renderSymbolImage();
    } else {
      startSymbolRound();
      show('menu');
    }
  };
  renderSymbolImage();
}

// Soft snowfall on the title screen and the round-selection menu.
const menuSnow=document.getElementById('menuSnow');
if(menuSnow){for(let i=0;i<42;i++){const flake=document.createElement('span');flake.className='menu-flake';flake.textContent=['❄','✦','❅'][i%3];flake.style.left=(Math.random()*100)+'%';flake.style.animationDuration=(9+Math.random()*12)+'s';flake.style.animationDelay=(-Math.random()*20)+'s';flake.style.setProperty('--drift',((Math.random()*70)-35)+'px');flake.style.fontSize=(9+Math.random()*9)+'px';menuSnow.appendChild(flake)}}
const snowLayer=document.getElementById('snowLayer');
for(let i=0;i<55;i++){const flake=document.createElement('span');flake.className='snowflake';flake.textContent=['❄','✦','·'][i%3];flake.style.left=(Math.random()*100)+'%';flake.style.animationDuration=(7+Math.random()*11)+'s';flake.style.animationDelay=(-Math.random()*18)+'s';flake.style.setProperty('--drift',((Math.random()*90)-45)+'px');flake.style.opacity=(.35+Math.random()*.65).toFixed(2);snowLayer.appendChild(flake)}
// Pause background music whenever a video is played; resume it when playback ends.
document.addEventListener('play',e=>{if(e.target instanceof HTMLVideoElement)music.pause()},true);
document.addEventListener('pause',e=>{if(e.target instanceof HTMLVideoElement)startMusic()},true);
document.addEventListener('ended',e=>{if(e.target instanceof HTMLVideoElement)startMusic()},true);
// Gentle snowfall on the first round screen.
const filmSnow = document.getElementById('filmSnow');
if (filmSnow) {
  for (let i = 0; i < 34; i++) {
    const flake = document.createElement('span');
    flake.className = 'film-snowflake';
    flake.textContent = ['❄', '❅', '✦', '·'][i % 4];
    flake.style.left = (Math.random() * 100) + '%';
    flake.style.animationDuration = (10 + Math.random() * 13) + 's';
    flake.style.animationDelay = (-Math.random() * 20) + 's';
    flake.style.setProperty('--drift', ((Math.random() * 70) - 35) + 'px');
    flake.style.fontSize = (8 + Math.random() * 10) + 'px';
    flake.style.opacity = (0.25 + Math.random() * 0.45).toFixed(2);
    filmSnow.appendChild(flake);
  }
}

// Round 1: three Soviet films, three clue cards per film and one Friend Help for the whole round.
const filmTasks=[
 {answer:'Бриллиантовая рука',clues:[
  {caption:'ПУГОВИЦЫ',image:'clue-buttons-turquoise.jpg'},
  {caption:'ПИСТОЛЕТ',image:'clue-pistol-classic.jpg'},
  {caption:'ГИПС',image:'clue-hand-cast.jpg'}
 ],help:{caption:'ЧЕМОДАН С ДЕНЬГАМИ',image:'clue-suitcase-money.jpg'}},
 {answer:'Служебный роман',clues:[
  {caption:'ЧАСЫ С КУКУШКОЙ',image:'clue-cuckoo-clock.jpg'},
  {caption:'КАЛЬКУЛЯТОР',image:'clue-adding-machine.jpg'},
  {caption:'КРАСНЫЕ САПОГИ',image:'clue-red-boots.jpg'}
 ],help:{caption:'ТАБЛИЧКА «МЫМРА»',image:'clue-plaque-mymra.jpg'}},
 {answer:'Старики-разбойники',clues:[
  {caption:'ИНВАЛИДНАЯ КОЛЯСКА',image:'clue-wheelchair.jpg'},
  {caption:'СТАРИННЫЙ СЕЙФ',image:'clue-antique-safe.jpg'},
  {caption:'МИЛИЦЕЙСКАЯ ФУРАЖКА',image:'clue-militia-cap.jpg'}
 ],help:{caption:'ТАБЛИЧКА «ПЕНСИЯ»',image:'clue-plaque-pension.jpg'}}
];
let filmIndex=0;
let friendHelpUsed=false;
let revealedFilmAnswer=false;
let openedClues=0;
function makeClueCard(clue,index,isHelp=false){
 const card=document.createElement('button');
 card.type='button';card.className='clue-card';card.setAttribute('aria-label',isHelp?'Дополнительная улика — открыть':'Открыть улику '+(index+1));
 card.innerHTML=`<span class="clue-card-inner"><span class="clue-back"><span class="clue-star">✦</span><span class="clue-back-label">${isHelp?'ПОМОЩЬ ДРУГА':'УЛИКА '+(index+1)}</span><span class="clue-back-symbol">❄</span><span class="clue-back-prompt">Нажми, чтобы открыть</span></span><span class="clue-front"><img src="${clue.image}" alt="${clue.caption}"><span class="clue-caption">${clue.caption}</span></span></span>`;
 card.addEventListener('click',()=>{if(card.classList.contains('revealed'))return;card.classList.add('revealed');card.setAttribute('aria-label',clue.caption);if(!isHelp){openedClues++;document.getElementById('openedCount').textContent=`Открыто улик: ${openedClues} из 3`;}});
 if(isHelp)card.classList.add('help-clue-card');
 return card;
}
function renderFilm(){
 const task=filmTasks[filmIndex];openedClues=0;revealedFilmAnswer=false;
 document.getElementById('filmCount').textContent=`ФИЛЬМ ${filmIndex+1} ИЗ 3`;
 document.getElementById('openedCount').textContent='Открыто улик: 0 из 3';
 document.getElementById('clueGrid').replaceChildren(...task.clues.map((clue,i)=>makeClueCard(clue,i)));
 document.getElementById('filmAnswer').classList.add('hidden');
 document.getElementById('filmAnswerTitle').textContent=task.answer;
 document.getElementById('showFilmAnswer').classList.remove('hidden');
 document.getElementById('nextFilm').classList.add('hidden');
 document.getElementById('nextFilm').textContent=filmIndex===2?'ЗАВЕРШИТЬ РАУНД':'СЛЕДУЮЩИЙ ФИЛЬМ →';
 document.getElementById('helpMessage').classList.add('hidden');
 const helpButton=document.getElementById('helpFriend');
 helpButton.disabled=friendHelpUsed;helpButton.classList.toggle('used',friendHelpUsed);
 helpButton.innerHTML=friendHelpUsed?'✦ Помощь друга использована':'✦ Помощь друга <b>1</b>';
}
document.getElementById('helpFriend').addEventListener('click',()=>{
 if(friendHelpUsed)return;
 friendHelpUsed=true;
 const task=filmTasks[filmIndex];
 document.getElementById('clueGrid').appendChild(makeClueCard(task.help,3,true));
 document.getElementById('helpMessage').classList.remove('hidden');
 const b=document.getElementById('helpFriend');b.disabled=true;b.classList.add('used');b.textContent='✦ Помощь друга использована';
});
document.getElementById('showFilmAnswer').addEventListener('click',()=>{
 if(revealedFilmAnswer)return;
 revealedFilmAnswer=true;
 document.getElementById('filmAnswer').classList.remove('hidden');
 document.getElementById('showFilmAnswer').classList.add('hidden');
 document.getElementById('nextFilm').classList.remove('hidden');
});
document.getElementById('nextFilm').addEventListener('click',()=>{
 if(filmIndex<2){filmIndex++;renderFilm();}
 else {filmIndex=0;friendHelpUsed=false;renderFilm();show('menu');}
});
renderFilm();
// Round 2 — Machine Time: three clips, reveal each title after playback, reorder cassettes directly.
const timeStages = [
  {
    songs: [
      { id: 1, title: 'Чёрный бумер', year: 2004, src: 'round2-boomer-v2.mp4', color: 'red' },
      { id: 2, title: 'Зеленоглазое такси', year: 1987, src: 'round2-taxi-v2.mp4', color: 'blue' },
      { id: 3, title: 'Мальчик хочет в Тамбов', year: 2000, src: 'round2-tambov-v2.mp4', color: 'cream' }
    ],
    correctOrder: [2, 3, 1]
  },
  {
    songs: [
      { id: 1, title: 'Трава у дома', year: 1983, src: 'round2-gravity-home.mp4', color: 'red' },
      { id: 2, title: 'Музыка нас связала', year: 1989, src: 'round2-music-connected.mp4', color: 'blue' },
      { id: 3, title: 'Королева красоты', year: 1965, src: 'round2-beauty-queen.mp4', color: 'cream' }
    ],
    correctOrder: [3, 1, 2]
  }
];
let activeTimeStage = 0;
let timeSongs = timeStages[activeTimeStage].songs;
let correctTimeOrder = timeStages[activeTimeStage].correctOrder;
let timeOrder = [1, 2, 3];
const timeWatched = new Set();
let timeCurrentId = null;
let timeDragId = null;
let timeRoundComplete = false;
const timeBoard = document.getElementById('timeBoard');
const timeVideo = document.getElementById('timeVideo');
const timeVideoOverlay = document.getElementById('timeVideoOverlay');
// Keep the modal outside the animated round section so position:fixed covers the whole browser viewport.
if (timeVideoOverlay && timeVideoOverlay.parentElement !== document.body) document.body.appendChild(timeVideoOverlay);
const checkTimeOrder = document.getElementById('checkTimeOrder');
const songById = id => timeSongs.find(song => song.id === id);

function renderTimeBoard() {
  timeBoard.replaceChildren();
  timeOrder.forEach((id, position) => {
    const song = songById(id);
    const card = document.createElement('article');
    card.className = `cassette-card cassette-${song.color}`;
    card.dataset.songId = String(id);
    card.draggable = true;
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Кассета номер ${id}. Нажми, чтобы посмотреть клип; перетаскивай, чтобы поменять местами.`);
    card.innerHTML = `
      <div class="cassette-shell">
        <div class="cassette-topline"><span class="cassette-screw"></span><span class="cassette-number">${id}</span><span class="cassette-screw"></span></div>
        <div class="cassette-label"></div>
        <div class="cassette-stripes"></div>
        <div class="cassette-window"><i class="reel"></i><i class="tape-window"></i><i class="reel"></i></div>
        <div class="cassette-bottom"><i></i><i></i><i></i><i></i></div>
      </div>
      <div class="cassette-song-title ${timeWatched.has(id) ? '' : 'not-revealed'}">${timeWatched.has(id) ? song.title : ''}</div>`;
    card.addEventListener('click', () => {
      if (!card.dataset.dragged) playTimeClip(id);
      card.dataset.dragged = '';
    });
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playTimeClip(id); } });
    card.addEventListener('dragstart', e => { timeDragId = id; card.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(id)); });
    card.addEventListener('dragend', () => { card.classList.remove('dragging'); timeDragId = null; });
    // Touch-friendly direct swapping: drag one cassette over another on a touchscreen.
    let touchStart = null;
    card.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'touch' || timeRoundComplete) return;
      touchStart = { x: e.clientX, y: e.clientY, moved: false };
    });
    card.addEventListener('pointermove', e => {
      if (!touchStart || e.pointerType !== 'touch') return;
      if (Math.hypot(e.clientX-touchStart.x, e.clientY-touchStart.y) > 12) {
        touchStart.moved = true; card.classList.add('dragging');
      }
    });
    card.addEventListener('pointerup', e => {
      if (!touchStart || e.pointerType !== 'touch') return;
      if (touchStart.moved) {
        card.dataset.dragged = 'yes';
        card.classList.remove('dragging');
        const target = document.elementFromPoint(e.clientX,e.clientY)?.closest('.cassette-card');
        if (target && target !== card) swapTimeCards(id, Number(target.dataset.songId));
      }
      touchStart = null;
    });
    card.addEventListener('pointercancel', () => { touchStart = null; card.classList.remove('dragging'); });
    card.addEventListener('dragover', e => { e.preventDefault(); card.classList.add('drag-over'); });
    card.addEventListener('dragleave', () => card.classList.remove('drag-over'));
    card.addEventListener('drop', e => { e.preventDefault(); card.classList.remove('drag-over'); const from = Number(e.dataTransfer.getData('text/plain') || timeDragId); swapTimeCards(from, id); });
    timeBoard.appendChild(card);
  });
}
function swapTimeCards(fromId, toId) {
  if (!fromId || fromId === toId || timeRoundComplete) return;
  const from = timeOrder.indexOf(fromId), to = timeOrder.indexOf(toId);
  if (from < 0 || to < 0) return;
  [timeOrder[from], timeOrder[to]] = [timeOrder[to], timeOrder[from]];
  renderTimeBoard();
}
function playTimeClip(id) {
  if (timeRoundComplete) return;
  const song = songById(id);
  timeCurrentId = id;
  const overlay = timeVideoOverlay;
  overlay.classList.remove('hidden');
  document.body.classList.add('video-open');
  timeVideo.pause();
  timeVideo.preload = 'auto';
  timeVideo.src = song.src;
  timeVideo.load();
  const beginPlayback = () => {
    timeVideo.removeEventListener('canplay', beginPlayback);
    timeVideo.play().catch(() => {
      // Keep native controls available if the browser blocks scripted playback.
      timeVideo.setAttribute('controls', '');
    });
  };
  timeVideo.addEventListener('canplay', beginPlayback, { once: true });
  if (timeVideo.readyState >= 3) beginPlayback();
  document.querySelectorAll('.cassette-card').forEach(card => card.classList.toggle('currently-playing', Number(card.dataset.songId) === id));
}
function closeTimeVideoOverlay() {
  const overlay = timeVideoOverlay;
  timeVideo.pause();
  overlay.classList.add('hidden');
  document.body.classList.remove('video-open');
}
document.getElementById('closeTimeVideo').addEventListener('click', closeTimeVideoOverlay);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && timeVideoOverlay && !timeVideoOverlay.classList.contains('hidden')) closeTimeVideoOverlay();
});
timeVideo.addEventListener('ended', () => {
  if (timeCurrentId !== null) {
    timeWatched.add(timeCurrentId);
    closeTimeVideoOverlay();
    timeCurrentId = null;
    renderTimeBoard();
    checkTimeOrder.disabled = timeWatched.size !== 3;
    document.getElementById('timeHint').textContent = '';
  }
});
function buildTimeBoard() {
  if (timeBoard.dataset.ready) return;
  timeBoard.dataset.ready = '1';
  renderTimeBoard();
  const snow = document.getElementById('timeSnow');
  if (snow && !snow.children.length) {
    for (let i = 0; i < 38; i++) {
      const flake = document.createElement('span'); flake.className = 'time-snowflake'; flake.textContent = ['❄','❅','✦'][i%3];
      flake.style.left = `${Math.random()*100}%`; flake.style.animationDuration = `${10+Math.random()*12}s`; flake.style.animationDelay = `${-Math.random()*18}s`; flake.style.setProperty('--drift', `${Math.random()*60-30}px`); snow.appendChild(flake);
    }
  }
}
// Full-screen visual effects: a real animated snow squall for a wrong order and fireworks for a correct one.
function ensureTimeEffects() {
  let layer = document.getElementById('timeEffects');
  if (!layer) { layer = document.createElement('div'); layer.id = 'timeEffects'; layer.className = 'time-effects hidden'; layer.setAttribute('aria-hidden', 'true'); document.body.appendChild(layer); }
  return layer;
}
function showTimeBlizzard() {
  const layer = ensureTimeEffects();
  layer.replaceChildren(); layer.className = 'time-effects time-blizzard';
  for (let i = 0; i < 145; i++) {
    const flake = document.createElement('i'); flake.className = 'blizzard-flake';
    flake.textContent = ['❄','❅','✦','·'][i % 4];
    flake.style.left = `${Math.random()*120-10}%`;
    flake.style.setProperty('--size', `${8+Math.random()*22}px`);
    flake.style.setProperty('--duration', `${.55+Math.random()*1.25}s`);
    flake.style.setProperty('--delay', `${Math.random()*.7}s`);
    flake.style.setProperty('--sway', `${-220+Math.random()*440}px`);
    flake.style.opacity = `${.35+Math.random()*.65}`;
    layer.appendChild(flake);
  }
  return layer;
}
function showTimeFireworks() {
  const layer = ensureTimeEffects(); layer.replaceChildren(); layer.className = 'time-effects time-fireworks';
  for (const [x,y] of [[20,28],[50,18],[78,30],[36,55],[68,58]]) {
    const burst = document.createElement('div'); burst.className = 'firework-burst'; burst.style.left = `${x}%`; burst.style.top = `${y}%`;
    for (let i=0;i<30;i++) { const spark=document.createElement('i'); spark.style.setProperty('--angle', `${i*12}deg`); spark.style.setProperty('--distance', `${55+Math.random()*95}px`); spark.style.setProperty('--delay', `${Math.random()*.25}s`); burst.appendChild(spark); }
    layer.appendChild(burst);
  }
  setTimeout(()=>{layer.className='time-effects hidden';layer.replaceChildren();},2600);
}

const nextTimeStage = document.getElementById('nextTimeStage');
function finishTimeStage() {
  timeRoundComplete = true;
  checkTimeOrder.classList.add('hidden');
  if (activeTimeStage === 0) nextTimeStage.classList.remove('hidden');
}
function startSecondTimeStage() {
  activeTimeStage = 1;
  timeSongs = timeStages[activeTimeStage].songs;
  correctTimeOrder = timeStages[activeTimeStage].correctOrder;
  timeOrder = [1, 2, 3];
  timeWatched.clear();
  timeCurrentId = null;
  timeDragId = null;
  timeRoundComplete = false;
  renderTimeBoard();
  document.getElementById('timeStageLabel').textContent = 'ЗАДАНИЕ 2 ИЗ 2';
  checkTimeOrder.disabled = true;
  checkTimeOrder.classList.remove('hidden');
  nextTimeStage.classList.add('hidden');
}
nextTimeStage.addEventListener('click', startSecondTimeStage);

checkTimeOrder.addEventListener('click', () => {
  if (checkTimeOrder.disabled || timeRoundComplete) return;
  const correct = timeOrder.join(',') === correctTimeOrder.join(',');
  if (correct) {
    finishTimeStage();
    showTimeFireworks();
  } else {
    checkTimeOrder.disabled = true;
    const storm = showTimeBlizzard();
    timeBoard.classList.add('snowstorm');
    setTimeout(() => {
      timeOrder = [...correctTimeOrder];
      renderTimeBoard();
      timeBoard.classList.remove('snowstorm');
      storm.className = 'time-effects hidden';
      storm.replaceChildren();
      finishTimeStage();
    }, 2600);
  }
});


// Round 3 — "Что было дальше?": continuous clips pause at their agreed timestamps.
const whatNextVideo = document.getElementById('whatnextVideo');
const whatNextVideoWrap = document.getElementById('whatnextVideoWrap');
const whatNextChoices = document.getElementById('whatnextChoices');
const whatNextResult = document.getElementById('whatnextResult');
const whatNextEnded = document.getElementById('whatnextEnded');
const whatNextNextTask = document.getElementById('whatnextNextTask');
const whatNextQuestionTag = document.getElementById('whatnextQuestionTag');
const whatNextPrompt = document.getElementById('whatnextPrompt');
const whatNextTasks = [
  {
    video: 'whatnext-01.mp4', pauseAt: 19,
    prompt: 'Какая фраза прозвучит дальше?',
    answers: {
      A: 'Больше никогда не буду пить.',
      B: 'В следующий Новый год я обязательно пойду в баню.',
      C: 'Надя, налей мне ещё.'
    }, correct: 'B'
  },
  {
    video: 'whatnext-02.mp4', pauseAt: 10,
    prompt: 'Как продолжит свою реплику Огурцов?',
    answers: {
      A: 'Я и сам шутить не люблю, и людям не дам.',
      B: 'Я и сам веселиться не люблю, и другим не позволю.',
      C: 'Я не люблю беспорядок и не потерплю его на празднике.'
    }, correct: 'A'
  },
  {
    video: 'whatnext-03.mp4', pauseAt: 15.5,
    prompt: 'Что произойдёт дальше?',
    answers: {
      A: 'Троица расцепит руки и пропустит Нину.',
      B: 'Трус начнёт нелепо извиваться и упадёт на колени.',
      C: 'Шурик выбежит на дорогу и остановит машину.'
    }, correct: 'B'
  },
  {
    video: 'whatnext-04.mp4', pauseAt: 10,
    prompt: 'Что ответит Трус?',
    answers: {
      A: 'Который час?',
      B: 'Где ближайшая аптека?',
      C: 'Как пройти в библиотеку?'
    }, correct: 'C'
  }
];
let whatNextTaskIndex = 0;
let whatNextTask = whatNextTasks[0];
let whatNextQuestionPaused = false;
let whatNextAnswered = false;
let whatNextCutoffHandled = false;

function renderWhatNextChoices() {
  const letters = {A:'А', B:'Б', C:'В'};
  whatNextChoices.replaceChildren();
  Object.entries(whatNextTask.answers).forEach(([key, answer]) => {
    const button = document.createElement('button');
    button.className = 'whatnext-choice';
    button.type = 'button';
    button.dataset.choice = key;
    const letter = document.createElement('span');
    letter.className = 'choice-letter';
    letter.textContent = letters[key];
    const text = document.createElement('span');
    text.textContent = answer;
    button.append(letter, text);
    button.addEventListener('click', () => chooseWhatNextAnswer(key));
    whatNextChoices.appendChild(button);
  });
}
function startWhatNextTask(index) {
  whatNextTaskIndex = index;
  whatNextTask = whatNextTasks[index];
  whatNextQuestionPaused = false;
  whatNextAnswered = false;
  whatNextCutoffHandled = false;
  whatNextQuestionTag.textContent = `ЗАДАНИЕ ${index + 1}`;
  whatNextPrompt.textContent = whatNextTask.prompt;
  renderWhatNextChoices();
  whatNextChoices.classList.add('hidden');
  whatNextResult.classList.add('hidden');
  whatNextResult.replaceChildren();
  whatNextEnded.classList.add('hidden');
  whatNextNextTask.classList.add('hidden');
  whatNextNextTask.textContent = index === whatNextTasks.length - 1 ? '✦ Завершить раунд ✦' : '✦ Следующее задание ✦';
  whatNextVideoWrap.classList.remove('hidden');
  whatNextVideo.pause();
  whatNextVideo.preload = 'auto';
  whatNextVideo.removeAttribute('src');
  // Attach the readiness listener BEFORE assigning/loading the new source.
  const playFromStart = () => {
    whatNextVideo.removeEventListener('canplay', playFromStart);
    whatNextVideo.play().catch(() => whatNextVideo.setAttribute('controls', ''));
  };
  whatNextVideo.addEventListener('canplay', playFromStart, { once: true });
  whatNextVideo.src = whatNextTask.video;
  whatNextVideo.load();
}
function startWhatNextRound() { startWhatNextTask(0); }
function pauseWhatNextForAnswer() {
  if (whatNextCutoffHandled || whatNextAnswered) return;
  whatNextCutoffHandled = true;
  whatNextQuestionPaused = true;
  whatNextVideo.pause();
  whatNextVideo.currentTime = whatNextTask.pauseAt;
  whatNextVideoWrap.classList.add('hidden');
  whatNextChoices.classList.remove('hidden');
}
function chooseWhatNextAnswer(picked) {
  if (whatNextAnswered) return;
  whatNextAnswered = true;
  const correct = picked === whatNextTask.correct;
  const letters = {A:'А', B:'Б', C:'В'};
  const formatAnswer = key => `${letters[key]}. ${whatNextTask.answers[key]}`;
  whatNextChoices.classList.add('hidden');
  whatNextResult.replaceChildren();
  const selected = document.createElement('div');
  selected.className = 'whatnext-answer-line ' + (correct ? 'is-correct' : 'is-selected-wrong');
  selected.innerHTML = `<span class="answer-caption">${correct ? 'ТВОЙ ОТВЕТ — ВЕРНО' : 'ТВОЙ ОТВЕТ'}</span>`;
  const selectedText = document.createElement('strong');
  selectedText.textContent = formatAnswer(picked);
  selected.appendChild(selectedText);
  whatNextResult.appendChild(selected);
  if (!correct) {
    const right = document.createElement('div');
    right.className = 'whatnext-answer-line is-correct';
    right.innerHTML = '<span class="answer-caption">ПРАВИЛЬНЫЙ ОТВЕТ</span>';
    const rightText = document.createElement('strong');
    rightText.textContent = formatAnswer(whatNextTask.correct);
    right.appendChild(rightText);
    whatNextResult.appendChild(right);
  }
  whatNextResult.classList.remove('hidden');
  whatNextVideoWrap.classList.remove('hidden');
  whatNextVideo.play().catch(() => whatNextVideo.setAttribute('controls', ''));
}
whatNextVideo.addEventListener('timeupdate', () => {
  if (!whatNextAnswered && !whatNextCutoffHandled && whatNextVideo.currentTime >= whatNextTask.pauseAt) pauseWhatNextForAnswer();
});
whatNextVideo.addEventListener('ended', () => {
  if (whatNextAnswered) {
    whatNextEnded.classList.remove('hidden');
    whatNextNextTask.classList.remove('hidden');
  } else if (!whatNextCutoffHandled) pauseWhatNextForAnswer();
});
whatNextNextTask.addEventListener('click', () => {
  if (whatNextTaskIndex < whatNextTasks.length - 1) startWhatNextTask(whatNextTaskIndex + 1);
  else show('menu');
});

// Snowfall for the third round, matching the first two rounds.
const whatNextSnow = document.getElementById('whatnextSnow');
if (whatNextSnow) {
  for (let i = 0; i < 38; i++) {
    const flake = document.createElement('span');
    flake.className = 'whatnext-snowflake';
    flake.textContent = ['❄', '❅', '✦', '·'][i % 4];
    flake.style.left = (Math.random() * 100) + '%';
    flake.style.animationDuration = (10 + Math.random() * 13) + 's';
    flake.style.animationDelay = (-Math.random() * 20) + 's';
    flake.style.setProperty('--drift', ((Math.random() * 70) - 35) + 'px');
    flake.style.fontSize = (8 + Math.random() * 10) + 'px';
    flake.style.opacity = (0.25 + Math.random() * 0.5).toFixed(2);
    whatNextSnow.appendChild(flake);
  }
}
