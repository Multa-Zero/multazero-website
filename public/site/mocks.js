/* ==========================================================================
   MultaZero 2.0 — telas do sistema (uma fonte só para os 3 modelos de LP)
   Recriadas a partir do Figma "MultaZero 2.0", página Telas:
     Visão geral (6:211) · Pipeline (9:1332) · Detalhe da multa · desconto (141:7094)
     Novo recurso · 3 Teses (73:4656) · Novo recurso · 4 Dados (74:4712, corpo 74:4753)
     Relatório · Ranking (347:545) · Condutor · análise (162:9970)
   Uso no HTML:  <div data-mz="pipeline"></div>
                 <div data-mz="app" data-view="visao"></div>
   Visões da janela: visao | pipeline | recursos | pagamentos | relatorios
   Os dados são os exemplos fictícios do próprio arquivo de design.
   ========================================================================== */
(function () {
  var IMG = '/lp/assets/img/';
  var I = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2"/>',
    msg: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M7.5 10h9M7.5 14h5"/>',
    truck: '<path d="M2 7h11v9H2z"/><path d="M13 10h4l3 3v3h-7z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>',
    chart: '<path d="M4 20h16"/><rect x="5" y="11" width="3.4" height="6"/><rect x="10.3" y="7" width="3.4" height="10"/><rect x="15.6" y="4" width="3.4" height="13"/>',
    spark: '<path d="M12 3l1.8 4.6L18 9.4l-4.2 1.8L12 15.8l-1.8-4.6L6 9.4l4.2-1.8z"/><path d="M19 14l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    bell: '<path d="M6 9a6 6 0 1 1 12 0c0 6 2 7 2 7H4s2-1 2-7"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    down: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    kanban: '<rect x="4" y="4" width="4.5" height="13" rx="1"/><rect x="10" y="4" width="4.5" height="8" rx="1"/><rect x="16" y="4" width="4.5" height="16" rx="1"/>',
    gavel: '<path d="m14 5 5 5M11.5 7.5l5 5M9 10l5 5M12.5 12.5 4 21"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/>',
    car: '<path d="M5 11 6.8 6.5A2 2 0 0 1 8.7 5h6.6a2 2 0 0 1 1.9 1.5L19 11"/><rect x="3" y="11" width="18" height="6" rx="2"/><path d="M6.5 17v2M17.5 17v2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="M4 12.5 9.5 18 20 6"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.5 0-2.6.8-2.6 2s1 1.7 2.6 2 2.6.8 2.6 2-1.1 2-2.6 2c-1.100 0-2-.4-2.500-1.200M12 6.500v11"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    cd: '<path d="m6 9 6 6 6-6"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.6.300-1 .8-1 1.500M12 16.800v.2"/>',
    side: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M9 5v14"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
    cup: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 3M16 6h3a3 3 0 0 1-3 3M12 13v4M9 20h6"/>',
    left: '<path d="m15 6-6 6 6 6"/>'
  };
  function ico(n, s, w) {
    s = s || 14;
    return '<svg class="mz-ico" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.7) +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + '</svg>';
  }
  var chip = function (c, t) { return '<span class="mz-chip ' + c + '">' + t + '</span>'; };
  var av = function (t, c) { return '<i class="mz-av ' + (c || '') + '">' + t + '</i>'; };
  var GRAV = { 'Gravíssima': 'err', 'Grave': 'warn', 'Média': 'az', 'Leve': '' };
  var grav = function (g) { return chip(GRAV[g], g); };
  var placa = function (p) { return '<span class="mz-chip pl">' + ico('car', 12) + p + '</span>'; };
  var head = function (t, s, link) { return '<div class="mz-ch"><div><h4>' + t + '</h4>' + (s ? '<small>' + s + '</small>' : '') + '</div>' + (link ? '<span class="mz-link">' + link + ico('chev', 12, 2) + '</span>' : '') + '</div>'; };

  var M = { ico: ico };

  /* ---------- blocos reutilizados ---------- */
  function aVencer() {
    var r = [['14', 'err', 'Excesso de velocidade', 'RLM4B21 · Marcelo da Silva', 'R$ 195,23'], ['15', '', 'Avanço de sinal vermelho', 'QXT2C10 · Yukon Takahashi', 'R$ 293,47'],
      ['17', '', 'Uso de celular', 'PLA9F33 · Ana Lima', 'R$ 293,47'], ['19', '', 'Estacionar em local proibido', 'RLM4B21 · Marcelo da Silva', 'R$ 1.130,47']];
    return '<div class="mz-card">' + head('A vencer nos próximos 7 dias', '4 multas · R$ 1.912,64', 'Ver') + '<div>' + r.map(function (x) {
      return '<div class="mz-al"><i class="mz-day ' + x[1] + '">' + x[0] + '<u>OUT</u></i><div><b>' + x[2] + '</b><small>' + x[3] + '</small></div><b>' + x[4] + '</b></div>';
    }).join('') + '</div></div>';
  }
  function tk(cod, quem, tit, g, pl, d1, d2, d3, cor, venceu) {
    return '<div class="mz-tk"><div class="mz-row"><span>' + cod + '</span>' + av(quem) + '</div><b>' + tit + '</b><div class="mz-row">' + grav(g) + placa(pl) + '</div>' +
      '<div class="mz-tl" style="' + (cor ? '--c:' + cor : '') + '"><span>Infração<u>' + d1 + '</u></span><span>Entrada<u>' + d2 + '</u></span><span>' + (venceu ? 'Venceu' : 'Vence') + '<u>' + d3 + '</u></span></div></div>';
  }
  var W = '#d98a0b', E = '#c32727';
  var COLS = [
    ['plus', '#8f96a3', 'Nova', 4, tk('AB78214512', 'MS', 'Estacionar em local proibido', 'Média', 'RLM4B21', '19/09', '24/09', '19/10', W) + tk('AE90127734', 'RC', 'Excesso de velocidade até 50%', 'Grave', 'KTR4D88', '22/09', '27/09', '22/10', W)],
    ['clock', '#d98a0b', 'Em análise', 3, tk('AD44129087', 'MS', 'Uso de celular ao dirigir', 'Média', 'RLM4B21', '14/09', '19/09', '14/10', E, 1) + tk('AB55102938', 'JP', 'Ultrapassagem pelo acostamento', 'Gravíssima', 'MNB7A21', '18/09', '23/09', '18/10', W)],
    ['gavel', '#0447d3', 'Em recurso', 3, tk('AF55120988', 'AL', 'Uso de celular ao dirigir', 'Gravíssima', 'PLA9F33', '17/09', '22/09', '17/10', W) + tk('AD44129087', 'YT', 'Uso de celular ao dirigir', 'Gravíssima', 'QXT2C10', '25/09', '30/09', '25/10')],
    ['check', '#179d71', 'Concluída', 2, tk('AD44129087', 'AL', 'Uso de celular ao dirigir', 'Leve', 'PLA9F33', '31/08', '05/09', '30/09') + tk('AD44129087', 'RC', 'Uso de celular ao dirigir', 'Média', 'KTR4D88', '29/08', '03/09', '28/09')]
  ];
  function quadro(idx) {
    return '<div class="mz-pipe" style="--n:' + idx.length + '">' + idx.map(function (i) {
      var c = COLS[i];
      return '<div class="mz-col"><div class="mz-col-h" style="--c:' + c[1] + '">' + ico(c[0], 14, 2) + c[2] + '<em>' + c[3] + '</em></div>' + c[4] + '<div class="mz-add">' + ico('plus', 13, 2) + 'Nova multa</div></div>';
    }).join('') + '</div>';
  }
  function ocorrencias(n) {
    var r = [['745-50', 'Transitar em velocidade até 20% acima da máxima', 312, 'R$ 40.609,92'], ['746-30', 'Transitar em velocidade de 20% a 50% acima', 141, 'R$ 27.527,43'],
      ['763-31', 'Dirigir segurando ou manuseando telefone celular', 96, 'R$ 28.173,12'], ['605-01', 'Avançar o sinal vermelho do semáforo', 88, 'R$ 25.825,36'],
      ['554-11', 'Estacionar em local proibido pela sinalização', 74, 'R$ 9.631,84'], ['518-51', 'Condutor sem cinto de segurança', 64, 'R$ 12.494,72']].slice(0, n);
    return '<div class="mz-hb">' + r.map(function (x, i) {
      return '<div><span><b>' + x[0] + '</b><small>' + x[1] + '</small></span><span><i style="--w:' + Math.round(x[2] / 312 * 82) + '%;animation-delay:' + i * 60 + 'ms"></i>' + x[2] + '</span><span>' + x[3] + '</span></div>';
    }).join('') + '</div>';
  }
  function tese(on, forte, art, tit, txt) {
    return '<div class="mz-tese"><i class="' + (on ? '' : 'off') + '">' + (on ? ico('check', 10, 3.2) : '') + '</i><div class="mz-row">' + chip((forte ? 'ok' : '') + ' nd', forte ? 'Tese forte' : 'Complementar') + art + '</div><b>' + tit + '</b>' + (txt ? '<small>' + txt + '</small>' : '') + '</div>';
  }
  var iaFaixa = '<div class="mz-ia">' + ico('spark', 15) + '<span><b>A IA encontrou 5 teses para esta multa</b> · 2 fortes e 3 complementares</span></div>';
  function corpoDados() {
    var grupo = function (t, d) { return '<div class="mz-ch"><h4>' + t + '</h4><span class="mz-row" style="font-weight:600;color:var(--t2)">' + ico('edit', 13) + 'Editar</span></div><div class="mz-dl">' + d.map(function (x) { return '<div><small>' + x[0] + '</small><span>' + x[1] + '</span></div>'; }).join('') + '</div>'; };
    return '<b style="font-size:12px">Quem assina o recurso?</b><div class="mz-opt2"><div class="mz-radio on"><div><b>Proprietário do veículo</b><small>FrotaMais Transportes LTDA · CNPJ 12.345.678/0001-90</small></div></div>' +
      '<div class="mz-radio"><div><span style="color:var(--t1)">Condutor</span><small>Marcelo da Silva · CPF 123.456.789-00</small></div></div></div>' +
      grupo('Condutor', [['Nome', 'Marcelo da Silva'], ['CPF', '123.456.789-00'], ['CNH', '04512398760 · categoria E']]) +
      grupo('Veículo', [['Placa', 'RLM4B21'], ['Marca e modelo', 'Scania R 450 · 2021'], ['Renavam', '01234567890']]) +
      grupo('Autuação', [['Auto de infração', 'AF12890319'], ['Órgão autuador', 'PRF · Polícia Rodoviária Federal'], ['Data e hora', '12/09/2026 · 14:32'], ['Local', 'BR-101, km 214 · Itajaí/SC'], ['Enquadramento', 'Art. 218, I · Média · 4 pontos'], ['Notificação recebida em', '16/10/2026']]);
  }
  function detalhe(menu) {
    return '<div class="mz-row mz-between"><span class="mz-row">' + ico('msg', 14) + '<b>AF12890319</b>' + chip('warn', 'A vencer') + '</span></div>' +
      '<div><h4>Excesso de velocidade até 20%</h4><small>BR-101, km 214 · Itajaí/SC · 12/09/2026 às 14:32</small></div>' +
      '<div class="mz-kv"><span>' + ico('coin', 14) + 'Valor</span><span><b>R$ 130,16</b><span style="color:var(--ok)">R$ 104,13 com 20% de desconto</span></span>' +
      '<span>' + ico('cal', 14) + 'Vencimento</span><span>14/10/2026 <span style="color:var(--warn);font-weight:600">em 1 dia</span></span>' +
      '<span>' + ico('car', 14) + 'Veículo</span><span><u>RLM4B21</u> Fiat Fiorino 1.4</span>' +
      '<span>' + ico('user', 14) + 'Condutor</span><span>' + av('MS') + '<u>Marcelo da Silva</u></span>' +
      '<span>' + ico('doc', 14) + 'Enquadramento</span><span>Art. 218, I do CTB · código 745-50</span></div>' +
      '<div class="mz-row" style="flex-wrap:wrap"><span class="mz-btn pri">' + ico('gavel', 14) + 'Gerar recurso</span><span class="mz-btn">' + ico('user', 14) + 'Indicar condutor</span><span class="mz-btn">' + ico('coin', 14) + 'Pagar com desconto' + ico('cd', 12, 2) + '</span></div>' +
      (menu ? '<div class="mz-menu"><small>Escolha o desconto</small><div class="mz-mi on">' + ico('coin', 15) + '<div><b>Pagar com 40% de desconto</b></div>' + chip('ok nd', '40%') + '</div><div class="mz-mi">' + ico('coin', 15) + '<div><b>Pagar com 20% de desconto</b></div>' + chip('ok nd', '20%') + '</div><div class="nota">' + ico('help', 12) + 'Pagar com desconto encerra o prazo de recurso</div></div>' : '');
  }

  /* ---------- peças soltas (usadas nos cartões das LPs) ---------- */
  M.alertas = function () { return aVencer().replace('class="mz-card"', 'class="mz mz-card"'); };
  M.pipeline = function () { return quadro([0, 1, 3]).replace('class="mz-pipe"', 'class="mz mz-pipe"'); };
  M.relatorio = function () {
    return '<div class="mz mz-card"><div class="mz-row" style="flex-wrap:wrap"><span class="mz-sel">' + ico('cal', 13) + '01/10 a 28/10/2026</span><span class="mz-sel">Mais ocorrências' + ico('cd', 12, 2) + '</span><span class="mz-grow"></span><span class="mz-btn pri" style="height:28px">' + ico('down', 13, 2) + 'Exportar</span></div>' +
      head('Maior número de ocorrências', 'As infrações mais frequentes no período') + ocorrencias(5) + '</div>';
  };
  M.score = function () {
    return '<div class="mz mz-card">' + head('Score do período', 'Marcelo da Silva · 14/06 a 14/12/2026') +
      '<div class="mz-row"><strong style="font-size:24px;line-height:28px;font-weight:600;color:var(--t1)">82</strong><small>de 100</small><i class="mz-gr">B</i><small>Bom</small></div>' +
      '<div class="mz-scale"><span style="--c:#1f242d">0 · E</span><span style="--c:#c32727">25 · D</span><span style="--c:#d97a1a">50 · C</span><span style="--c:#b59f0b">70 · B</span><span style="--c:#179d71">90 · A</span></div>' +
      '<div class="mz-pts"><div><span>Score inicial</span><em class="n">100</em></div><div><span>Avançar sinal vermelho<small>03/08/2026 · RLM4B21</small></span><em>−7</em></div><div><span>Excesso de velocidade até 20%<small>12/09/2026 · RLM4B21</small></span><em>−5</em></div>' +
      '<div><span>Bônus · Treinamento direção defensiva<small>10/09/2026</small></span><em class="ok">+2</em></div><div><b>Score atual</b><em class="n">82</em></div></div></div>';
  };
  M.recurso = function () {
    return '<div class="mz mz-card"><div><small style="color:var(--link);font-weight:600">Etapa 3 de 5</small><h4 style="margin:2px 0 0;font-size:14px;line-height:20px;font-weight:600;color:var(--t1)">Teses de defesa encontradas</h4></div>' + iaFaixa +
      tese(1, 1, 'Art. 281, II · CTB', 'Decadência do prazo de notificação', 'A notificação chegou 34 dias depois da infração.') +
      tese(1, 1, 'Art. 280, §3º · CTB', 'Ausência de abordagem sem justificativa') + tese(0, 0, 'Art. 90 · CTB', 'Sinalização insuficiente') +
      '<span class="mz-btn pri blk">Continuar para os dados</span></div>';
  };
  M.gauge = function () {
    return '<div class="mz mz-card"><div class="mz-row mz-between"><div><small style="color:var(--link);font-weight:600">Etapa 5 de 5</small><h4 style="margin:2px 0 0;font-size:14px;line-height:20px;font-weight:600;color:var(--t1)">Pré-visualização da petição</h4></div><span class="mz-btn" style="height:28px">' + ico('down', 13, 2) + 'Baixar PDF</span></div>' +
      '<div class="mz-pet"><b>ILUSTRÍSSIMO(A) SENHOR(A) PRESIDENTE DA JUNTA ADMINISTRATIVA DE RECURSOS DE INFRAÇÕES (JARI) DA POLÍCIA RODOVIÁRIA FEDERAL</b><small>Auto de infração: AF12890319 · Placa: RLM4B21<br>Recorrente: FrotaMais Transportes LTDA · CNPJ 12.345.678/0001-90</small>' +
      '<b class="c">RECURSO ADMINISTRATIVO DE INFRAÇÃO DE TRÂNSITO</b><span class="mz-cap">Do direito</span><div>1. Decadência do prazo de notificação. O Art. 281, II do CTB determina o arquivamento do auto quando a notificação não é expedida em até 30 dias.</div><div>2. Ausência de abordagem sem justificativa. O Art. 280, §3º exige que o agente registre no auto o motivo da não identificação do condutor.</div></div>' +
      '<span class="mz-btn pri blk">Criar recurso</span></div>';
  };
  M.analise = function () {
    var l = function (i, c, t, s, m) { return '<div class="mz-row"><span style="color:' + c + ';display:flex">' + ico(i, 14, 2) + '</span><span class="mz-grow mz-ell" style="color:var(' + (m ? '--t4' : '--t1') + ')">' + t + '</span><span style="flex:none;font-size:12px;font-weight:600;color:' + c + '">' + s + '</span></div>'; };
    return '<div class="mz mz-card"><div style="text-align:center;display:grid;gap:4px;justify-items:center"><span style="width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--sel);color:var(--link)">' + ico('spark', 17) + '</span><b style="font-size:14px;line-height:20px">Analisando sua multa com IA</b><small>Leva cerca de 1 minuto. Avisamos quando as teses estiverem prontas.</small></div>' +
      '<div><div class="mz-row mz-between" style="font-size:12px;margin-bottom:6px"><b>Verificação 3 de 4</b><span style="color:var(--link);font-weight:600">60%</span></div><span class="mz-bar"><i style="--w:60%;--c:var(--marca)"></i></span></div>' +
      '<div style="display:grid;grid-template-columns:minmax(0,1fr);gap:9px;background:var(--sut);border-radius:6px;padding:12px">' + l('check', 'var(--ok)', 'Enquadramento da infração no CTB', 'Concluído') + l('check', 'var(--ok)', 'Prazos de notificação (Art. 281)', 'Concluído') +
      l('clock', 'var(--link)', 'Sinalização e abordagem (Arts. 90 e 280)', 'Analisando…') + l('clock', 'var(--t4)', 'Jurisprudência do STJ e das JARIs', 'Na fila', 1) + '</div></div>';
  };
  M.boleto = function () { return '<div class="mz mz-card mz-drw" style="border-left:1px solid var(--b1)">' + detalhe(1) + '</div>'; };
  M.condutor = function () {
    var d = function (a, b) { return '<div><small>' + a + '</small><span>' + b + '</span></div>'; };
    return '<div class="mz mz-card"><div class="mz-row mz-between"><span class="mz-row">' + ico('msg', 14) + '<b>AF12890319</b></span>' + chip('warn', 'A vencer') + '</div>' +
      '<div class="mz-kv"><span>' + ico('user', 14) + 'Condutor</span><span>' + av('MS') + '<u>Marcelo da Silva</u></span></div>' +
      '<div class="mz-menu" style="padding:12px;gap:12px"><div class="mz-person">' + av('MS', 'lg') + '<div><b>Marcelo da Silva</b><small>CNH cat. E · válida até 03/2028</small></div>' + chip('ok', 'Score 82') + '</div>' +
      '<div class="mz-dl" style="grid-template-columns:repeat(2,minmax(0,1fr))">' + d('Pontos na CNH', '14 de 40') + d('Multas no ano', '12') + d('Frota', 'Frota Sul') + d('Veículo atual', 'RLM4B21') + '</div></div>' +
      '<div class="mz-row" style="color:var(--t2)"><span style="color:var(--t3);display:flex">' + ico('user', 14) + '</span><span class="mz-grow mz-ell">Condutor identificado pela placa: Marcelo da Silva</span><small>18/09</small></div>' +
      '<span class="mz-btn pri blk">' + ico('user', 14) + 'Indicar condutor</span></div>';
  };
  M.busca = function () { return '<div class="mz mz-aibar">' + ico('spark', 20, 1.4) + '<span>Pesquisa com IA</span></div>'; };

  /* ---------- janela do app ---------- */
  var RAIL = [['painel', 'grid', 'Painel'], ['infracoes', 'msg', 'Infrações'], ['frota', 'truck', 'Frota'], ['analise', 'chart', 'Análise'], ['ia', 'spark', 'IA']];
  var SIDE = {
    painel: ['Painel', 'Nova multa', 'N', [['grid', 'Visão geral'], ['bell', 'Notificações', 3], 'Dashboards', ['card', 'IPVA'], ['cup', 'Bonificações'], ['user', 'Condutores'], 'Atalhos', ['clock', 'Multas a vencer', 18], ['gavel', 'Recursos em andamento', 4], ['card', 'Dados de pagamento']]],
    infracoes: ['Infrações', 'Nova multa', 'N', [['kanban', 'Pipeline'], ['msg', 'Multas', 53], ['gavel', 'Recursos', 4], ['doc', 'Multas administrativas'], 'Atalhos', ['clock', 'A vencer esta semana', 18], ['check', 'Com recurso possível', 7], ['user', 'Sem condutor indicado', 5]]],
    analise: ['Análise', 'Novo relatório', 'R', [['chart', 'Relatórios'], ['down', 'Exportações'], ['cal', 'Agendamentos'], 'Salvos por você', ['doc', 'Resumo de multas do mês'], ['user', 'Condutores com mais infrações'], ['clock', 'Prazos da semana']]]
  };
  function janela(area, ativo, trilha, acoes, filtros, corpo) {
    var s = SIDE[area];
    return '<div class="mz mz-app"><div class="mz-top">' + ico('home', 15) + '<span class="mz-org"><i>FM</i>FrotaMais LTDA</span><span class="mz-find">' + ico('search', 13) + 'Buscar multas, placas e condutores<span class="mz-kbd">Ctrl K</span></span>' +
      '<span class="mz-tr">' + ico('eye', 15) + '<span>' + ico('spark', 14) + 'Pesquisa com IA</span>' + ico('bell', 15) + av('KS') + '</span></div><div class="mz-body">' +
      '<nav class="mz-rail">' + RAIL.map(function (r) { return '<span class="' + (r[0] === area ? 'on' : '') + '">' + ico(r[1], 17) + r[2] + '</span>'; }).join('') + '<span>' + ico('gear', 17) + 'Configurações</span></nav>' +
      '<div class="mz-sheet"><aside class="mz-side"><h5>' + s[0] + ico('side', 15) + '</h5><span class="mz-new">' + ico('plus', 14, 2) + s[1] + '<span class="mz-kbd">' + s[2] + '</span></span>' +
      s[3].map(function (n) { return typeof n === 'string' ? '<span class="mz-grp">' + n + '</span>' : '<span class="mz-nav' + (n[1] === ativo ? ' on' : '') + '">' + ico(n[0], 14) + '<span class="mz-ell">' + n[1] + '</span>' + (n[2] ? '<em>' + n[2] + '</em>' : '') + '</span>'; }).join('') +
      '<span class="mz-nav hlp">' + ico('help', 14) + 'Central de ajuda</span></aside><section class="mz-main"><div class="mz-head">' + trilha[0] + ico('chev', 12, 2) + '<b>' + trilha[1] + '</b><span class="mz-grow"></span>' + (acoes || '') + '</div>' +
      (filtros ? '<div class="mz-fil">' + filtros + '</div>' : '') + corpo + '</section></div></div></div>';
  }
  var exportar = '<span class="mz-btn" style="height:28px">' + ico('down', 13, 2) + 'Exportar</span>';
  var sel = function (t, i) { return '<span class="mz-sel">' + (i ? ico(i, 13) : '') + t + ico('cd', 12, 2) + '</span>'; };
  function kpi(l, i, v, extra, s) { return '<div class="mz-kpi"><span><span>' + l + '</span><i>' + ico(i, 13) + '</i></span><strong>' + v + (extra || '') + '</strong><small>' + s + '</small></div>'; }

  var VIEWS = {
    visao: function () {
      var cols = '--cols:minmax(0,1.35fr) .85fr 1.05fr .95fr 1.1fr;--colsm:minmax(0,1.3fr) .9fr 1.1fr';
      var linha = function (i, n, q, v, c, ct, u) { return '<div class="mz-tr2" style="' + cols + '"><span>' + av(i) + '<b class="mz-ell">' + n + '</b></span><span class="r">' + q + '</span><span class="r">' + v + '</span><span class="x">' + chip(c, ct) + '</span><span class="x">' + u + '</span></div>'; };
      return janela('painel', 'Visão geral', ['Painel', 'Visão geral'], exportar,
        'Resumo das multas da frota<span class="hide mz-row">Período ' + sel('Últimos 30 dias', 'cal') + ' Frota ' + sel('Todas as frotas') + '</span><span class="mz-grow"></span><span class="hide">Atualizado há 5 min</span>',
        '<div class="mz-cont"><div class="mz-kpis">' + kpi('Multas cadastradas', 'doc', '53', '', 'R$ 100.430,00 no total') + kpi('Novas infrações', 'clock', '10', chip('err nd', '↑ 10%'), 'nesta semana') +
        kpi('Multas pagas', 'check', '623', '', 'R$ 10.000,00 economizados') + kpi('Multas a vencer', 'clock', '18', '', 'aprox. R$ 17.999,90') + '</div>' +
        '<div class="mz-2c"><div class="mz-stack"><div class="mz-card">' + head('Infrações por condutor', 'Ordenado por valor total', 'Ver todos') + '<div class="mz-tb">' +
        '<div class="mz-tr2 h" style="' + cols + '"><span>Condutor</span><span class="r">Infrações</span><span class="r">Valor total</span><span class="x">Pontuação</span><span class="x">Última infração</span></div>' +
        linha('MS', 'Marcelo da Silva', 12, 'R$ 10.420,00', 'err', 'Crítico', 'há 2 dias') + linha('YT', 'Yukon Takahashi', 7, 'R$ 6.180,00', '', 'Atenção', 'há 1 semana') + linha('AL', 'Ana Lima', 4, 'R$ 2.310,00', 'az', 'Bom', 'há 2 semanas') +
        linha('RC', 'Rafael Costa', 2, 'R$ 880,00', 'ok', 'Excelente', 'há 1 mês') + linha('JP', 'Juliana Prado', 1, 'R$ 195,23', 'ok', 'Excelente', 'há 2 meses') + '</div></div>' +
        '<div class="mz-card">' + head('Multas com maior incidência', 'Top 3 por valor · últimos 30 dias', 'Ver todas') + '<div class="mz-inc">' +
        [['Excesso de velocidade até 20%', 128, 'R$ 42.300', 100], ['Avanço de sinal vermelho', 61, 'R$ 28.900', 48], ['Estacionar em local proibido', 44, 'R$ 14.200', 34]].map(function (x) { return '<div><span>' + x[0] + '</span><span>' + x[1] + '</span><b>' + x[2] + '</b><span class="mz-bar"><i style="--w:' + x[3] + '%"></i></span></div>'; }).join('') + '</div></div></div>' +
        '<div class="mz-stack">' + aVencer() + '<div class="mz-card">' + head('Multas por gravidade', '53 multas no período', 'Ver detalhes') +
        '<div class="mz-seg"><i style="--f:17;--c:var(--g5)"></i><i style="--f:32;--c:var(--g4)"></i><i style="--f:28;--c:var(--g3)"></i><i style="--f:23;--c:var(--g2)"></i></div><div class="mz-leg">' +
        [['Gravíssima', 9, '17%', 5], ['Grave', 17, '32%', 4], ['Média', 15, '28%', 3], ['Leve', 12, '23%', 2]].map(function (x) { return '<span><i style="--c:var(--g' + x[3] + ')"></i>' + x[0] + '<b>' + x[1] + '</b><em>' + x[2] + '</em></span>'; }).join('') + '</div></div>' +
        '<div class="mz-card">' + head('Multas por mês', 'Últimos 6 meses') + '<div class="mz-mes">' + [['Mai', 62], ['Jun', 72], ['Jul', 66], ['Ago', 86], ['Set', 78], ['Out', 88, 1]].map(function (x, i) { return '<div><i style="--h:' + x[1] + '%;' + (x[2] ? '--c:var(--g4);' : '') + 'animation-delay:' + i * 60 + 'ms"></i>' + x[0] + '</div>'; }).join('') + '</div></div></div></div></div>');
    },
    pipeline: function () {
      return janela('infracoes', 'Pipeline', ['Infrações', 'Pipeline'], exportar,
        '<span class="mz-sel" style="min-width:150px;color:var(--t4)">' + ico('search', 13) + 'Buscar no quadro</span><span class="hide mz-row">Responsável ' + sel('Todos') + ' Gravidade ' + sel('Todas') + ' Agrupar por ' + sel('Status') + '</span><span class="mz-grow"></span><span class="hide">12 multas</span>',
        '<div class="mz-cont">' + quadro([0, 1, 2, 3]) + '</div>');
    },
    recursos: function () {
      var st = function (c, n, t, s) { return '<div class="mz-step ' + c + '"><i>' + (c === 'ok' ? ico('check', 10, 3) : n) + '</i><b>' + t + '</b><small>' + s + '</small></div>'; };
      return janela('infracoes', 'Recursos', ['Recursos', 'Novo recurso'], '', '',
        '<div class="mz-cont"><div class="mz-rec"><div><span class="mz-cap">Seu recurso</span><div class="mz-steps">' + st('ok', 1, 'Multa', 'Vincule a multa da tabela') + st('ok', 2, 'Perguntas', 'Detalhes da autuação') + st('ok', 3, 'Análise da IA', 'Teses de defesa encontradas') +
        st('at', 4, 'Dados', 'Condutor e veículo') + st('', 5, 'Petição', 'Revisão e envio') + '</div><div class="mz-card" style="padding:10px 12px;gap:4px"><div class="mz-row mz-between"><span class="mz-cap">Multa vinculada</span><span class="mz-link">Trocar</span></div><b>AF12890319</b><small>Excesso de velocidade até 20% · Itajaí/SC</small></div></div>' +
        '<div class="mz-card"><div><small style="color:var(--link);font-weight:600">Etapa 4 de 5</small><h4 style="margin:2px 0;font-size:16px;line-height:24px;font-weight:600;color:var(--t1)">Dados do recurso</h4><small>Confira o que vai na petição. Os dados vieram do cadastro da frota e do auto de infração.</small></div>' +
        corpoDados() + '<div><b style="font-size:12px">Observações para a petição (opcional)</b><div class="mz-area" style="margin-top:6px">Algo que a petição deve mencionar? Ex.: o veículo estava carregado e seguia no fluxo da via.</div></div>' +
        '<div class="mz-foot"><span class="mz-btn gh">' + ico('left', 13, 2) + 'Voltar</span><span class="mz-grow"></span><span class="mz-btn">Salvar rascunho</span><span class="mz-btn pri">Gerar petição</span></div></div></div></div>');
    },
    pagamentos: function () {
      var cols = '--cols:minmax(0,1.5fr) .7fr minmax(0,1.1fr)';
      var l = function (c, d, p, i, n, on) { return '<div class="mz-tr2' + (on ? ' sel' : '') + '" style="' + cols + '"><span class="c2"><b>' + c + '</b><small class="mz-ell">' + d + '</small></span><span><b>' + p + '</b></span><span>' + av(i) + '<b class="mz-ell">' + n + '</b></span></div>'; };
      return janela('infracoes', 'Multas', ['Infrações', 'Multas'], '', '',
        '<div class="mz-det"><div><div class="mz-tb"><div class="mz-tr2 h" style="' + cols + '"><span>Auto de infração</span><span>Placa</span><span>Condutor</span></div>' +
        l('AF12890319', 'Excesso de velocidade até 20%', 'RLM4B21', 'MS', 'Marcelo da Silva', 1) + l('AD12341245', 'Avanço de sinal vermelho', 'QXT2C10', 'YT', 'Yukon Takahashi') + l('AF55120988', 'Uso de celular ao dirigir', 'PLA9F33', 'AL', 'Ana Lima') +
        l('AB78214512', 'Estacionar em local proibido', 'RLM4B21', 'MS', 'Marcelo da Silva') + l('AE90127734', 'Excesso de velocidade até 50%', 'KTR4D88', 'RC', 'Rafael Costa') + l('AC33019876', 'Ultrapassagem proibida', 'QXT2C10', 'YT', 'Yukon Takahashi') +
        l('AF12001943', 'Excesso de velocidade até 20%', 'MNB7A21', 'JP', 'Juliana Prado') + '</div><small style="padding:10px">Mostrando 7 de 53</small></div><div class="mz-drw">' + detalhe(1) + '</div></div>');
    },
    relatorios: function () {
      var up = function (t) { return chip('err nd', '↑ ' + t); };
      return janela('analise', 'Relatórios', ['Relatórios', 'Ranking de infrações e valores'], '<span class="mz-btn" style="height:28px">' + ico('chart', 13) + 'Trocar relatório</span>',
        '<span class="hide mz-row">Data de ' + sel('Entrada no sistema') + '</span>Período ' + sel('01/10 a 28/10/2026', 'cal') + '<span class="hide mz-row">Ordenar ' + sel('Mais ocorrências') + '</span><span class="mz-grow"></span><span class="mz-btn pri" style="height:28px">' + ico('down', 13, 2) + 'Exportar</span>',
        '<div class="mz-cont"><b>01 a 28 de outubro de 2026 · 1.240 multas · R$ 186.420,00</b><div class="mz-kpis">' + kpi('Multas no período', 'doc', '1.240', up('8%'), 'vs. 1.148 em setembro') + kpi('Valor acumulado', 'coin', 'R$ 186,4 mil', up('5%'), 'vs. R$ 177,5 mil em setembro') +
        kpi('Valor médio por multa', 'coin', 'R$ 150,34', '', 'no período') + kpi('Infrações diferentes', 'chart', '37', '', '8 somam 71% das multas') + '</div>' +
        '<div class="mz-card">' + head('Maior número de ocorrências', 'As infrações mais frequentes no período · muda com "Ordenar por"') + ocorrencias(6) + '</div></div>');
    }
  };
  M.app = function (view) { return (VIEWS[view] || VIEWS.visao)(); };

  window.MZ = M;
})();
