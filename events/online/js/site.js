(function(){
  var tabs=document.querySelectorAll('.tab-btn');
  var panels=document.querySelectorAll('.panel');
  tabs.forEach(function(tab){
    tab.addEventListener('click',function(){
      tabs.forEach(function(t){t.setAttribute('aria-selected','false')});
      panels.forEach(function(p){p.classList.remove('active')});
      tab.setAttribute('aria-selected','true');
      var id=tab.getAttribute('aria-controls');
      document.getElementById(id).classList.add('active');
    });
  });
})();
  (function(){
    var hi={
'#27A793':['-6.59 -11.17 73.17 73.17','<path fill="none" stroke="currentColor" stroke-width="2.12" d="m7.29,47.51s.1,0,.15,0c12.11,0,21.930-9.89,21.93-22.09S19.55,3.33,7.44,3.33c-.05,0-.1,0-.15,0v.28s.1,0,.15,0c11.96,0,21.65,9.76,21.65,21.81s-9.69,21.81-21.65,21.81c-.05,0-.1,0-.15,0v.28Z"/><path fill="none" stroke="currentColor" stroke-width="2.12" d="m52.08,47.51s-.1,0-.15,0c-12.11,0-21.93-9.89-21.93-22.09S39.82,3.33,51.93,3.33c.05,0,.1,0,.15,0v.28s-.1,0-.15,0c-11.96,0-21.65,9.76-21.65,21.81s9.69,21.81,21.65,21.81c.05,0,.1,0,.15,0v.28Z"/><path fill="currentColor" d="m60,3.65c0-2.01-1.63-3.65-3.65-3.65s-3.640,1.63-3.64,3.65,1.63,3.65,3.64,3.65,3.65-1.63,3.65-3.65Z"/><path fill="currentColor" d="m60,47.2c0-2.01-1.63-3.65-3.65-3.65s-3.64,1.63-3.64,3.65,1.63,3.65,3.64,3.65,3.65-1.63,3.65-3.65Z"/><path fill="currentColor" d="m7.29,3.65c0-2.01-1.63-3.65-3.65-3.65S0,1.63,0,3.65s1.63,3.65,3.64,3.65,3.65-1.63,3.65-3.65Z"/><path fill="currentColor" d="m7.29,47.2c0-2.01-1.63-3.65-3.65-3.65s-3.64,1.63-3.64,3.65,1.63,3.65,3.64,3.65,3.65-1.63,3.65-3.65Z"/>'],
'#09693B':['-8.01 -8.01 89.02 89.02','<path fill="currentColor" stroke="currentColor" stroke-width="2.58" d="m36.5,46.99c5.79,0,10.49-4.7,10.49-10.49s-4.7-10.49-10.49-10.49-10.49,4.7-10.49,10.49,4.7,10.49,10.49,10.49Z"/><path fill="none" stroke="currentColor" stroke-width="2.58" d="m36.5,22.48c5.79,0,10.49-4.7,10.49-10.49S42.29,1.5,36.5,1.5s-10.49,4.7-10.49,10.49,4.7,10.49,10.49,10.49Z"/><path fill="none" stroke="currentColor" stroke-width="2.58" d="m36.5,71.5c5.79,0,10.49-4.7,10.49-10.49s-4.7-10.49-10.49-10.49-10.49,4.7-10.49,10.49,4.7,10.49,10.49,10.49Z"/><path fill="none" stroke="currentColor" stroke-width="2.58" d="m22.48,36.5c0-5.790-4.7-10.49-10.49-10.49S1.5,30.71,1.5,36.5s4.7,10.49,10.49,10.49,10.49-4.7,10.49-10.49Z"/><path fill="none" stroke="currentColor" stroke-width="2.58" d="m71.5,36.5c0-5.79-4.7-10.49-10.49-10.49s-10.49,4.7-10.49,10.49,4.7,10.49,10.49,10.49,10.49-4.7,10.49-10.49Z"/>'],
'#BA4195':['-8.10 -13.48 89.96 89.96','<polyline fill="none" stroke="currentColor" stroke-width="2.61" points="3.65 20.41 24.41 40.96 3.65 61.5 70.23 61.5"/><polyline fill="none" stroke="currentColor" stroke-width="2.61" points="70.12 20.41 49.36 40.96 70.12 61.5 3.53 61.5"/><path fill="currentColor" stroke="currentColor" stroke-width="2.61" d="m51.48,16.39c0-8.22-6.67-14.89-14.89-14.89s-14.89,6.67-14.89,14.89c0,8.22,6.67,14.89,14.89,14.89s14.89-6.67,14.89-14.89Z"/>'],
'#7A3F9A':['-13.74 -8.79 97.70 97.70','<path fill="currentColor" stroke="currentColor" stroke-width="2.83" d="m35.1,80.08c.06-2.9.63-16.71,10.5-28,1.79-2.05,10.54-11.61,24.5-12-2.92-.2-14.25-1.38-23.8-12C36.31,16.96,35.27,3.27,35.1.08c-.18,3.34-1.2,16.29-10.5,27.2C14.87,38.7,2.9,39.89.1,40.08c2.62-.02,14.1.22,23.8,10.4,11.060,11.6,11.21,27.09,11.2,29.6Z"/>'],
'#544EAF':['114.85 119.60 678.90 678.90','<path fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width="12.69" stroke-linejoin="round" d="M413.5 712.9C316.3 703.8 238.1 639.6 218.6 552.7C208.2 506.7 216.8 458.8 242.4 419.5C268.2 379.9 309.2 353.0 357.0 344.3C371.6 341.6 401.1 341.9 415.0 344.9C473.2 357.2 515.0 396.1 525.5 447.5C527.5 457.4 527.6 477.8 525.6 488.0C518.1 526.9 489.7 557.5 452.3 567.1C412.0 577.4 369.7 557.5 359.0 523.1C356.3 514.5 356.3 501.5 359.0 492.7C366.8 467.5 398.1 455.0 423.6 466.9C439.6 474.4 450.0 490.7 450.0 508.5C450.0 522.0 445.2 532.9 435.1 542.3C425.0 551.6 413.0 555.8 399.5 554.6C393.0 554.1 392.7 554.2 395.1 555.5C396.6 556.3 401.1 558.0 405.1 559.4C445.3 572.9 491.2 552.1 511.0 511.5C518.8 495.7 520.5 487.7 520.4 468.0C520.4 453.4 520.1 450.4 517.8 441.8C499.9 375.7 425.7 335.8 350.8 352.0C289.4 365.3 240.9 412.5 225.5 474.0C217.7 505.0 219.4 539.6 230.3 571.5C251.3 633.0 306.7 682.0 375.5 699.8C497.2 731.4 625.7 662.2 666.4 543.3C679.9 503.6 683.1 461.6 675.5 420.6C655.3 311.3 566.8 225.0 449.0 199.6C429.8 195.5 414.4 193.8 389.8 193.3C349.8 192.4 322.4 195.9 286.2 206.6C279.5 208.6 273.8 210.1 273.6 209.9C273.3 209.7 272.9 208.3 272.5 206.9C271.9 204.4 272.1 204.3 282.2 201.2C316.3 190.9 345.0 186.7 381.5 186.7C430.4 186.7 472.6 195.6 516.5 215.1C595.2 250.2 656.3 319.9 676.9 398.0C700.4 487.3 676.4 577.4 612.0 641.0C587.2 665.5 554.3 686.5 521.5 698.5C488.3 710.7 447.9 716.1 413.5 712.9Z"/><circle cx="406" cy="513" r="77" fill="currentColor"/>'],
'#9B3352':['55.15 41.35 818.29 818.29','<path fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width="17.73" stroke-linejoin="round" d="M447.7 779.3C447.3 779.0 447.0 751.3 447.0 717.8C447.0 660.6 446.9 657.0 445.2 657.0C438.8 657.0 418.6 654.5 408.5 652.5C380.3 646.8 350.7 633.7 327.5 616.6C283.2 583.8 253.9 535.0 245.4 479.5C243.1 464.6 243.1 435.4 245.4 420.5C258.2 337.2 317.4 271.2 398.2 250.0C408.4 247.3 424.6 244.8 440.2 243.4L447.0 242.8L447.0 181.9L447.0 121.0L450.0 121.0L453.0 121.0L453.0 181.9L453.0 242.8L459.8 243.4C492.9 246.3 515.5 252.1 540.5 264.3C642.4 314.1 685.5 437.0 636.6 538.5C622.9 567.0 606.0 589.0 583.1 608.2C548.5 637.1 508.9 652.9 461.8 656.5L453.0 657.2L453.0 718.6L453.0 780.0L450.7 780.0C449.4 780.0 448.0 779.7 447.7 779.3ZM447.0 573.2L447.0 496.5L440.9 495.3C424.5 492.2 411.6 480.5 406.0 463.9C404.2 458.7 403.9 455.8 404.2 448.0C404.5 439.5 405.0 437.6 408.2 430.7C413.0 420.6 420.4 413.2 430.2 408.5C434.1 406.6 439.6 404.7 442.2 404.4L447.0 403.7L447.0 326.7L447.0 249.7L435.8 250.3C389.0 252.9 343.0 273.9 308.5 308.5C278.9 338.1 260.3 373.6 252.4 416.2C250.3 427.4 249.4 460.0 250.9 472.6C255.2 508.8 268.9 542.8 291.1 572.2C303.9 589.1 325.2 608.4 343.9 620.0C373.1 638.1 409.3 649.5 438.8 649.9L447.0 650.0L447.0 573.2ZM478.1 648.4C542.8 639.4 599.4 598.8 628.7 540.5C643.7 510.7 650.0 483.9 650.0 450.0C650.0 416.4 643.7 389.3 629.0 359.9C597.5 297.1 532.9 254.2 464.2 250.3L453.0 249.7L453.0 326.6L453.0 403.5L458.8 404.6C480.7 408.8 496.0 427.5 496.0 450.0C496.0 472.4 480.7 491.2 459.1 495.3L453.0 496.5L453.0 573.2L453.0 650.0L460.0 650.0C463.8 650.0 472.0 649.3 478.1 648.4Z"/><circle cx="449.6" cy="448.9" r="67" fill="currentColor"/>'],
'#BF5425':['-124.39 -49.39 548.78 548.78','<circle fill="currentColor" stroke="currentColor" stroke-width="15.91" cx="149.058" cy="224.746" r="57"/><path transform="translate(1.97 -8.99)" fill="none" stroke="currentColor" stroke-width="15.91" d="M159.543,176.937c69.24,25.756,109.696,89.241,98.668,152.089c-9.878,56.306-59.391,102.488-124.488,115.542"/><path transform="translate(-1.97 8.99)" fill="none" stroke="currentColor" stroke-width="15.91" d="M140.458,273.062c-69.241-25.755-109.697-89.24-98.669-152.089C51.668,64.668,101.178,18.485,166.278,5.432"/>'],
'#B9A069':['90.16 61.86 720.49 720.49','<path fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width="14.89" stroke-linejoin="round" d="M161.0 571.2C161.0 566.3 165.0 540.8 168.1 526.5C183.9 451.8 215.8 388.4 259.5 344.6C302.2 302.0 355.8 277.7 420.4 271.9C438.7 270.2 475.7 271.3 493.2 274.0C566.1 285.0 624.2 320.5 668.2 381.0C700.9 425.9 726.2 489.6 736.5 553.0C739.8 573.3 739.8 574.0 736.1 574.0C733.3 574.0 733.2 573.7 732.5 568.8C726.8 523.2 711.2 471.2 691.0 431.0C653.4 356.0 597.2 307.0 526.1 287.4C472.1 272.5 409.7 273.9 357.5 291.1C322.7 302.6 291.2 322.1 264.6 348.5C220.2 392.5 188.3 457.1 173.1 533.5C170.7 545.6 167.0 569.6 167.0 573.2C167.0 573.6 165.7 574.0 164.0 574.0C161.4 574.0 161.0 573.6 161.0 571.2ZM439.3 564.6C428.0 561.8 416.4 553.3 410.3 543.4C402.0 529.7 402.0 509.9 410.3 495.7C413.6 490.1 423.5 480.9 429.2 478.2C434.9 475.4 444.4 473.0 449.7 473.0C467.2 473.0 483.7 483.5 491.7 499.8C495.5 507.3 495.5 507.5 495.5 519.5C495.5 531.5 495.5 531.7 491.7 539.4C481.8 559.3 460.3 569.7 439.3 564.6Z"/><circle cx="449" cy="526.6" r="95" fill="currentColor"/>']    };
    document.querySelectorAll('.event-dot').forEach(function(el){
      var m=(el.getAttribute('style')||'').match(/#[0-9A-Fa-f]{6}/i);
      if(!m)return;
      var k=m[0].toUpperCase(),d=hi[k];
      if(!d)return;
      el.style.cssText='width:44px;height:44px;border-radius:50%;border:1.5px solid #B9A069;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;padding:3px;box-sizing:border-box;color:'+k;
      el.innerHTML='<svg viewBox="'+d[0]+'" style="width:100%;height:100%;display:block">'+d[1]+'</svg>';
    });
    window.NAVA_SYM=hi;
  })();
  (function(){
    var H=[
      ['#27A793','Belonging','I choose myself.'],
      ['#09693B','Meaning','I know better.'],
      ['#BA4195','Why','I find my rhythm.'],
      ['#7A3F9A','Purpose','I have enough.'],
      ['#544EAF','Trust','I remain curious.'],
      ['#9B3352','Love','I see clearly.'],
      ['#BF5425','Vision','I open myself.'],
      ['#B9A069','Sovereignty','I value life.']
    ];
    var fams=[['p-dis','t-dis','Disruptions'],['p-thr','t-thr','Thresholds'],['p-rit','t-rit','Rites']];
    var SL={'p-dis':['/events/online/disruptions',['belonging','meaning','why','purpose','trust','love','vision','sovereignty']],'p-thr':['/events/online/thresholds',['the-shape-of-you','close-to-you','its-time-for-liberation','price-tag','a-matter-of-trust','love-is-in-the-care','chain-reaction','sensual-revolution']],'p-rit':['/events/online/rites',['freedom','wisdom','groove','plenty','wonder','truth','grace','reverence']]};
    function goLinks(i){fams.forEach(function(f){var a=document.querySelector('#'+f[0]+' .fam-intro a');if(a)a.setAttribute('href',i<0?SL[f[0]][0]:SL[f[0]][0]+'#'+SL[f[0]][1][i]);});}
    var row=document.getElementById('house-row'),panel=document.getElementById('house-panel');
    if(!row)return;
    H.forEach(function(h,i){
      var d=window.NAVA_SYM[h[0]];
      var b=document.createElement('button');
      b.type='button';b.className='house-btn';b.setAttribute('aria-pressed','false');b.setAttribute('aria-controls','house-panel');
      b.innerHTML='<span class="house-sym" style="color:'+h[0]+'" aria-hidden="true"><svg viewBox="'+d[0]+'">'+d[1]+'</svg></span><span class="house-name">'+h[1]+'</span><span class="house-line">'+h[2]+'</span>';
      b.addEventListener('click',function(){
        var on=b.getAttribute('aria-pressed')==='true';
        row.querySelectorAll('.house-btn').forEach(function(x){x.setAttribute('aria-pressed','false')});
        document.querySelectorAll('.event-row.lit').forEach(function(r){r.classList.remove('lit')});
        if(on){panel.classList.remove('open');panel.innerHTML='';goLinks(-1);return;}
        b.setAttribute('aria-pressed','true');
        var html='<ul>';
        fams.forEach(function(f){
          var r=document.querySelectorAll('#'+f[0]+' .event-row')[i];
          if(!r)return;
          r.classList.add('lit');
          var n=r.querySelector('.event-name').textContent;
          html+='<li><a href="'+SL[f[0]][0]+'#'+SL[f[0]][1][i]+'"><span class="hp-sym" style="color:'+h[0]+'" aria-hidden="true"><svg viewBox="'+d[0]+'">'+d[1]+'</svg></span><span class="hp-txt"><span class="hp-fam">'+f[2]+'</span><span class="hp-ev">'+n+'</span></span><span class="hp-go" aria-hidden="true">&rarr;</span></a></li>';
        });
        panel.innerHTML=html+'</ul>';panel.classList.add('open');
        goLinks(i);
      });
      row.appendChild(b);
    });
  })();
  (function(){
    var cards=document.querySelectorAll('.fp-card');
    function mark(id){cards.forEach(function(c){c.setAttribute('aria-pressed',c.getAttribute('data-tab')===id?'true':'false')});}
    cards.forEach(function(c){c.addEventListener('click',function(){document.getElementById(c.getAttribute('data-tab')).click();});});
    document.querySelectorAll('.tab-btn').forEach(function(t){t.addEventListener('click',function(){mark(t.id)});});
    document.querySelectorAll('.fp-turn').forEach(function(b){b.addEventListener('click',function(){
      var it=b.parentElement,on=it.classList.toggle('turned');b.setAttribute('aria-pressed',on?'true':'false');});});
    var bar=document.getElementById('tabs-wrap'),wrap=document.getElementById('fam-cards');
    if(bar&&wrap&&'IntersectionObserver' in window){
      bar.classList.add('hide');
      var io=new IntersectionObserver(function(es){es.forEach(function(e){bar.classList.toggle('hide',e.isIntersecting||e.boundingClientRect.top>0);});});
      io.observe(wrap);
    }
  })();
  (function(){
    var row=document.getElementById('fam-cards'),names=document.getElementById('fp-names');
    if(!row||!names)return;
    var items=[].slice.call(row.querySelectorAll('.fp-item')),nb=[].slice.call(names.querySelectorAll('button'));
    var phone=window.matchMedia('(max-width:900px)'),cur=-1,t;
    function setCur(i){if(i===cur)return;cur=i;
      items.forEach(function(it,k){it.classList.toggle('current',k===i)});
      nb.forEach(function(b,k){b.classList.toggle('on',k===i)});
      var id=items[i].querySelector('.fp-card').getAttribute('data-tab');document.getElementById(id).click();}
    function nearest(){var c=row.scrollLeft+row.clientWidth/2,best=0,d=1e9;
      items.forEach(function(it,k){var m=it.offsetLeft+it.offsetWidth/2,x=Math.abs(m-c);if(x<d){d=x;best=k}});return best;}
    row.addEventListener('scroll',function(){if(!phone.matches)return;clearTimeout(t);t=setTimeout(function(){setCur(nearest())},90);},{passive:true});
    function go(i){items[i].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});}
    nb.forEach(function(b,k){b.addEventListener('click',function(){if(phone.matches)go(k);else{items[k].querySelector('.fp-card').click();}})});
    items.forEach(function(it,k){it.querySelector('.fp-card').addEventListener('click',function(){if(phone.matches)go(k)})});
    document.querySelectorAll('.tab-btn').forEach(function(tb,k){tb.addEventListener('click',function(){if(cur!==k){cur=k;
      items.forEach(function(it,q){it.classList.toggle('current',q===k)});nb.forEach(function(b,q){b.classList.toggle('on',q===k)});
      if(phone.matches)row.scrollLeft=items[k].offsetLeft-(row.clientWidth-items[k].offsetWidth)/2;}})});
    var pv=document.querySelector('.fc-prev'),nx=document.querySelector('.fc-next');
    function arrows(){if(pv)pv.hidden=cur<=0;if(nx)nx.hidden=cur>=items.length-1;}
    if(pv)pv.addEventListener('click',function(){if(cur>0)go(cur-1)});
    if(nx)nx.addEventListener('click',function(){if(cur<items.length-1)go(cur+1)});
    var sc=setCur;setCur=function(i){sc(i);arrows()};
    document.querySelectorAll('.tab-btn').forEach(function(tb){tb.addEventListener('click',function(){setTimeout(arrows,0)})});
    setCur(0);arrows();
  })();
  var faqBtns=document.querySelectorAll('.faq-btn');
  faqBtns.forEach(function(btn){
    btn.addEventListener('click',function(){
      var open=btn.getAttribute('aria-expanded')==='true';
      faqBtns.forEach(function(b){
        b.setAttribute('aria-expanded','false');
        var a=b.parentElement.querySelector('.faq-answer');
        if(a)a.style.maxHeight=null;
      });
      if(!open){
        btn.setAttribute('aria-expanded','true');
        var a=btn.parentElement.querySelector('.faq-answer');
        if(a)a.style.maxHeight=a.scrollHeight+'px';
      }
    });
  });
