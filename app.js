// Behavior extracted from the original HTML prototype.
(() => {
  'use strict';

  const root = document.documentElement;
  let wallTicking = false;
  let lastWallWidth = 0;
  let lastWallShift = 0;
  let lastWallLift = 0;

  function updateWallScroll(){
    const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / scrollable));
    const centered = progress - .5;
    const imageRatio = 5463 / 2592;
    const wallWidth = Math.round(Math.max(window.innerWidth * 1.58, window.innerHeight / imageRatio));
    const wallHeight = wallWidth * imageRatio;
    const wallStart = -340;
    const availableTravel = Math.max(0, wallHeight - window.innerHeight);
    const bottomReserve = Math.round(window.innerHeight * .52);
    const wallTravel = Math.max(0, availableTravel - Math.abs(wallStart) - bottomReserve);
    const wallShift = Math.round(wallStart + progress * -wallTravel);
    const wallLift = Math.round(centered * -72);

    if(wallWidth !== lastWallWidth){
      root.style.setProperty('--wall-bg-width', `${wallWidth}px`);
      lastWallWidth = wallWidth;
    }
    if(wallShift !== lastWallShift){
      root.style.setProperty('--wall-shift', `${wallShift}px`);
      lastWallShift = wallShift;
    }
    if(wallLift !== lastWallLift){
      root.style.setProperty('--wall-lift', `${wallLift}px`);
      lastWallLift = wallLift;
    }
    wallTicking = false;
  }

  function requestWallScroll(){
    if(wallTicking) return;
    wallTicking = true;
    requestAnimationFrame(updateWallScroll);
  }

  updateWallScroll();
  window.addEventListener('scroll', requestWallScroll, {passive:true});
  window.addEventListener('resize', requestWallScroll);

const leftRail = document.getElementById('leftRail');
  const rightRail = document.getElementById('rightRail');

  function makeBulbs(rail){
    for(let i=0;i<10;i++){
      const b=document.createElement('div');
      b.className='loader-bulb';
      rail.appendChild(b);
    }
  }
  makeBulbs(leftRail);
  makeBulbs(rightRail);

  const bulbs = Array.from(document.querySelectorAll('.loader-bulb')).sort(() => Math.random() - .5);
  bulbs.forEach((bulb, i)=>{
    setTimeout(()=>bulb.classList.add('on'), 160 + i * 58 + Math.random()*180);
  });

  setTimeout(()=>{
    document.getElementById('loader').classList.add('hide');
    document.getElementById('page').classList.add('ready');
  }, 1650);

  const revealObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting) entry.target.classList.add('visible');
    });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

  const mobileMotionQuery = window.matchMedia('(max-width: 760px)');
  const scrollAnimatedCards = Array.from(document.querySelectorAll('.task-card, .service-card'));
  let scrollCardObserver = null;

  function setupMobileScrollAnimations() {
    if (!scrollAnimatedCards.length) return;

    if (!('IntersectionObserver' in window)) {
      scrollAnimatedCards.forEach(card => card.classList.add('in-view'));
      return;
    }

    if (mobileMotionQuery.matches) {
      if (scrollCardObserver) return;

      scrollCardObserver = new IntersectionObserver((entries)=>{
        entries.forEach(entry=>{
          entry.target.classList.toggle('in-view', entry.isIntersecting);
        });
      }, {
        threshold:.36,
        rootMargin:'-8% 0px -18%'
      });

      scrollAnimatedCards.forEach(card=>scrollCardObserver.observe(card));
      return;
    }

    if (scrollCardObserver) {
      scrollCardObserver.disconnect();
      scrollCardObserver = null;
    }
    scrollAnimatedCards.forEach(card=>card.classList.remove('in-view'));
  }

  setupMobileScrollAnimations();
  if (mobileMotionQuery.addEventListener) {
    mobileMotionQuery.addEventListener('change', setupMobileScrollAnimations);
  } else if (mobileMotionQuery.addListener) {
    mobileMotionQuery.addListener(setupMobileScrollAnimations);
  }

  document.querySelectorAll('.faq-q').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      btn.closest('.faq-card').classList.toggle('open');
    });
  });



  // Projects: directional expansion, sibling hiding, and internal gallery
  const projectGrid = document.querySelector('.projects-grid');
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  projectCards.forEach(card => {
    const expanded = card.querySelector('.project-expanded');
    if (!expanded || projectCards.length < 2 || expanded.querySelector('.project-nav')) return;

    const nav = document.createElement('div');
    nav.className = 'project-nav';
    nav.innerHTML = `
      <button class="project-nav-btn project-nav-prev" type="button" data-project-step="-1">Предыдущий проект</button>
      <button class="project-nav-btn project-nav-next" type="button" data-project-step="1">Следующий проект</button>
    `;
    expanded.appendChild(nav);
  });

  function closeProject(card) {
    card.classList.remove('open', 'from-left', 'from-right');
    if (projectGrid) projectGrid.classList.remove('has-open');

    projectCards.forEach(other => {
      other.classList.remove('is-hiding', 'is-hidden');
    });
  }

  function hideProjectCard(card) {
    card.classList.remove('is-hiding');
    card.classList.add('is-hidden');
  }

  function openProject(card) {
    const side = card.dataset.side === 'right' ? 'right' : 'left';

    projectCards.forEach(other => {
      other.classList.remove('open', 'from-left', 'from-right');
    });

    if (projectGrid) projectGrid.classList.add('has-open');

    projectCards.forEach(other => {
      if (other !== card) {
        hideProjectCard(other);
      } else {
        other.classList.remove('is-hiding', 'is-hidden');
      }
    });

    card.classList.add('open', side === 'right' ? 'from-right' : 'from-left');
  }

  function openProjectByStep(card, step) {
    const currentIndex = projectCards.indexOf(card);
    if (currentIndex === -1) return;

    const targetIndex = (currentIndex + step + projectCards.length) % projectCards.length;
    const target = projectCards[targetIndex];
    if (target) openProject(target);
  }

  projectCards.forEach(card => {
    const preview = card.querySelector('.project-preview');

    function toggleCard() {
      if (card.classList.contains('open')) {
        closeProject(card);
      } else {
        openProject(card);
      }
    }

    preview.addEventListener('click', toggleCard);
    preview.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCard();
      }
    });
  });

  projectGrid?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-project-step]');
    if (!button) return;

    const card = button.closest('.project-card');
    if (!card) return;

    event.preventDefault();
    openProjectByStep(card, Number(button.dataset.projectStep));
  });

  document.querySelectorAll('[data-gallery]').forEach(gallery => {
    const main = gallery.querySelector('.project-main-photo');
    const label = gallery.querySelector('.project-main-label');
    const caption = gallery.querySelector('.project-main-caption');
    const thumbs = Array.from(gallery.querySelectorAll('.project-thumb'));

    thumbs.forEach(thumb => {
      thumb.addEventListener('click', (e) => {
        e.stopPropagation();
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        main.style.setProperty('--project-photo', thumb.dataset.img);
        label.textContent = thumb.dataset.label;
        if (caption) caption.textContent = thumb.dataset.caption || '';
      });
    });
  });

  // Wiring game
  const gameBoard = document.getElementById('gameBoard');
  const gameSvg = document.getElementById('gameSvg');
  const gameStatus = document.getElementById('gameStatus');
  const centerLamp = document.getElementById('centerLamp');
  const terminals = Array.from(document.querySelectorAll('.terminal'));
  const resetGame = document.getElementById('resetGame');
  const requiredCount = 5;

  if (gameBoard && gameSvg && gameStatus && centerLamp && resetGame && terminals.length && !window.matchMedia('(max-width: 760px)').matches) {
  let active = null;
  let tempPath = null;
  let connections = new Map();
  let usedTargets = new Set();

  function getPointFromClient(x,y){
    const r = gameBoard.getBoundingClientRect();
    return {x:x-r.left, y:y-r.top};
  }

  function getCenter(el){
    const r=el.getBoundingClientRect();
    const b=gameBoard.getBoundingClientRect();
    return {x:r.left-b.left+r.width/2, y:r.top-b.top+r.height/2};
  }

  function makeWire(color, p1, p2){
    const path=document.createElementNS('http://www.w3.org/2000/svg','path');
    const mx=(p1.x+p2.x)/2;
    path.setAttribute('d',`M ${p1.x} ${p1.y} C ${mx} ${p1.y}, ${mx} ${p2.y}, ${p2.x} ${p2.y}`);
    path.setAttribute('fill','none');
    path.setAttribute('stroke',color);
    path.setAttribute('stroke-width','6');
    path.setAttribute('stroke-linecap','round');
    path.setAttribute('opacity','.95');
    return path;
  }

  function colorOf(el){
    return getComputedStyle(el).getPropertyValue('--wire').trim();
  }

  function startDrag(el,e){
    if(el.classList.contains('done')) return;
    if(connections.has(el.dataset.id)) return;
    e.preventDefault();
    active=el;
    document.body.classList.add('dragging-wire');
    active.classList.add('dragging');
    const start=getCenter(active);
    const point=getPointFromClient(e.clientX,e.clientY);
    tempPath=makeWire(colorOf(active), start, point);
    gameSvg.appendChild(tempPath);
    document.addEventListener('pointermove', moveDrag);
    document.addEventListener('pointerup', endDrag);
  }

  function moveDrag(e){
    if(!active || !tempPath) return;
    const start=getCenter(active);
    const point=getPointFromClient(e.clientX,e.clientY);
    const mx=(start.x+point.x)/2;
    tempPath.setAttribute('d',`M ${start.x} ${start.y} C ${mx} ${start.y}, ${mx} ${point.y}, ${point.x} ${point.y}`);
  }

  function endDrag(e){
    document.removeEventListener('pointermove', moveDrag);
    document.removeEventListener('pointerup', endDrag);
    if(!active) return;

    active.classList.remove('dragging');
    const targetRaw = document.elementFromPoint(e.clientX,e.clientY);
    const target = targetRaw ? targetRaw.closest('.terminal') : null;

    if(!target || target === active || target.dataset.side === active.dataset.side){
      if(tempPath) tempPath.remove();
      gameStatus.classList.remove('good');
      gameStatus.textContent='Провод не подключён: отпустите его на подходящей точке назначения.';
      clearDrag();
      return;
    }

    const correct = active.dataset.match === target.dataset.id;
    const busy = usedTargets.has(target.dataset.id);

    if(!correct || busy || target.classList.contains('done')){
      if(tempPath) tempPath.remove();
      gameStatus.classList.remove('good');
      gameStatus.textContent = busy ? 'Эта точка уже занята другим проводом.' : 'Неверное соединение. Попробуйте ещё раз.';
      clearDrag();
      return;
    }

    const p1=getCenter(active);
    const p2=getCenter(target);
    const mx=(p1.x+p2.x)/2;
    tempPath.setAttribute('d',`M ${p1.x} ${p1.y} C ${mx} ${p1.y}, ${mx} ${p2.y}, ${p2.x} ${p2.y}`);
    connections.set(active.dataset.id, {target:target.dataset.id, path:tempPath});
    usedTargets.add(target.dataset.id);
    active.classList.add('done');
    target.classList.add('done');

    const count=connections.size;
    gameStatus.classList.add('good');
    gameStatus.textContent=`Верно. Соединено ${count} из ${requiredCount} линий.`;

    if(count===requiredCount){
      centerLamp.classList.add('on');
      gameStatus.textContent='Отлично! Схема собрана правильно, светильник включён.';
    }

    clearDrag(false);
  }

  function clearDrag(remove=true){
    if(remove && tempPath) tempPath.remove();
    document.body.classList.remove('dragging-wire');
    active=null;
    tempPath=null;
  }

  terminals.forEach(el=>el.addEventListener('pointerdown', (e)=>startDrag(el,e)));

  resetGame.addEventListener('click', ()=>{
    connections.forEach(item=>item.path.remove());
    connections.clear();
    usedTargets.clear();
    terminals.forEach(t=>t.classList.remove('done','dragging'));
    centerLamp.classList.remove('on');
    gameStatus.classList.remove('good');
    gameStatus.textContent='Проведите первый провод от источника к правильной точке. Всего должно быть 5 верных соединений.';
    clearDrag();
  });

  }

  // Electric panel mini-animation
  const electricPanel = document.querySelector('.electric-panel');
  const panelTimer = document.getElementById('panelTimer');
  let panelTimeouts = [];

  function clearPanelTimers(){
    panelTimeouts.forEach(t => clearTimeout(t));
    panelTimeouts = [];
  }

  function resetPanelAnimation(){
    clearPanelTimers();
    electricPanel.classList.remove('panel-animating', 'panel-settled');
    if(panelTimer) panelTimer.textContent = '03';
  }

  function startPanelAnimation(){
    clearPanelTimers();
    electricPanel.classList.add('panel-animating');
    electricPanel.classList.remove('panel-settled');
    if(panelTimer) panelTimer.textContent = '03';

    panelTimeouts.push(setTimeout(() => {
      if(panelTimer) panelTimer.textContent = '02';
    }, 320));

    panelTimeouts.push(setTimeout(() => {
      if(panelTimer) panelTimer.textContent = '01';
    }, 640));

    panelTimeouts.push(setTimeout(() => {
      electricPanel.classList.add('panel-settled');
    }, 60));

    panelTimeouts.push(setTimeout(() => {
      if(panelTimer) panelTimer.textContent = 'OK';
    }, 980));
  }

  if(electricPanel){
    electricPanel.addEventListener('mouseenter', startPanelAnimation);
    electricPanel.addEventListener('mouseleave', resetPanelAnimation);
  }

})();
