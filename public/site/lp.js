/* ==========================================================================
   Comportamentos comuns aos 3 modelos de LP (sem dependências)
   - monta as telas do sistema ([data-mz])          - abas ([data-tabs])
   - revelação no scroll (.rv)                       - contadores ([data-count])
   - navbar ao rolar ([data-nav])                    - menu mobile ([data-menu-btn])
   - formulário de proposta ([data-lead])
   ========================================================================== */
(function () {
  var doc = document, root = doc.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* telas do sistema */
  doc.querySelectorAll('[data-mz]').forEach(function (el) {
    var fn = window.MZ && window.MZ[el.getAttribute('data-mz')];
    if (typeof fn === 'function') el.innerHTML = fn(el.getAttribute('data-view'));
  });

  /* abas: [data-tabs] > [data-tab]* + [data-pane]* (+ [data-ind] opcional como indicador deslizante) */
  doc.querySelectorAll('[data-tabs]').forEach(function (box) {
    var tabs = [].slice.call(box.querySelectorAll('[data-tab]'));
    var panes = [].slice.call(box.querySelectorAll('[data-pane]'));
    var ind = box.querySelector('[data-ind]');
    var cur = 0, first = true;
    function go(i) {
      cur = i;
      tabs.forEach(function (t, k) { t.classList.toggle('on', k === i); t.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
      panes.forEach(function (p, k) { p.classList.toggle('on', k === i); });
      if (ind && tabs[i]) {
        if (first) ind.style.transition = 'none'; /* sem animar a posição inicial */
        ind.style.width = tabs[i].offsetWidth + 'px'; ind.style.transform = 'translateX(' + tabs[i].offsetLeft + 'px)';
        if (first) { void ind.offsetWidth; first = false; }
        else ind.style.transition = '';
      }
    }
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { go(i); }); });
    function place() { first = true; go(cur); }
    window.addEventListener('resize', place);
    go(0);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(place);
  });

  /* revelação no scroll */
  var rv = [].slice.call(doc.querySelectorAll('.rv'));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  /* contadores */
  var counters = [].slice.call(doc.querySelectorAll('[data-count]'));
  function run(el) {
    var to = +el.getAttribute('data-count'), t0 = null, dur = 1400;
    if (reduce) { el.textContent = to; return; }
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { run(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { co.observe(el); });
  }

  /* navbar */
  var nav = doc.querySelector('[data-nav]');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > (+nav.getAttribute('data-nav') || 24)); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    var btn = doc.querySelector('[data-menu-btn]');
    if (btn) {
      btn.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.addEventListener('click', function (e) { if (e.target.closest('a')) nav.classList.remove('open'); });
    }
  }

  /* origem do tráfego: guarda os utm_*, o fbclid e o gclid da chegada, para irem junto no formulário
     mesmo que a pessoa recarregue a página ou volte outro dia (vale o último clique, por 30 dias) */
  var CLIQUES = ['fbclid', 'gclid', 'gbraid', 'wbraid'];
  var trafego = (function () {
    var t = {}, agora = Date.now();
    try {
      var salvo = JSON.parse(localStorage.getItem('mz_trafego') || 'null');
      if (salvo && agora - salvo.em < 30 * 864e5) t = salvo.dados || {};
    } catch (e) { /* navegador sem armazenamento: segue só com o que está no endereço */ }
    try {
      var novo = {}, achou = false;
      new URLSearchParams(window.location.search).forEach(function (v, k) {
        k = k.toLowerCase();
        if (v && (k.indexOf('utm_') === 0 || CLIQUES.indexOf(k) > -1)) { novo[k] = v; achou = true; }
      });
      if (achou) { t = novo; localStorage.setItem('mz_trafego', JSON.stringify({ em: agora, dados: t })); }
    } catch (e) { /* idem */ }
    return t;
  })();

  /* IP e estado de quem preenche: a página não enxerga isso sozinha, então pergunta ao servidor (api/geo.js).
     O endereço vem do data-geo do <form> e aponta direto para o projeto da LP: por multazero.co/lp a visita
     passa pelo servidor do site principal e o IP devolvido seria o dele */
  var geoPedido = null, geoEm = doc.querySelector('[data-geo]');
  var geoUrl = (geoEm && geoEm.getAttribute('data-geo')) || '/lp/api/geo';
  function buscarGeo() {
    if (!geoPedido) geoPedido = fetch(geoUrl).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });
    return geoPedido;
  }
  function cookie(n) { var m = doc.cookie.match(new RegExp('(?:^|; )' + n + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : ''; }

  /* formulário: envia em JSON para o endereço em data-endpoint do <form data-lead> */
  doc.querySelectorAll('[data-lead]').forEach(function (form) {
    form.addEventListener('focusin', buscarGeo); /* já vai buscando o IP quando a pessoa começa a preencher */
    var tel = form.querySelector('input[type="tel"]');
    if (tel) tel.addEventListener('input', function () {
      var d = tel.value.replace(/\D/g, '').slice(0, 11);
      tel.value = d.length > 10 ? d.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
        : d.length > 6 ? d.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3')
        : d.length > 2 ? d.replace(/(\d{2})(\d{0,5})/, '($1) $2') : d;
    });
    /* CNPJ com a mesma máscara do formulário antigo do site: 00.000.000/0000-00 */
    var cnpj = form.querySelector('input[name="cnpj"]');
    if (cnpj) cnpj.addEventListener('input', function () {
      cnpj.value = cnpj.value.replace(/\D/g, '').slice(0, 14)
        .replace(/^(\d{2})(\d)/, '$1.$2')
        .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
        .replace(/\.(\d{3})(\d)/, '.$1/$2')
        .replace(/(\d{4})(\d)/, '$1-$2');
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      /* tudo o que foi preenchido, mais "tipo" para a automação separar */
      var data = { nome: '', email: '', telefone: '', cnpj: '', empresa: '', setor: '', frota_tamanho: '' };
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      data.tipo = form.getAttribute('data-tipo') || 'proposta';
      data.origem = window.location.href;
      data.data_envio = new Date().toISOString();
      /* origem do tráfego: as chaves principais vão sempre (vazias quando não houver), para o webhook ter campos fixos */
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'fbclid', 'gclid'].forEach(function (k) { data[k] = ''; });
      Object.keys(trafego).forEach(function (k) { data[k] = trafego[k]; });
      data.fbp = cookie('_fbp');
      data.fbc = cookie('_fbc');
      data.referrer = doc.referrer || '';
      data.user_agent = navigator.userAgent;
      data.ip = ''; data.estado = ''; data.cidade = ''; data.pais = '';
      var url = form.getAttribute('data-endpoint');
      var done = function () {
        var nome = String(data.nome || '').split(' ')[0].replace(/[<>&"]/g, '');
        form.innerHTML = '<div class="lead-ok" role="status"><span>' + (window.MZ ? window.MZ.ico('check', 22, 2.4) : '✓') + '</span>' +
          '<h3>' + (form.getAttribute('data-ok-titulo') || 'Pedido recebido') + '</h3><p>Obrigado, ' + nome + '. ' +
          (form.getAttribute('data-ok-texto') || 'Um representante especialista em frotas vai entrar em contato.') + '</p></div>';
      };
      /* lead no Analytics (generate_lead), só depois que o webhook confirmou o recebimento.
         O Meta fica de fora de propósito: o webhook já recebe fbp, fbc, IP e navegador para a API de Conversões,
         e um Lead também pelo navegador, sem um event_id combinado com o webhook, contaria o mesmo lead duas vezes.
         O send_to é obrigatório: o container GTM-WSS9N2TZ não repassa eventos do gtag sem destino explícito */
      var avisarLead = function () {
        try {
          if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { send_to: 'G-T0CQL226PL', form_type: data.tipo });
          /* mesmo evento no PostHog, para filtrar as gravações de quem enviou ou não o formulário */
          if (window.posthog && typeof window.posthog.capture === 'function') window.posthog.capture('generate_lead', { form_type: data.tipo });
        } catch (e) { /* medição nunca atrapalha o envio */ }
      };
      if (!url) return done();
      var b = form.querySelector('[type="submit"]'), rotulo = b ? b.textContent : '';
      if (b) { b.disabled = true; b.textContent = 'Enviando…'; }
      /* espera o IP por no máximo 2 s; se não vier, o lead segue sem ele (melhor do que não enviar) */
      var limite = new Promise(function (ok) { setTimeout(function () { ok({}); }, 2000); });
      Promise.race([buscarGeo(), limite])
        .then(function (g) {
          g = g || {};
          ['ip', 'estado', 'cidade', 'pais'].forEach(function (k) { if (g[k]) data[k] = String(g[k]); });
          return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); done(); avisarLead(); })
        .catch(function () { if (b) { b.disabled = false; b.textContent = 'Não foi possível enviar. Tentar de novo'; setTimeout(function () { b.textContent = rotulo; }, 4000); } });
    });
  });

  /* rolagem suave nos links de âncora — feita aqui (e não só em CSS) para funcionar igual em qualquer
     navegador, inclusive quando o sistema está com as animações reduzidas */
  root.style.scrollBehavior = 'auto';
  var rolagem = 0;
  function rolarAte(destino) {
    var inicio = window.scrollY, dist = destino - inicio, t0 = null, vez = ++rolagem;
    var dur = Math.min(900, Math.max(450, Math.abs(dist) / 3));
    function passo(t) {
      if (vez !== rolagem) return;
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      window.scrollTo(0, inicio + dist * e);
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
    /* garantia: se o navegador pausar a animação (aba em segundo plano), chega ao destino do mesmo jeito */
    setTimeout(function () { if (vez === rolagem && Math.abs(window.scrollY - destino) > 2) window.scrollTo(0, destino); }, dur + 120);
  }
  doc.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var id = a.getAttribute('href').slice(1), alvo = id ? doc.getElementById(id) : null;
    if (!alvo) return;
    e.preventDefault();
    var margem = parseFloat(window.getComputedStyle(alvo).scrollMarginTop) || 0;
    var limite = root.scrollHeight - window.innerHeight;
    rolarAte(Math.max(0, Math.min(limite, alvo.getBoundingClientRect().top + window.scrollY - margem)));
    try { history.pushState(null, '', '#' + id); } catch (err) { /* arquivo aberto direto do disco não aceita mudar o endereço */ }
  });
  /* se a pessoa rolar por conta própria no meio do caminho, a animação para */
  ['wheel', 'touchstart', 'keydown'].forEach(function (ev) { window.addEventListener(ev, function () { rolagem++; }, { passive: true }); });

  /* perguntas frequentes: abrir e fechar com animação de altura (o <details> puro abre de uma vez) */
  doc.querySelectorAll('.faq details').forEach(function (d) {
    var s = d.querySelector('summary'), anim = null, vez = 0;
    if (!s || !d.animate) return;
    function alturaFechada() {
      var cs = window.getComputedStyle(d);
      return s.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
    }
    function concluir(aberto) { d.open = aberto; d.classList.remove('fechando'); d.style.height = ''; d.style.overflow = ''; anim = null; }
    s.addEventListener('click', function (e) {
      e.preventDefault();
      var abrir = !d.open || d.classList.contains('fechando');
      var de = d.offsetHeight, ate, minha = ++vez;
      if (anim) anim.cancel();
      d.style.overflow = 'hidden';
      if (abrir) { d.classList.remove('fechando'); d.open = true; d.style.height = ''; ate = d.offsetHeight; }
      else { d.classList.add('fechando'); ate = alturaFechada(); }
      d.style.height = de + 'px';
      anim = d.animate({ height: [de + 'px', ate + 'px'] }, { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
      anim.onfinish = function () { if (minha === vez) concluir(abrir); };
      /* garantia para quando o navegador não roda a animação */
      setTimeout(function () { if (minha === vez && anim) concluir(abrir); }, 420);
    });
  });

  var y = doc.querySelector('[data-year]'); if (y) y.textContent = new Date().getFullYear();
})();
