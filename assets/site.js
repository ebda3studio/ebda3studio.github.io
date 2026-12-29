(function(){
  var burger = document.getElementById('sp-burger');
  var nav = document.getElementById('sp-nav');
  if (burger && nav) {
    burger.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  /* ---- فلتر + بحث المعرض ---- */
  var grid = document.getElementById('sp-grid');
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.sp-work'));
    var chips = Array.prototype.slice.call(document.querySelectorAll('.sp-chip'));
    var search = document.getElementById('sp-search');
    var count = document.getElementById('sp-count');
    var empty = document.getElementById('sp-empty');
    var firstChip = document.querySelector('.sp-chip');
    var ALLCAT = firstChip ? firstChip.getAttribute('data-c') : 'الكل';
    var curCat = ALLCAT;
    var isEN = document.documentElement.lang === 'en';
    function apply(){
      var q = (search && search.value || '').trim().toLowerCase();
      var shown = 0;
      cards.forEach(function(c){
        var okCat = curCat === ALLCAT || c.getAttribute('data-c') === curCat;
        var hay = (c.getAttribute('data-t') + ' ' + c.textContent).toLowerCase();
        var okQ = !q || hay.indexOf(q) > -1;
        var show = okCat && okQ;
        c.style.display = show ? '' : 'none';
        if (show) shown++;
      });
      if (count) { if(isEN){ count.textContent = shown + ' of ' + cards.length + ' works'; } else { var ARD='٠١٢٣٤٥٦٧٨٩'; var f=function(n){return String(n).replace(/[0-9]/g,function(d){return ARD[+d];});}; count.textContent = 'بيبان ' + f(shown) + ' من ' + f(cards.length) + ' عمل'; } }
      if (empty) empty.hidden = shown > 0;
    }
    chips.forEach(function(ch){
      ch.addEventListener('click', function(){
        chips.forEach(function(o){ o.classList.remove('on'); });
        ch.classList.add('on');
        curCat = ch.getAttribute('data-c');
        apply();
      });
    });
    if (search) search.addEventListener('input', apply);
    apply();
  }
  /* ---- فيديوهات: وقّف الباقي لما واحد يشتغل ---- */
  var vids = Array.prototype.slice.call(document.querySelectorAll('video'));
  vids.forEach(function(v){
    v.addEventListener('play', function(){
      vids.forEach(function(o){ if (o !== v && !o.hasAttribute('autoplay')) o.pause(); });
    });
  });
})();

/* scroll reveal */
(function(){
  document.documentElement.classList.add('js-rev');
  var els=Array.prototype.slice.call(document.querySelectorAll('.sp-rev'));
  if(!els.length) return;
  if(!('IntersectionObserver' in window)){ els.forEach(function(e){e.classList.add('in');}); return; }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
  },{rootMargin:'0px 0px -8% 0px',threshold:0.08});
  els.forEach(function(e){ io.observe(e); });
})();

/* scroll reveal */
(function(){
  document.documentElement.classList.add('js-rev');
  var els=Array.prototype.slice.call(document.querySelectorAll('.sp-rev'));
  if(!els.length) return;
  if(!('IntersectionObserver' in window)){ els.forEach(function(e){e.classList.add('in');}); return; }
  var io=new IntersectionObserver(function(en){
    en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } });
  },{rootMargin:'0px 0px -8% 0px',threshold:0.05});
  els.forEach(function(e){ io.observe(e); });
})();

/* video play buttons */
(function(){
  document.addEventListener('click',function(e){
    var b=e.target.closest('.sp-vplay'); if(!b) return;
    var fig=b.closest('.sp-vbig'), v=fig&&fig.querySelector('video'); if(!v) return;
    fig.classList.add('playing');
    v.muted=false; v.play();
  });
})();

/* video work cards: poster until hover/click, then play muted loop */
(function(){
  document.querySelectorAll('.sp-work-img').forEach(function(box){
    var v = box.querySelector('video');
    if (!v) return;
    box.classList.add('has-vid');
    if (!box.querySelector('.sp-play')) {
      var b = document.createElement('span');
      b.className = 'sp-play';
      b.textContent = '▶';
      box.appendChild(b);
    }
    function play(){ var pr = v.play(); if (pr && pr.catch) pr.catch(function(){}); box.classList.add('playing'); }
    function stop(){ v.pause(); try { v.currentTime = 0; } catch (e) {} box.classList.remove('playing'); }
    box.addEventListener('mouseenter', play);
    box.addEventListener('mouseleave', stop);
    box.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); if (v.paused) { play(); } else { stop(); } }, true);
  });
})();

/* hero video: autoplays muted+loop like before; this only lets the sound on */
(function(){
  var w=document.querySelector('.hm-hero-vid'); if(!w) return;
  var v=w.querySelector('video'), b=w.querySelector('.hm-snd'); if(!v||!b) return;
  b.addEventListener('click',function(){
    v.muted=!v.muted;
    if(!v.muted){ var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
    b.setAttribute('aria-pressed', v.muted?'false':'true');
    b.textContent = v.muted?'\uD83D\uDD0A':'\uD83D\uDD07';
  });
})();
