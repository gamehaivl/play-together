(function(){
  var $ = function(sel, root){ return (root || document).querySelector(sel); };
  var $$ = function(sel, root){ return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var panel = $('.mobile-panel');
  var openBtn = $('.menu-toggle');
  var closeBtn = $('.close-menu');
  if(openBtn && panel){ openBtn.addEventListener('click', function(){ panel.classList.add('open'); openBtn.setAttribute('aria-expanded','true'); }); }
  if(closeBtn && panel){ closeBtn.addEventListener('click', function(){ panel.classList.remove('open'); if(openBtn) openBtn.setAttribute('aria-expanded','false'); }); }
  if(panel){ panel.addEventListener('click', function(e){ if(e.target === panel){ panel.classList.remove('open'); if(openBtn) openBtn.setAttribute('aria-expanded','false'); } }); }

  $$('.tabbed-content, .sidebar-card').forEach(function(scope){
    var tabs = $$('ul.nav li a, .tabs li a', scope);
    tabs.forEach(function(a){
      a.addEventListener('click', function(e){
        var href = a.getAttribute('href') || '';
        if(!href.startsWith('#')) return;
        var target = $(href, scope) || document.getElementById(href.slice(1));
        if(!target) return;
        e.preventDefault();
        tabs.forEach(function(x){ var li=x.closest('li'); if(li) li.classList.remove('active'); x.setAttribute('aria-selected','false'); });
        var li=a.closest('li'); if(li) li.classList.add('active'); a.setAttribute('aria-selected','true');
        $$('.tab-panels .panel', scope).forEach(function(p){ p.classList.remove('active'); });
        target.classList.add('active');
      });
    });
  });

  $$('.ez-toc-toggle').forEach(function(btn){
    btn.addEventListener('click', function(e){
      var box = btn.closest('#ez-toc-container') || $('#ez-toc-container');
      var list = box && $('.ez-toc-list', box);
      if(list){ e.preventDefault(); list.style.display = list.style.display === 'none' ? '' : 'none'; }
    });
  });

  var back = $('.back-to-top');
  if(back){
    window.addEventListener('scroll', function(){ back.classList.toggle('show', window.scrollY > 420); }, {passive:true});
    back.addEventListener('click', function(e){ e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'}); });
  }
})();
