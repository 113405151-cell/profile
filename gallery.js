(() => {
  const files = [
    {src: '陳妍瑀_113405151_cal00.png', title: '封面 COVER'},
    {src: '陳妍瑀_113405151_cal01.png', title: '一月 JANUARY'},
    {src: '陳妍瑀_113405151_cal02.png', title: '二月 FEBRUARY'},
    {src: '陳妍瑀_113405151_cal03.png', title: '三月 MARCH'},
    {src: '陳妍瑀_113405151_cal04.png', title: '四月 APRIL'},
    {src: '陳妍瑀_113405151_cal05.png', title: '五月 MAY'},
    {src: '陳妍瑀_113405151_cal06.png', title: '六月 JUNE'},
    {src: '陳妍瑀_113405151_cal07.png', title: '七月 JULY'},
    {src: '陳妍瑀_113405151_cal08.png', title: '八月 AUGUST'},
    {src: '陳妍瑀_113405151_cal09.png', title: '九月 SEPTEMBER'},
    {src: '陳妍瑀_113405151_cal10.png', title: '十月 OCTOBER'},
    {src: '陳妍瑀_113405151_cal11.png', title: '十一月 NOVEMBER'},
    {src: '陳妍瑀_113405151_cal12.png', title: '十二月 DECEMBER'}
  ];
  let page = 0, busy = false, touchStartY = 0;
  const current = document.getElementById('current-image');
  const under = document.getElementById('under-image');
  const flip = document.getElementById('page-flip');
  const flipImage = document.getElementById('flip-image');
  const counter = document.getElementById('page-counter');
  const title = document.getElementById('page-title');
  const prev = document.getElementById('prev-page');
  const next = document.getElementById('next-page');
  const progress = document.getElementById('progress-fill');
  const index = document.getElementById('thumbnail-index');
  const thumbs = [...document.querySelectorAll('.gallery-thumb')];
  function updateUI(){
    counter.textContent = String(page+1).padStart(2,'0')+' / '+String(files.length).padStart(2,'0');
    title.textContent = files[page].title; prev.disabled = page===0; next.disabled = page===files.length-1;
    progress.style.width = ((page+1)/files.length*100)+'%';
    thumbs.forEach((t,i)=>t.classList.toggle('active',i===page));
  }
  function turn(direction){
    if(busy) return; const target=page+direction; if(target<0||target>=files.length) return; busy=true;
    const oldSrc=files[page].src; const newSrc=files[target].src;
    under.src=newSrc; flipImage.src=oldSrc; flip.className='page-flip '+(direction>0?'turn-next':'turn-prev');
    flip.style.display='block';
    const finish=()=>{page=target;current.src=files[page].src;current.alt=files[page].title;under.src=files[page].src;flip.className='page-flip';flip.style.display='none';busy=false;updateUI();};
    flip.addEventListener('animationend',finish,{once:true});
    window.setTimeout(()=>{if(busy)finish();},900);
  }
  prev.addEventListener('click',()=>turn(-1)); next.addEventListener('click',()=>turn(1));
  document.getElementById('hit-top').addEventListener('click',()=>turn(-1));
  document.getElementById('hit-bottom').addEventListener('click',()=>turn(1));
  document.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowUp')turn(1);if(e.key==='ArrowLeft'||e.key==='ArrowDown')turn(-1);if(e.key==='Escape')document.getElementById('viewer')?.classList.remove('is-fullscreen');});
  const book=document.getElementById('book');
  book.addEventListener('touchstart',e=>{touchStartY=e.changedTouches[0].clientY;},{passive:true});
  book.addEventListener('touchend',e=>{const dy=e.changedTouches[0].clientY-touchStartY;if(Math.abs(dy)>45)turn(dy<0?1:-1);},{passive:true});
  document.getElementById('index-toggle').addEventListener('click',e=>{const open=index.hidden;index.hidden=!open;e.currentTarget.setAttribute('aria-expanded',String(open));e.currentTarget.textContent=open?'－ 收合頁面索引':'＋ 開啟頁面索引';});
  thumbs.forEach((t,i)=>t.addEventListener('click',()=>{if(busy||i===page)return;const direction=i>page?1:-1;const oldPage=page;page=i;current.src=files[page].src;current.alt=files[page].title;under.src=files[page].src;flip.style.display='none';updateUI();}));
  document.getElementById('fullscreen').addEventListener('click',()=>{document.querySelector('.viewer').classList.toggle('is-fullscreen');});
  flip.style.display='none';updateUI();
})();
