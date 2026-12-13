(function(){
  function guard(e){ if(e.target.closest && e.target.closest('.protect')) e.preventDefault(); }
  document.addEventListener('contextmenu',guard); document.addEventListener('dragstart',guard);
  document.querySelectorAll('.protect img').forEach(function(i){i.setAttribute('draggable','false');});
  // video
  var play=document.querySelector('.hero button.play');
  if(play){ play.addEventListener('click',function(){
    var hero=play.parentNode, f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+play.dataset.yt+'?autoplay=1&rel=0&playsinline=1';
    f.title=play.dataset.title+' 영상'; f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen=true;
    hero.querySelector('img').hidden=true; play.hidden=true; hero.appendChild(f);
  });}
  // lightbox
  var btns=[].slice.call(document.querySelectorAll('.stills button'));
  if(btns.length){
    var lb=document.createElement('div'); lb.className='lb protect'; lb.hidden=true; lb.setAttribute('role','dialog'); lb.setAttribute('aria-label','스틸 크게 보기');
    lb.innerHTML='<img alt=""><button class="x" type="button">닫기 ✕</button><button class="prev" type="button" aria-label="이전">‹</button><button class="nextb" type="button" aria-label="다음">›</button><div class="count label"></div>';
    document.body.appendChild(lb);
    var img=lb.querySelector('img'), cnt=lb.querySelector('.count'), cur=0, last=null;
    function show(i){ cur=(i+btns.length)%btns.length; var s=btns[cur].querySelector('img'); img.src=s.getAttribute('src'); img.alt=s.alt; cnt.textContent=(cur+1)+' / '+btns.length; img.setAttribute('draggable','false'); }
    function open(i){ last=document.activeElement; show(i); lb.hidden=false; document.body.style.overflow='hidden'; lb.querySelector('.x').focus(); }
    function close(){ lb.hidden=true; document.body.style.overflow=''; if(last) last.focus(); }
    btns.forEach(function(b,i){ b.addEventListener('click',function(){open(i);}); });
    lb.querySelector('.x').onclick=close; lb.querySelector('.prev').onclick=function(){show(cur-1)}; lb.querySelector('.nextb').onclick=function(){show(cur+1)};
    lb.addEventListener('click',function(e){ if(e.target===lb) close(); });
    document.addEventListener('keydown',function(e){ if(lb.hidden) return; if(e.key==='Escape') close(); if(e.key==='ArrowLeft') show(cur-1); if(e.key==='ArrowRight') show(cur+1); });
    var sx=null; lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
    lb.addEventListener('touchend',function(e){ if(sx===null) return; var d=e.changedTouches[0].clientX-sx; if(Math.abs(d)>50) show(cur+(d<0?1:-1)); sx=null; });
  }
  // copy email
  var cb=document.getElementById('copy-email');
  if(cb){ cb.addEventListener('click',function(){ var el=document.getElementById('email');
    function sel(){var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r);cb.textContent='선택됨';}
    try{navigator.clipboard.writeText(el.textContent).then(function(){cb.textContent='복사됨';},sel);}catch(x){sel();}
    setTimeout(function(){cb.textContent='복사';},1800); }); }
  // inquiry
  var form=document.getElementById('inquiry');
  if(form){ var btn=document.getElementById('inq-send'), st=document.getElementById('inq-status');
    function set(t,c){st.textContent=t;st.className='inq-status'+(c?' '+c:'');}
    form.addEventListener('submit',function(e){ e.preventDefault(); var bad=null;
      ['inq-name','inq-email','inq-message'].forEach(function(id){ var el=document.getElementById(id);
        var ok=el.value.trim()!==''&&(el.type!=='email'||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
        el.closest('.field').classList.toggle('invalid',!ok); if(!ok&&!bad) bad=el; });
      if(bad){ set('이름, 올바른 이메일, 문의 내용을 입력해 주세요.','err'); bad.focus(); return; }
      btn.disabled=true; btn.textContent='보내는 중…'; set('');
      fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))})
      .then(function(r){return r.json();}).then(function(res){ if(res.success){form.reset();set('문의가 전송되었습니다. 확인 후 이메일로 답장드리겠습니다.','ok');} else set('전송하지 못했습니다. 잠시 후 다시 시도하거나 0615jm@naver.com으로 메일 주세요.','err'); })
      .catch(function(){ set('전송하지 못했습니다. 인터넷 연결을 확인하거나 0615jm@naver.com으로 메일 주세요.','err'); })
      .finally(function(){ btn.disabled=false; btn.textContent='문의 보내기'; });
    }); }
})();
