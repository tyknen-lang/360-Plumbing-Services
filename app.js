/* 360 Plumbing Services — shared site script */
(function(){
  var d=document;
  // FAQ: only one answer open at a time within each list
  [].forEach.call(d.querySelectorAll('.faq-list'),function(list){
    var items=[].slice.call(list.querySelectorAll('.faq-item'));
    items.forEach(function(x){x.addEventListener('toggle',function(){if(x.open)items.forEach(function(o){if(o!==x&&o.open)o.open=false;});});});
  });
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&location.hash==='#menu')location.hash='!';});

  // Quote form (contact page)
  var form=d.getElementById('quoteForm');
  if(form){
    var err=d.getElementById('formError'),card=d.getElementById('formCard');
    form.noValidate=true;
    try{var want=new URLSearchParams(location.search).get('service');
      if(want){[].forEach.call(form.querySelectorAll('input[name="need"]'),function(r){if(r.value===want)r.checked=true;});}}catch(_){}
    var showErr=function(m,el){err.textContent=m;err.classList.add('show');if(el)el.focus();};
    form.addEventListener('input',function(){err.classList.remove('show');});
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var ck=form.querySelector('input[name="need"]:checked'),need=ck?ck.value:'Service';
      var fn=form.first.value.trim(),ln=form.last.value.trim(),ph=form.phone.value.trim(),em=form.email.value.trim(),msg=form.message.value.trim();
      if(!fn)return showErr('Please enter your first name.',form.first);
      if(ph.replace(/\D/g,'').length<10)return showErr('Please enter a valid 10-digit phone number.',form.phone);
      if(em&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))return showErr('Please check your email address.',form.email);
      var body='Name: '+fn+' '+ln+'\nPhone: '+ph+'\nEmail: '+(em||'-')+'\nService: '+need+'\n\n'+(msg||'');
      window.location.href='mailto:360plumbingservicesfl@gmail.com?subject='+encodeURIComponent('Quote Request: '+need+' — '+fn+' '+ln)+'&body='+encodeURIComponent(body);
      d.getElementById('thanksTitle').textContent='Thank You, '+fn+'!';
      d.getElementById('thanksText').textContent='Your '+need.toLowerCase()+' request is ready to send in your email app. We’ll call you back shortly. Need help now? Call (941) 250-1560.';
      card.classList.add('sent');
    });
    d.getElementById('resetBtn').addEventListener('click',function(){form.reset();card.classList.remove('sent');});
  }

  // Scroll-in animations for grids and lists
  ['.svc-grid','.gal-main','.gallery-all','.photo-row','.trust','.area-list','.faq-list','.contact-points','.lic-grid','.rel'].forEach(function(sel){
    [].forEach.call(d.querySelectorAll(sel),function(g){
      [].forEach.call(g.children,function(c,i){c.classList.add('reveal');c.style.setProperty('--d',((i%5)*0.09)+'s');});
    });
  });

  var hdr=d.getElementById('siteHeader'),tt=d.getElementById('toTop'),fc=d.getElementById('fcall'),hero=d.getElementById('top'),ready=false;
  function onScroll(){
    var y=window.scrollY;
    if(hdr)hdr.classList.toggle('shrink',y>40);
    if(fc)fc.classList.toggle('show',hero?y>hero.offsetHeight-120:y>300);
    if(tt)tt.classList.toggle('show',y>900);
    if(ready){var vh=window.innerHeight;[].forEach.call(d.querySelectorAll('.reveal:not(.in)'),function(e){if(e.getBoundingClientRect().top<vh)e.classList.add('in');});}
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  var els=d.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    [].forEach.call(els,function(el){io.observe(el);});
  }else{[].forEach.call(els,function(el){el.classList.add('in');});}
  ready=true;onScroll();
  var yr=d.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
})();
