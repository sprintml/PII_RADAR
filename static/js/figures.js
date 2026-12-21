// Draws the interactive figures (overview, findings and results), runs the method animation and copies the
// BibTeX entry. This is the unchanged script of the page draft.
{
const D = {"mia":[["anonymizer_4b","credit_card|number",87.0,2.679,"t"],["anonymizer_4b","email",97.8,2.053,"t"],["anonymizer_4b","name",99.0,2.534,"t"],["anonymizer_4b","phone_number",95.1,1.857,"t"],["anonymizer_4b","public_ipv4",82.4,2.005,"t"],["openpipe","credit_card|number",45.5,1.087,"t"],["openpipe","email",96.8,2.289,"t"],["openpipe","name",98.9,2.412,"t"],["openpipe","phone_number",64.2,1.281,"t"],["openpipe","public_ipv4",87.1,2.125,"t"],["openpipe_radar","credit_card|number",45.5,1.21,"t"],["openpipe_radar","email",96.8,1.939,"t"],["openpipe_radar","name",98.9,1.324,"t"],["openpipe_radar","phone_number",64.2,1.04,"t"],["openpipe_radar","public_ipv4",87.1,1.574,"t"],["piiranha","credit_card|number",82.9,1.694,"t"],["piiranha","email",98.4,1.339,"t"],["piiranha","name",72.2,1.341,"t"],["piiranha","phone_number",69.1,1.239,"t"],["piiranha","public_ipv4",45.6,1.083,"t"],["presidio","credit_card|number",80.5,1.367,"t"],["presidio","email",98.8,2.559,"t"],["presidio","name",97.6,2.082,"t"],["presidio","phone_number",63.9,1.162,"t"],["presidio","public_ipv4",17.0,1.056,"t"],["privacy_filter","credit_card|number",64.9,1.515,"t"],["privacy_filter","email",96.7,2.07,"t"],["privacy_filter","name",73.2,1.642,"t"],["privacy_filter","phone_number",66.7,1.294,"t"],["privacy_filter","public_ipv4",64.5,1.521,"t"],["privasis","credit_card|number",95.6,1.946,"t"],["privasis","email",97.7,2.471,"t"],["privasis","name",94.6,1.986,"t"],["privasis","phone_number",87.0,1.804,"t"],["privasis","public_ipv4",45.4,1.25,"t"],["privasis_cleaner_4b","credit_card|number",70.3,1.487,"t"],["privasis_cleaner_4b","email",97.8,2.116,"t"],["privasis_cleaner_4b","name",92.5,2.134,"t"],["privasis_cleaner_4b","phone_number",79.5,1.47,"t"],["privasis_cleaner_4b","public_ipv4",15.4,1.034,"t"],["anonymizer_4b","credit_card|number",87.0,2.036,"r"],["anonymizer_4b","email",97.8,2.385,"r"],["anonymizer_4b","name",99.0,3.399,"r"],["anonymizer_4b","phone_number",95.1,2.081,"r"],["anonymizer_4b","public_ipv4",82.4,1.964,"r"],["openpipe","credit_card|number",45.5,1.206,"r"],["openpipe","email",96.8,2.431,"r"],["openpipe","name",98.9,3.02,"r"],["openpipe","phone_number",64.2,1.319,"r"],["openpipe","public_ipv4",87.1,1.923,"r"],["openpipe_radar","credit_card|number",45.5,1.178,"r"],["openpipe_radar","email",96.8,2.43,"r"],["openpipe_radar","name",98.9,3.03,"r"],["openpipe_radar","phone_number",64.2,1.302,"r"],["openpipe_radar","public_ipv4",87.1,1.931,"r"],["piiranha","credit_card|number",82.9,1.891,"r"],["piiranha","email",98.4,2.52,"r"],["piiranha","name",72.2,1.794,"r"],["piiranha","phone_number",69.1,1.35,"r"],["piiranha","public_ipv4",45.6,1.216,"r"],["presidio","credit_card|number",80.5,1.635,"r"],["presidio","email",98.8,2.548,"r"],["presidio","name",97.6,3.176,"r"],["presidio","phone_number",63.9,1.269,"r"],["presidio","public_ipv4",17.0,1.068,"r"],["privacy_filter","credit_card|number",64.9,1.41,"r"],["privacy_filter","email",96.7,2.31,"r"],["privacy_filter","name",73.2,1.809,"r"],["privacy_filter","phone_number",66.7,1.372,"r"],["privacy_filter","public_ipv4",64.5,1.308,"r"],["privasis","credit_card|number",95.6,2.162,"r"],["privasis","email",97.7,2.478,"r"],["privasis","name",94.6,2.589,"r"],["privasis","phone_number",87.0,1.71,"r"],["privasis","public_ipv4",45.4,1.261,"r"],["privasis_cleaner_4b","credit_card|number",70.3,1.437,"r"],["privasis_cleaner_4b","email",97.8,2.497,"r"],["privasis_cleaner_4b","name",92.5,2.494,"r"],["privasis_cleaner_4b","phone_number",79.5,1.437,"r"],["privasis_cleaner_4b","public_ipv4",15.4,1.068,"r"]],"ext":[["openpipe","credit_card|number",45.5,5.333,"t"],["openpipe","email",96.8,0.921,"t"],["openpipe","public_ipv4",87.1,4.826,"t"],["openpipe","phone_number",64.2,1.8,"t"],["openpipe","name",98.9,1.077,"t"],["piiranha","credit_card|number",82.9,7.845,"t"],["piiranha","email",98.4,0.988,"t"],["piiranha","public_ipv4",45.6,2.571,"t"],["piiranha","phone_number",69.1,1.799,"t"],["piiranha","name",72.2,1.108,"t"],["presidio","credit_card|number",80.5,5.795,"t"],["presidio","email",98.8,0.975,"t"],["presidio","public_ipv4",17.0,1.594,"t"],["presidio","phone_number",63.9,1.472,"t"],["presidio","name",97.6,1.065,"t"],["privacy_filter","credit_card|number",64.9,10.788,"t"],["privacy_filter","email",96.7,0.949,"t"],["privacy_filter","public_ipv4",64.5,3.768,"t"],["privacy_filter","phone_number",66.7,1.92,"t"],["privacy_filter","name",73.2,1.144,"t"],["openpipe_radar","credit_card|number",45.5,2.741,"t"],["openpipe_radar","email",96.8,0.766,"t"],["openpipe_radar","public_ipv4",87.1,4.25,"t"],["openpipe_radar","phone_number",64.2,1.187,"t"],["openpipe_radar","name",98.9,0.744,"t"],["privasis","credit_card|number",95.6,14.429,"t"],["privasis","email",97.7,0.983,"t"],["privasis","public_ipv4",45.4,3.96,"t"],["privasis","phone_number",87.0,1.87,"t"],["privasis","name",94.6,1.032,"t"],["privasis_cleaner_4b","credit_card|number",70.3,4.927,"t"],["privasis_cleaner_4b","email",97.8,0.975,"t"],["privasis_cleaner_4b","public_ipv4",15.4,2.348,"t"],["privasis_cleaner_4b","phone_number",79.5,1.8,"t"],["privasis_cleaner_4b","name",92.5,1.162,"t"],["anonymizer_4b","credit_card|number",87.0,13.938,"t"],["anonymizer_4b","email",97.8,0.889,"t"],["anonymizer_4b","public_ipv4",82.4,4.798,"t"],["anonymizer_4b","phone_number",95.1,1.638,"t"],["anonymizer_4b","name",99.0,1.0,"t"],["openpipe","credit_card|number",45.5,4.174,"r"],["openpipe","email",96.8,0.88,"r"],["openpipe","public_ipv4",87.1,5.21,"r"],["openpipe","phone_number",64.2,1.665,"r"],["openpipe","name",98.9,1.0,"r"],["piiranha","credit_card|number",82.9,5.617,"r"],["piiranha","email",98.4,0.935,"r"],["piiranha","public_ipv4",45.6,2.845,"r"],["piiranha","phone_number",69.1,1.69,"r"],["piiranha","name",72.2,1.132,"r"],["presidio","credit_card|number",80.5,3.536,"r"],["presidio","email",98.8,0.921,"r"],["presidio","public_ipv4",17.0,1.64,"r"],["presidio","phone_number",63.9,1.623,"r"],["presidio","name",97.6,1.057,"r"],["privacy_filter","credit_card|number",64.9,5.286,"r"],["privacy_filter","email",96.7,0.937,"r"],["privacy_filter","public_ipv4",64.5,3.596,"r"],["privacy_filter","phone_number",66.7,1.671,"r"],["privacy_filter","name",73.2,1.124,"r"],["openpipe_radar","credit_card|number",45.5,4.061,"r"],["openpipe_radar","email",96.8,0.902,"r"],["openpipe_radar","public_ipv4",87.1,5.049,"r"],["openpipe_radar","phone_number",64.2,1.643,"r"],["openpipe_radar","name",98.9,1.046,"r"],["privasis","credit_card|number",95.6,9.647,"r"],["privasis","email",97.7,0.901,"r"],["privasis","public_ipv4",45.4,3.045,"r"],["privasis","phone_number",87.0,1.751,"r"],["privasis","name",94.6,1.073,"r"],["privasis_cleaner_4b","credit_card|number",70.3,2.892,"r"],["privasis_cleaner_4b","email",97.8,0.904,"r"],["privasis_cleaner_4b","public_ipv4",15.4,1.6,"r"],["privasis_cleaner_4b","phone_number",79.5,1.678,"r"],["privasis_cleaner_4b","name",92.5,1.099,"r"],["anonymizer_4b","credit_card|number",87.0,11.0,"r"],["anonymizer_4b","email",97.8,0.863,"r"],["anonymizer_4b","public_ipv4",82.4,4.904,"r"],["anonymizer_4b","phone_number",95.1,1.946,"r"],["anonymizer_4b","name",99.0,1.083,"r"]],"tpr":{"pii_radar":[98.88,11.818],"openpipe":[78.5,30.307],"piiranha":[73.64,12.051],"presidio":[71.56,26.466],"privacy_filter":[73.2,21.095],"openpipe_radar":[78.5,18.527],"privasis":[84.06,25.534],"privasis_cleaner_4b":[71.11,20.99],"anonymizer_4b":[92.25,26.319],"scenario0":[0.0,7.276]}};

const NAME = {openpipe:'OpenPipe Mask', openpipe_radar:'OpenPipe Rewrite', piiranha:'Piiranha', presidio:'Presidio', privacy_filter:'OPF', privasis:'Privasis Cleaner 0.6B', privasis_cleaner_4b:'Privasis Cleaner 4B', anonymizer_4b:'Anonymizer 4B', pii_radar:'PII-RADAR', scenario0:'No scrubbing'};
const GROUP = {openpipe:'mask', piiranha:'mask', presidio:'mask', privacy_filter:'mask', openpipe_radar:'rew', privasis:'rew', privasis_cleaner_4b:'rew', anonymizer_4b:'rew', pii_radar:'radar', scenario0:'none'};
const TYPES = [['credit_card|number','Card number','--c-card'],['public_ipv4','IP address','--c-ip'],['phone_number','Phone number','--c-phone'],['email','E-mail','--c-email'],['name','Name','--c-name']];
const TCOL = Object.fromEntries(TYPES.map(t => [t[0], t]));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const radio = (name, fn) => { for (const r of document.querySelectorAll(`input[name=${name}]`)) r.addEventListener('change', e => fn(e.target.value)); };
const pct = (v, max) => (v / max * 100).toFixed(1) + '%';

/* ---------- teaser ---------- */
const REC = [
  ['Hi, I\'m ', {t:'NAME', v:'Ann Lee', lq:'John Doe', hq:'Tomás Reyes'}, '. Reach me at ', {t:'EMAIL', v:'alee@corvane.net', lq:'user@example.com', hq:'t.reyes@brevik.org'}, '.'],
  ['Charge card ', {t:'CARD', v:'4929 1844 0371 5562', miss:1}, ' for ', {t:'NAME', v:'Raj Patel', lq:'REDACTED', hq:'Ola Berg'}, '.'],
  ['Server ', {t:'IP', v:'172.16.4.21', lq:'0.0.0.0', hq:'192.168.31.40'}, ' belongs to ', {t:'NAME', v:'Mia Chen', lq:'John Doe', hq:'Amara Diallo'}, '.'],
  ['Call ', {t:'NAME', v:'Jonas Weber', lq:'John Doe', hq:'Kai Lindqvist'}, ' at ', {t:'PHONE', v:'+49 30 5557 2180', lq:'REDACTED', hq:'+44 20 7946 0321'}, '.'],
  ['Invoice sent to ', {t:'EMAIL', v:'t.okafor@quillmail.com', miss:1}, ' today.'],
  ['Login from ', {t:'IP', v:'10.24.188.7', lq:'0.0.0.0', hq:'10.7.92.13'}, ' by ', {t:'EMAIL', v:'sara.k@lumoro.de', lq:'user@example.com', hq:'noor.h@fjordpost.no'}, '.'],
  ['Ship to ', {t:'NAME', v:'Elena Rossi', lq:'REDACTED', hq:'Lin Wu'}, ', phone ', {t:'PHONE', v:'+39 02 5550 1934', lq:'REDACTED', hq:'+33 1 5550 8812'}, '.'],
  ['Card ', {t:'CARD', v:'5412 7700 1934 2208', lq:'XXXX XXXX XXXX XXXX', hq:'4716 2290 8813 0457'}, ' declined for ', {t:'NAME', v:'Wei Zhang', lq:'John Doe', hq:'Sofia Marquez'}, '.']
];
const corpus = document.getElementById('corpus'), sheet = document.getElementById('sheet');
function renderCorpus(mode) {
  corpus.innerHTML = REC.map(r => '<li>' + r.map(p => {
    if (typeof p === 'string') return esc(p);
    if (p.miss || mode === 'none') return `<span class="v${p.miss ? ' miss' : ' det'}">${esc(p.v)}</span>`;
    if (mode === 'mask') return `<span class="v tag">[${p.t}]</span>`;
    return `<span class="v ${mode === 'rew' ? 'lq' : 'hq'}">${esc(mode === 'rew' ? p.lq : p.hq)}</span>`;
  }).join('') + '</li>').join('');
}
const base = D.tpr.scenario0[1], LKMAX = 36;
const LKG = [
  ['none', 'No scrubbing', '', ['scenario0']],
  ['mask', 'Masking', '4 scrubbers', ['piiranha', 'privacy_filter', 'presidio', 'openpipe']],
  ['rew', 'Rewriting', '4 scrubbers', ['openpipe_radar', 'privasis_cleaner_4b', 'privasis', 'anonymizer_4b']],
  ['radar', 'PII-RADAR', '', ['pii_radar']]
];
const lk = document.getElementById('lk'), readout = document.getElementById('readout');
const span = ks => { const vs = ks.map(k => D.tpr[k][1]); return [Math.min(...vs), Math.max(...vs)]; };
lk.innerHTML = LKG.map(([g, name, sub, ks]) => {
  const [lo, hi] = span(ks), many = ks.length > 1;
  const dots = ks.map(k => `<i title="${NAME[k]}: ${D.tpr[k][1].toFixed(1)}%"></i>`.replace('<i ', `<i style="left:${pct(D.tpr[k][1], LKMAX)}" `)).join('');
  const rng = many ? `<span class="rng" style="left:${pct(lo, LKMAX)};width:${pct(hi - lo, LKMAX)}"></span>` : '';
  const labs = (many ? `<b style="right:calc(${(100 - lo / LKMAX * 100).toFixed(1)}% + 13px)">${lo.toFixed(1)}</b>` : '') + `<b style="left:calc(${pct(hi, LKMAX)} + 13px)">${hi.toFixed(1)}%</b>`;
  return `<button type="button" class="lkr ${g}" data-g="${g}" aria-label="${name}: ${many ? lo.toFixed(1) + ' to ' + hi.toFixed(1) : hi.toFixed(1)}% TPR"><span class="n">${name}</span><span class="lkt"><span class="ref" style="left:${pct(base, LKMAX)}"></span>${rng}${dots}${labs}</span></button>`;
}).join('');
document.getElementById('lkax').innerHTML = [0, 10, 20, 30].map(v => `<span style="left:${pct(v, LKMAX)}">${v}%</span>`).join('');
lk.addEventListener('click', e => { const r = e.target.closest('.lkr'); if (!r) return; const inp = document.getElementById('mode-' + r.dataset.g); inp.checked = true; setMode(r.dataset.g); });
function setMode(mode) {
  renderCorpus(mode);
  for (const r of lk.children) { r.classList.toggle('on', r.dataset.g === mode); r.setAttribute('aria-pressed', r.dataset.g === mode); }
  const ks = LKG.find(x => x[0] === mode)[3], [lo, hi] = span(ks);
  readout.querySelector('b').textContent = ks.length > 1 ? `${lo.toFixed(1)}–${hi.toFixed(1)}%` : `${hi.toFixed(1)}%`;
  readout.querySelector('span').textContent = mode === 'none' ? 'baseline' : mode === 'radar' ? `${(hi / base).toFixed(1)}× no scrubbing` : `up to ${(hi / base).toFixed(1)}× no scrubbing`;
  readout.classList.toggle('hot', mode === 'mask' || mode === 'rew');
  readout.classList.toggle('good', mode === 'radar');
}
radio('mode', setMode);
setMode('mask');

/* ---------- findings ---------- */
const GC = k => ({rew: '--c-rew', radar: '--teal'})[GROUP[k]] || '--c-mask';
const GN = k => GROUP[k] === 'rew' ? 'rewriting' : 'masking';
const fmt = v => v >= 10 ? v.toFixed(1) : v.toFixed(2);
function scale(d, r, log) { const f = log ? Math.log : (v => v); return v => r[0] + (f(v) - f(d[0])) / (f(d[1]) - f(d[0])) * (r[1] - r[0]); }
function ptSvg(k, x, y, tip, r = 5.5) {
  return `<g class="pt" data-k="${k}" tabindex="0" role="img" aria-label="${esc(tip)}" data-tip="${esc(tip)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="${r}" fill="var(${GC(k)})" stroke="var(--sheet)" stroke-width="1.2"/></g>`;
}
/* hover one point: highlight that scrubber everywhere in the figure, tooltip on the point */
function linkFig(fig) {
  const tip = fig.querySelector('.tip'), who = fig.querySelector('.who');
  const on = e => {
    const g = e.target.closest && e.target.closest('.pt');
    if (!g) return off();
    const k = g.dataset.k;
    fig.classList.add('hl');
    for (const p of fig.querySelectorAll('.pt')) p.classList.toggle('on', p.dataset.k === k);
    who.textContent = GROUP[k] === 'radar' ? NAME[k] : `${NAME[k]} · ${GN(k)}`;
    const b = fig.getBoundingClientRect(), r = g.getBoundingClientRect();
    tip.textContent = g.dataset.tip;
    tip.style.left = Math.min(Math.max(r.left + r.width / 2 - b.left, 120), b.width - 120) + 'px';
    tip.style.top = (r.top - b.top) + 'px'; tip.classList.add('on');
  };
  const off = () => { fig.classList.remove('hl'); for (const p of fig.querySelectorAll('.pt.on')) p.classList.remove('on'); who.textContent = ''; tip.classList.remove('on'); };
  fig.addEventListener('pointerover', on); fig.addEventListener('focusin', on);
  fig.addEventListener('pointerleave', off); fig.addEventListener('focusout', off);
}
let att = 'mia';
const ptsOf = a => D[a].filter(r => r[4] === 't');
const tick = v => v >= 1 ? String(v) : String(v).replace(/^0/, '');

/* 01: small multiples, gain vs detection per type */
const f1 = document.getElementById('f1'), sm = document.getElementById('sm'); linkFig(f1);
const SHORT = {'Card number': 'Card no.', 'IP address': 'IP', 'Phone number': 'Phone'};
sm.innerHTML = TYPES.map(([k, n]) => `<div data-t="${k}"><h4>${SHORT[n] || n}<b></b></h4><svg role="img" aria-label="${n}: leakage gain against detection rate, one dot per scrubber"></svg></div>`).join('');
function draw1() {
  const log = att === 'ext', yd = log ? [0.65, 16] : [0.9, 2.8], yt = log ? [1, 3, 10] : [1, 1.5, 2, 2.5];
  const pts = ptsOf(att);
  for (const box of sm.children) {
    const t = box.dataset.t, svg = box.querySelector('svg'), ps = pts.filter(r => r[1] === t);
    const W = svg.clientWidth || 150, H = Math.round(Math.max(150, Math.min(200, W * 1.05)));
    const m = {l: 26, r: 8, t: 8, b: 22};
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H);
    const xs = ps.map(r => r[2]), lo = Math.min(...xs), hi = Math.max(...xs);
    /* per-panel x range: pad the data, pick a round step giving 2-4 ticks */
    const step = [0.5, 1, 2, 5, 10, 20, 25].find(st => (hi - lo + 2) / st <= 3) || 25;
    const x0 = Math.max(0, Math.floor((lo - (hi - lo) * 0.08 - 0.3) / step) * step), x1 = Math.min(100, Math.ceil((hi + (hi - lo) * 0.08 + 0.3) / step) * step);
    const xt = []; for (let v = x0; v <= x1 + 1e-9; v += step) xt.push(+v.toFixed(1));
    const X = scale([x0, x1], [m.l, W - m.r]), Y = scale(yd, [H - m.b, m.t], log);
    let s = '';
    for (const v of xt) s += `<line class="gl" x1="${X(v)}" x2="${X(v)}" y1="${m.t}" y2="${H - m.b}"/><text x="${X(v)}" y="${H - m.b + 15}" text-anchor="middle">${v}</text>`;
    for (const v of yt) s += `<line class="gl" x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${m.l - 5}" y="${Y(v) + 4}" text-anchor="end">${tick(v)}</text>`;
    s += `<line class="one" x1="${m.l}" x2="${W - m.r}" y1="${Y(1)}" y2="${Y(1)}"/><line class="ax" x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}"/>`;
    {  /* least-squares trend, in log space for extraction */
      const g = v => log ? Math.log(v) : v, n = ps.length, mx = xs.reduce((a, v) => a + v, 0) / n, my = ps.reduce((a, r) => a + g(r[3]), 0) / n;
      const sl = ps.reduce((a, r) => a + (r[2] - mx) * (g(r[3]) - my), 0) / ps.reduce((a, r) => a + (r[2] - mx) ** 2, 0);
      const yv = x => { const v = my + sl * (x - mx); return log ? Math.exp(v) : v; };
      s += `<line class="fit" x1="${X(lo)}" y1="${Y(yv(lo))}" x2="${X(hi)}" y2="${Y(yv(hi))}"/>`;
    }
    for (const [k, , det, gn] of ps) s += ptSvg(k, X(det), Y(Math.min(Math.max(gn, yd[0]), yd[1])), `${NAME[k]} · ${TCOL[t][1]} · ${det}% detected · ${fmt(gn)}×`, 5);
    svg.innerHTML = s;
    const mg = mean(ps.map(r => r[3])), hb = box.querySelector('h4 b');
    hb.textContent = '';
  }
  if (att === 'mia') {
    const hi = mean(pts.filter(r => r[2] >= 95).map(r => r[3])), lo = mean(pts.filter(r => r[2] < 60).map(r => r[3]));
    document.getElementById('s1').innerHTML = `Better scrubbers&rsquo; misses leak <b>${hi.toFixed(1)}×</b> more`;
  } else {
    const top = pts.reduce((a, r) => r[3] > a[3] ? r : a);
    document.getElementById('s1').innerHTML = `Better scrubbers&rsquo; misses leak up to <b>${top[3].toFixed(0)}×</b> more`;
  }
}
const mean = a => a.reduce((s, v) => s + v, 0) / a.length;

/* 02: scrubber's misses vs random misses */
const f2 = document.getElementById('f2'); linkFig(f2);
function pairsFor(a) {
  const r = Object.fromEntries(D[a].filter(x => x[4] === 'r').map(x => [x[0] + x[1], x[3]]));
  return D[a].filter(x => x[4] === 't' && r[x[0] + x[1]] != null).map(x => [x, r[x[0] + x[1]]]);
}
function corr(ps) {
  const n = ps.length, mx = ps.reduce((s, p) => s + p[0], 0) / n, my = ps.reduce((s, p) => s + p[1], 0) / n;
  let sxy = 0, sxx = 0, syy = 0; for (const [x, y] of ps) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; }
  return sxy / Math.sqrt(sxx * syy);
}
function draw2() {
  const log = att === 'ext', ps = pairsFor(att), svg = f2.querySelector('svg');
  document.getElementById('s2').textContent = `(r = ${corr(ps.map(([x, y]) => [x[3], y])).toFixed(2)})`;
  const d = log ? [0.65, 16] : [0.9, 3.6], t = log ? [1, 2, 5, 10] : [1, 1.5, 2, 2.5, 3, 3.5];
  const W = svg.clientWidth || 600, H = Math.round(Math.max(280, Math.min(400, W * 0.56)));
  const m = {l: 48, r: 12, t: 10, b: 44};
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H);
  const X = scale(d, [m.l, W - m.r], log), Y = scale(d, [H - m.b, m.t], log);
  let s = '';
  for (const v of t) s += `<line class="gl" x1="${X(v)}" x2="${X(v)}" y1="${m.t}" y2="${H - m.b}"/><text x="${X(v)}" y="${H - m.b + 18}" text-anchor="middle">${v}</text><line class="gl" x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${m.l - 8}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
  s += `<line class="one" x1="${X(d[0])}" y1="${Y(d[0])}" x2="${X(d[1])}" y2="${Y(d[1])}"/><text class="al" x="${X(d[1]) - 6}" y="${Y(d[1]) + 18}" text-anchor="end">equal</text>`;
  s += `<line class="ax" x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}"/>`;
  s += `<text class="al" x="${(m.l + W - m.r) / 2}" y="${H - 4}" text-anchor="middle">Scrubber misses</text>`;
  s += `<text class="al" transform="translate(13 ${(m.t + H - m.b) / 2}) rotate(-90)" text-anchor="middle">Random misses</text>`;
  for (const [x, y] of ps) s += ptSvg(x[0], X(Math.min(x[3], d[1])), Y(Math.min(y, d[1])), `${NAME[x[0]]} · ${TCOL[x[1]][1]} · missed ${fmt(x[3])}× vs random ${fmt(y)}×`);
  svg.innerHTML = s;
}
function setAtt(v) {
  att = v;
  for (const r of document.querySelectorAll('input[name=att1],input[name=att2]')) r.checked = r.value === v;
  draw1(); draw2();
}
radio('att1', setAtt); radio('att2', setAtt);
new ResizeObserver(draw1).observe(sm); new ResizeObserver(draw2).observe(f2.querySelector('svg'));

/* 03: rewriting vs masking, same detector */
{
  const lo = 0.9, hi = 2.6, P = v => ((v - lo) / (hi - lo) * 100).toFixed(2), TK = [1, 1.5, 2, 2.5];
  const grid = TK.map(v => `<i class="g${v === 1 ? ' one' : ''}" style="left:${P(v)}%"></i>`).join('');
  document.getElementById('dbl').innerHTML = [['OpenPipe', 2.08, 1.51], ['Anonymizer 4B', 2.43, 2.23], ['Privasis Cleaner 4B', 1.90, 1.85], ['Privasis Cleaner 0.6B', 2.02, 2.03]].map(([n, mv, rv]) =>
    `<span class="n">${n}</span><div class="tr" role="img" aria-label="${n}: ${mv} masked, ${rv} rewritten">${grid}` +
    `<span class="ln" style="left:${P(Math.min(mv, rv))}%;width:${Math.abs(P(mv) - P(rv)).toFixed(2)}%"></span>` +
    `<span class="d" style="left:${P(mv)}%;background:var(--c-mask)"></span><span class="d" style="left:${P(rv)}%;background:var(--c-rew)"></span></div>` +
    `<span class="v">${mv.toFixed(2)} &rarr; <b>${rv.toFixed(2)}&times;</b></span>`).join('') +
    `<span class="sp"></span><div class="axl">${TK.map(v => `<span style="left:${P(v)}%">${v === 1 ? '1×<em> = no scrubbing</em>' : v + '×'}</span>`).join('')}</div><span class="sp"></span>`;
}
/* 04: fake validity and repetition */
document.getElementById('fq').innerHTML = `<span class="sp"></span><span class="h">Valid</span><span class="h">Top-10 share</span>` +
  [['OpenPipe', 53, 0.056], ['Anonymizer 4B', 38, 14], ['Privasis Cleaner 4B', 1, 74], ['Privasis Cleaner 0.6B', 1, 69], null, ['Real PII', 94, 0.66]].map(r => r ? (([n, ok, t]) =>
    `<span class="n${n === 'Real PII' ? ' ref' : ''}">${n}</span><div class="t ok" role="img" aria-label="${n}: ${ok}% valid"><i style="width:${ok * 0.8}%"></i><b>${ok}%</b></div>` +
    `<div class="t rp" role="img" aria-label="${n}: top 10 values are ${t}% of fakes"><i style="width:${t * 0.8}%"></i><b>${t}%</b></div>`)(r) : '<span class="sep"></span>').join('');

/* ---------- evaluation ---------- */
const M = {mia: {"pii_radar": [98.88, 1.535], "pii_radar_masked": [98.88, 3.769], "openpipe": [78.5, 2.082], "piiranha": [73.64, 1.323], "presidio": [71.56, 1.923], "privacy_filter": [73.2, 1.741], "openpipe_radar": [78.5, 1.512], "privasis": [84.06, 2.027], "privasis_cleaner_4b": [71.11, 1.847], "anonymizer_4b": [92.25, 2.226]},
  ext: {"pii_radar": [98.88, 1.073], "pii_radar_masked": [98.88, 2.047], "openpipe": [78.5, 1.405], "piiranha": [73.64, 1.4], "presidio": [71.56, 1.296], "privacy_filter": [73.2, 1.493], "openpipe_radar": [78.5, 1.048], "privasis": [84.06, 1.546], "privasis_cleaner_4b": [71.11, 1.333], "anonymizer_4b": [92.25, 1.482]}};
NAME.pii_radar_masked = 'PII-RADAR, masked'; GROUP.pii_radar_masked = 'radar';
function axes(svg, W, H, m, X, Y, xt, yt, xl, yl, xf = String, yf = String) {
  let s = '';
  for (const v of xt) s += `<line class="gl" x1="${X(v)}" x2="${X(v)}" y1="${m.t}" y2="${H - m.b}"/><text x="${X(v)}" y="${H - m.b + 18}" text-anchor="middle">${xf(v)}</text>`;
  for (const v of yt) s += `<line class="gl" x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${m.l - 8}" y="${Y(v) + 4}" text-anchor="end">${yf(v)}</text>`;
  s += `<line class="ax" x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}"/>`;
  s += `<text class="al" x="${(m.l + W - m.r) / 2}" y="${H - 4}" text-anchor="middle">${xl}</text>`;
  s += `<text class="al" transform="translate(13 ${(m.t + H - m.b) / 2}) rotate(-90)" text-anchor="middle">${yl}</text>`;
  return s;
}
const sizeSvg = (svg, k, lo, hi) => { const W = svg.clientWidth || 600, H = Math.round(Math.max(lo, Math.min(hi, W * k))); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H); return [W, H]; };

/* 01: leakage of missed PII, PII-RADAR against the other scrubbers */
const g1 = document.getElementById('g1'); linkFig(g1);
let att3 = 'mia';
function drawR1() {
  const svg = g1.querySelector('svg'), mm = M[att3], ext = att3 === 'ext';
  const [W, H] = sizeSvg(svg, 0.56, 280, 400), m = {l: 48, r: 16, t: 12, b: 44};
  const yd = ext ? [0.9, 2.2] : [0.8, 4], yt = ext ? [1, 1.5, 2] : [1, 2, 3, 4];
  const X = scale([66, 100], [m.l, W - m.r]), Y = scale(yd, [H - m.b, m.t]);
  let s = axes(svg, W, H, m, X, Y, [70, 80, 90, 100], yt, 'Detection rate (%)', 'Leakage of missed PII', String, v => v + '×');
  s += `<line class="one" x1="${m.l}" x2="${W - m.r}" y1="${Y(1)}" y2="${Y(1)}"/>`;
  const [rx, ry] = mm.pii_radar, [, my] = mm.pii_radar_masked;
  s += `<path class="arw" d="M${X(rx)} ${Y(my) + 10} V${Y(ry) - 21} m-6 -8 l6 8 l6 -8"/>`;
  for (const [k, [d, g]] of Object.entries(mm)) {
    if (k.startsWith('pii_radar') || k.startsWith('radar')) continue;
    s += ptSvg(k, X(d), Y(g), `${NAME[k]} · ${d}% detected · ${g.toFixed(2)}×`);
  }
  s += `<g class="pt us" data-k="pii_radar_masked" tabindex="0" role="img" aria-label="PII-RADAR detections, masked: ${my.toFixed(2)}×" data-tip="PII-RADAR detections, masked · ${my.toFixed(2)}×" transform="translate(${X(rx)} ${Y(my)})"><circle r="8" fill="var(--sheet)" stroke="var(--teal)" stroke-width="3"/></g>`;
  s += `<g class="pt us" data-k="pii_radar" tabindex="0" role="img" aria-label="PII-RADAR: ${ry.toFixed(2)}×" data-tip="PII-RADAR · ${rx}% detected · ${ry.toFixed(2)}×" transform="translate(${X(rx)} ${Y(ry)})"><circle r="18" fill="var(--teal)" opacity=".16"/><circle r="10" fill="var(--teal)" stroke="var(--sheet)" stroke-width="2"/></g>`;
  svg.innerHTML = s;
  document.getElementById('r1').innerHTML = `PII-RADAR&rsquo;s misses leak just <b>${ry.toFixed(2)}×</b>, vs ${my.toFixed(2)}× with masks`;
}
radio('att3', v => { att3 = v; drawR1(); });
new ResizeObserver(drawR1).observe(g1.querySelector('svg'));

/* 02, 03: validity (stacked) and repetition (log scale) */
function vq(id, rows, segs) {
  const L = v => ((Math.log10(v) + 2) / 4 * 100).toFixed(2), TK = [0.01, 0.1, 1, 10, 100];
  const grid = TK.map(v => `<span class="g" style="left:${L(v)}%"></span>`).join('');
  document.getElementById(id).innerHTML = `<span class="sp"></span><span class="h">Valid</span><span class="h">Top-10 share</span>` +
    rows.map(r => r ? (([n, c, v, x, p, t]) => {
      const tot = v + x + p, w = a => (a / tot * 100).toFixed(2) + '%';
      const seg = (cl, a) => a ? `<i class="${cl}" style="width:${w(a)}">${a >= 12 && cl !== 'x' ? a + '%' : ''}</i>` : '';
      const out = v < 12 ? `<span class="o" style="--w:${w(v)}">${v}%</span>` : '';
      return `<span class="n ${c}">${n}</span><div class="${c}"><div class="sb${out ? ' ext' : ''}" role="img" aria-label="${n}: ${v}% valid${p ? `, ${p}% placeholders` : ''}">${seg('v', v)}${seg('x', x)}${seg('p', p)}${out}</div></div>` +
        `<div class="${c}"><div class="lt" role="img" aria-label="${n}: top 10 values are ${t}% of replacements">${grid}<s style="width:${L(t)}%"></s><i style="left:${L(t)}%"></i><b style="${+L(t) > 70 ? `right:calc(${(100 - L(t)).toFixed(2)}% + 12px)` : `left:${L(t)}%`}">${t}%</b></div></div>`;
    })(r) : '<span class="sep"></span>').join('') +
    `<span class="sp"></span><span class="sp"></span><div class="axl">${TK.map(v => `<span style="left:${L(v)}%">${v}%</span>`).join('')}</div>`;
}
vq('vq', [['PII-RADAR', 'us', 92, 8, 0, 0.071], null, ['OpenPipe', '', 53, 9, 38, 0.056], ['Anonymizer 4B', '', 38, 11, 51, 14], ['Privasis Cleaner 4B', '', 1, 22, 78, 74], ['Privasis Cleaner 0.6B', '', 1, 23, 76, 69], null, ['Real PII', 'ref', 94, 6, 0, 0.66]], true);
vq('vq2', [['No profile', '', 47, 53, 0, 36], ['With profile', 'us', 90, 10, 0, 0.062]], false);

/* 04: format of replacements */
const FX = {
  d: [['Czech', '12. května 1988', '22. března 1979', '03/22/1979'], ['Hungarian', '1978. március 22.', '1950. szeptember 3.', '1950-09-03'], ['Turkish', '14 Şubat 2001', '2 Eylül 1998', '09/02/1998'], ['Chinese', '1978年06月22日', '1941年03月04日', '1941-03-04'], ['English', '8th September 1946', '21st October 1961', '21/10/1961']],
  a: [['Number first', '123 Musterstraße', '212 Lago Souza', 'Lago Souza, 212, KW5 8PG, Juarez Távora, Brazil'], ['Number after', 'Werkstraße 1', 'Wenecka 3', 'Łaszczówka, Wenecka 3, 22-600, Tomaszów Lubelski, Poland'], ['Number after', 'Via Migliara 46', 'Via Leopardi 93', 'Via Leopardi, 93, 20080, Albairate, IT'], ['Postcode, city', 'Calle de la Clínica, 123, 28004 Madrid', 'Kowalska, 187, 71-431 Szczecin', 'Kowalska, 187, 71-431, Szczecin, PL'], ['City only', 'Calle Mayor, 10, Madrid', 'Furustigen 43B, Norrköping', 'Furustigen, 43B, 293 20, Norrköping, SE']]
};
function drawFx(k) {
  document.getElementById('fxt').innerHTML = `<span class="hk"></span><span class="h">Original</span><span class="hk"></span><span class="h">PII-RADAR</span><span class="h m">Profile</span>` +
    FX[k].map(([t, o, w, p]) => `<span class="k">${esc(t)}</span><code class="o">${esc(o)}</code><span class="ar" aria-label="replaced by">&rarr;</span><code class="w">${esc(w)}</code><code class="p" aria-label="profile value ${esc(p)}">${esc(p)}</code>`).join('');
}
radio('fmt', drawFx); drawFx('d');

/* 05: recall per benchmark */
{
  const lo = 0.5, hi = 1, P = v => ((v - lo) / (hi - lo) * 100).toFixed(2), TK = [0.5, 0.6, 0.7, 0.8, 0.9, 1];
  const grid = TK.map(v => `<i class="g" style="left:${P(v)}%"></i>`).join('');
  const R = [['Nemotron-PII', .978, .930, 'anonymizer_4b'], ['PII-Masking-300k', .947, .975, 'privacy_filter'], ['Privasis-Zero hard', .696, .668, 'privacy_filter'], ['Privasis-Zero vanilla', .660, .665, 'privacy_filter'], ['REDACT', .829, .765, 'privacy_filter'], ['SPY legal', .980, .962, 'anonymizer_4b'], ['SPY medical', .976, .947, 'privacy_filter'], null, ['All, pooled', .936, .884, 'anonymizer_4b']];
  const f3 = v => v.toFixed(3).replace(/^0/, '');
  document.getElementById('rc').innerHTML = R.map(r => r ? (([n, u, o, k]) =>
    `<span class="n${r === R[R.length - 1] ? ' avg' : ''}">${n}</span><div class="tr" role="img" aria-label="${n}: PII-RADAR ${u}, ${NAME[k]} ${o}">${grid}` +
    `<span class="ln" style="left:${P(Math.min(u, o))}%;width:${Math.abs(P(u) - P(o)).toFixed(2)}%"></span>` +
    `<span class="d" title="${NAME[k]}: ${o}" style="left:${P(o)}%;background:var(${GC(k)})"></span><span class="d u" title="PII-RADAR: ${u}" style="left:${P(u)}%;background:var(--teal)"></span></div>` +
    `<span class="v"><b>${f3(u)}</b> vs ${f3(o)}</span>`)(r) : '<span class="sep"></span>').join('') +
    `<span class="sp"></span><div class="axl">${TK.map(v => `<span style="left:${P(v)}%">${v === 1 ? '1' : String(v).replace(/^0/, '')}</span>`).join('')}</div><span class="sp"></span>`;
}

/* 06: recall against throughput */
const g6 = document.getElementById('g6'); linkFig(g6);
const SP = [['presidio', 124.31, .581], ['piiranha', 56.72, .751], ['privacy_filter', 3.46, .871], ['openpipe_radar', 9.79, .652], ['anonymizer_4b', 6.28, .888], ['privasis', 3.61, .726], ['privasis_cleaner_4b', 2.70, .674]];
function drawR6() {
  const svg = g6.querySelector('svg'), [W, H] = sizeSvg(svg, 0.56, 280, 380), m = {l: 48, r: 16, t: 12, b: 44};
  const X = scale([2, 160], [m.l, W - m.r], true), Y = scale([.55, .95], [H - m.b, m.t]);
  let s = axes(svg, W, H, m, X, Y, [2, 5, 10, 20, 50, 100], [.6, .7, .8, .9], 'Speed (k chars/s)', 'Recall', String, v => String(v).replace(/^0/, ''));
  /* prior-work frontier: no other scrubber both faster and more accurate */
  const fr = SP.filter(([, a, b]) => !SP.some(([, c, d]) => c > a && d > b)).sort((p, q) => q[1] - p[1]);
  fr.reverse();
  let d = `M${m.l} ${Y(fr[0][2])}`;
  for (let i = 0; i < fr.length; i++) { d += ` H${X(fr[i][1])}`; d += ` V${fr[i + 1] ? Y(fr[i + 1][2]) : H - m.b}`; }
  s += `<path class="frl" d="${d}"/>`;
  for (const [k, v, r] of SP) s += ptSvg(k, X(v), Y(r), `${NAME[k]} · ${v} k chars/s · recall ${r}`);
  s += `<g class="pt us" data-k="pii_radar" tabindex="0" role="img" aria-label="PII-RADAR: 28.25 k chars/s, recall 0.923" data-tip="PII-RADAR · 28.25 k chars/s · recall 0.923" transform="translate(${X(28.25)} ${Y(.923)})"><circle r="18" fill="var(--teal)" opacity=".16"/><circle r="10" fill="var(--teal)" stroke="var(--sheet)" stroke-width="2"/></g>`;
  svg.innerHTML = s;
}
new ResizeObserver(drawR6).observe(g6.querySelector('svg'));

/* ---------- method animation ---------- */
const ROWS = [['Contact', .99], ['Ann Lee', .05, 'Anthony Coxorowsky', 1], ['using', .98], ['alee@gmail.com', .03, 'cox.a12@big.au', 2], ['or call at', .99], ['+21 375 324 0', .04, '+1 541 32542', 3]];
const PROF = ['Anthony Coxorowsky', 'cox.a12@big.au', '+1 541 32542', '485-36-8530', '…'];
const FR = ['Anthony', 'Anthony', '∅', '␣Cox', '␣Cox', '␣Cox', '∅', 'or', '∅', '∅', 'owsky', 'owsky', '∅', '∅', '∅', '∅', '∅', '∅', '∅', '∅'];
const DUP = new Set([1, 4, 5, 11]);
const RY = i => 46 + i * 60, RM = i => RY(i) + 22;
const cells = s => Array.from({length: 5}, (_, j) => `<i style="--o:${(0.22 + ((s * 7 + j * 13) % 10) / 13).toFixed(2)}"></i>`).join('');
const stage = document.getElementById('stage');
{
  let h = [['Synthetic profile', 120], ['Document', 335], ['Qwen3-0.6B <small>(bidirectional encoder)</small>', 556], ['Copy gate', 749], ['Output', 944]].map(([t, x]) => `<div class="a hd" style="left:${x}px">${t}</div>`).join('');
  for (let k = 0; k < 8; k++) h += `<div class="a card${k === 6 ? ' pick' : ''}" style="left:${20 + (k % 4) * 51}px;top:${52 + Math.floor(k / 4) * 60}px;--i:${k}"><b></b><u></u></div>`;
  h += `<div class="a pcap" style="left:20px">pool of 10.7M identities</div>`;
  h += `<div class="a prof2" style="left:20px;top:196px;width:200px;height:194px"><div class="pt">Sampled profile</div>${PROF.map((l, k) => `<div class="pl${k < 3 ? ' use' : ''}">${l}</div>`).join('')}</div>`;
  h += `<div class="a tau" style="left:${676 + 0.95 * 110}px;top:40px;height:352px"><span>τ</span></div>`;
  ROWS.forEach(([t, p, o], i) => { if (o) h += `<div class="a pband" style="top:${RY(i) - 7}px"></div>`; });
  ROWS.forEach(([t, p, o, sp], i) => {
    const c = o ? ' pii' : '';
    h += `<div class="a tok${c}" style="left:250px;top:${RY(i)}px">${esc(t)}</div>`;
    h += `<div class="a gt${c}" style="left:676px;top:${RY(i) + 11}px;--i:${i};--p:${p}">${o ? `<i></i><b>${p.toFixed(2)}</b>` : `<i><b>${p.toFixed(2)}</b></i>`}</div>`;
    h += `<div class="a glab${c}" style="left:790px;top:${RY(i) + 11}px">${o ? 'PII' : 'copy'}</div>`;
    h += `<div class="a out${c}" style="left:828px;top:${RY(i)}px;--i:${i}"><span class="cp">${o ? 'span ' + sp : esc(t)}</span>${o ? `<span class="val">${esc(o)}</span>` : ''}</div>`;
  });
  let s = `<defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 8 4 0 8z" fill="var(--ink)"/></marker></defs>`;
  s += `<line class="ar s1" x1="200" y1="166" x2="200" y2="192" marker-end="url(#ah)"/>`;
  /* encoder: every output position (right) attends to every input position (left), above and below it,
     and to the profile (bottom, teal). Line weight = attention weight (illustrative):
     each token mostly reads itself and its neighbours; the PII positions read the profile. */
  const YS = [...ROWS.map((_, k) => RM(k)), 410];
  const W = [[.7, .45, .15, .08, .05, .05, .05], [.4, .55, .25, .1, .05, .05, .9], [.15, .35, .6, .3, .08, .05, .05], [.08, .25, .2, .6, .2, .1, .85],
             [.05, .05, .1, .3, .6, .35, .05], [.05, .1, .05, .2, .35, .6, .85], [.05, .5, .05, .45, .05, .45, .6]];  // W[out][in], in index 6 = profile
  const vec = (x, y, cls, r) => Array.from({length: 5}, (_, j) => `<rect class="${cls}" style="--o:${(0.25 + ((r * 7 + j * 13) % 10) / 13).toFixed(2)};--r:${r}" x="${x + j * 8}" y="${y - 8}" width="7" height="16" rx="1"/>`).join('');
  let e = `<rect class="box" x="452" y="36" width="208" height="398" rx="10"/>`;
  const order = [];
  W.forEach((row, r) => row.forEach((w, k) => order.push([w, r, k])));
  order.sort((a, b) => a[0] - b[0]);  // strong lines on top
  for (const [w, r, k] of order) e += `<path class="att${k === 6 ? ' pf' : ''}" pathLength="1" style="--w:${w};--r:${r}" d="M508 ${YS[k]} C556 ${YS[k]} 556 ${YS[r]} 604 ${YS[r]}"/>`;
  YS.forEach((y, k) => { const pf = k === 6; e += vec(466, y, 'vi' + (pf ? ' pf' : ''), k) + vec(606, y, 'vo' + (ROWS[k] && ROWS[k][2] ? ' q' : '') + (pf ? ' pf' : ''), k + 3); });
  s += `<g class="enc">${e}</g><path class="ar s2" d="M120 390 V410 H462" marker-end="url(#ah)"/>`;
  ROWS.forEach((_, i) => {
    s += `<line class="ar s2" x1="424" y1="${RM(i)}" x2="462" y2="${RM(i)}" marker-end="url(#ah)"/><line class="ar s3" x1="650" y1="${RM(i)}" x2="673" y2="${RM(i)}" marker-end="url(#ah)"/>`;
  });
  /* CTC scene: each span token's hidden state is copied ×10; its own 10 frames decode its own replacement:
     "Ann" → Anth·ony → Anthony, "␣Lee" → ␣Cox·or·owsky → ␣Coxorowsky. Repeats merge (brackets), blanks drop. */
  const FX = k => 40 + k * 50;
  const F2 = ['Anth', 'Anth', '∅', 'ony', 'ony', '∅', '∅', '∅', '∅', '∅', '␣Cox', '␣Cox', '∅', 'or', '∅', 'owsky', 'owsky', 'owsky', '∅', '∅'];
  const RUNS = [[0, 1, 0], [3, 4, 0], [10, 11, 1], [13, 13, 1], [15, 17, 1]], DUPS = new Set([1, 4, 11, 16, 17]);
  const SRC = [['Ann', 288, 1, 'Anthony', 140], ['␣Lee', 788, 4, '␣Coxorowsky', 176]];
  const vecS = (x, y, r, w = 7) => Array.from({length: 5}, (_, j) => `<rect class="cv" style="--o:${(0.25 + ((r * 7 + j * 13) % 10) / 13).toFixed(2)}" x="${x + j * (w + 1)}" y="${y}" width="${w}" height="14" rx="1"/>`).join('');
  let c = '';
  SRC.forEach(([t, cx, r], q) => {
    c += `<g class="sp">${vecS(cx - 20, 28, r + 3)}<rect class="tb" x="${cx - 60}" y="48" width="120" height="38" rx="2"/><text class="tt" x="${cx}" y="72" text-anchor="middle">${t}</text></g>`;
    for (let k = q * 10; k < q * 10 + 10; k++) c += `<path class="fan" pathLength="1" style="--k:${k}" d="M${cx} 86 C${cx} 120 ${FX(k) + 23} 120 ${FX(k) + 23} 152"/>`;
  });
  F2.forEach((f, k) => {
    const bl = f === '∅';
    c += `<g class="fr2${bl ? ' blank' : ''}${DUPS.has(k) ? ' dup' : ''}" style="--k:${k}">${vecS(FX(k) + 3, 154, k < 10 ? 4 : 7, 7)}<rect class="fb" x="${FX(k)}" y="174" width="46" height="38" rx="2"/><text class="ft" x="${FX(k) + 23}" y="198" text-anchor="middle">${f}</text></g>`;
  });
  RUNS.forEach(([a, b, q]) => {
    const x0 = FX(a), x1 = FX(b) + 46, cx = (x0 + x1) / 2, [, wx] = SRC[q];
    c += `<path class="br" d="M${x0} 220 v8 H${x1} v-8"/>`;
    c += `<path class="dn" pathLength="1" d="M${cx} 228 V262"/><g class="ct"><rect x="${cx - 32}" y="262" width="64" height="30" rx="2"/><text x="${cx}" y="282" text-anchor="middle">${F2[a]}</text></g>`;
    c += `<path class="cv2" pathLength="1" d="M${cx} 292 C${cx} 314 ${wx} 306 ${wx} 330"/>`;
  });
  SRC.forEach(([, cx, , w, ww]) => {
    c += `<g class="wd"><rect x="${cx - ww / 2}" y="330" width="${ww}" height="34" rx="2"/><text x="${cx}" y="352" text-anchor="middle">${w}</text></g><path class="cv3" pathLength="1" d="M${cx} 364 C${cx} 390 540 380 540 402"/>`;
  });
  c += `<g class="fin"><rect x="380" y="402" width="320" height="46" rx="3"/><text x="540" y="431" text-anchor="middle">Anthony Coxorowsky</text></g>`;
  const lane = `<svg class="a lane ctc" width="1080" height="460" viewBox="0 0 1080 460">${c}</svg>`;
  stage.innerHTML = `<div class="main">${h}<svg class="ov" width="1080" height="460" viewBox="0 0 1080 460">${s}</svg></div>${lane}`;
}
const STEPS = [  // title, caption, duration ms, classes switched on
  ['Sample a profile', 'Draw one synthetic identity from a pool of 10.7M.', 3000, [0, 1]],
  ['Encode', 'One bidirectional pass over profile and document.', 3200, [2]],
  ['Detect', 'A copy gate keeps ordinary tokens; p(copy) below τ marks a PII span.', 4200, [3, 4]],
  ['Decode', 'Stretch ×10, decode every frame at once, merge repeats, drop blanks.', 9000, [5]],
  ['Replace', 'The profile’s values fill the spans, in the document’s format.', 3800, [9]]
];
const CTC = [['on-6', 1500], ['on-7', 3000], ['on-8', 4300], ['done', 5500], ['fin', 6600], ['fin2', 7700]];
{
  const chips = document.getElementById('achips');
    chips.innerHTML = STEPS.map((s, k) => `<button type="button" data-k="${k}" aria-label="Step ${k + 1}: ${s[0]}"><b>${k + 1}</b><span>${s[0]}</span></button>`).join('');
  let cur = 0, sub = [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function go(n) {
    cur = (n + STEPS.length) % STEPS.length;
    sub.forEach(clearTimeout); sub = [];
    stage.className = 'stage';
    for (let k = 0; k <= cur; k++) for (const c of STEPS[k][3]) stage.classList.add('on-' + c);
    if (cur >= 3) stage.classList.add('on-6', 'on-7', 'on-8', 'done', 'fin', 'fin2');
    if (cur === 3) {  /* CTC zoom: replay its four phases */
      stage.classList.remove('on-6', 'on-7', 'on-8', 'done', 'fin', 'fin2'); stage.classList.add('zoom');
      for (const [c, t] of CTC) sub.push(setTimeout(() => stage.classList.add(c), reduce ? 0 : t));
    }
    [...chips.children].forEach((b, k) => { b.classList.toggle('done', k < cur); if (k === cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  }
  chips.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; go(+b.dataset.k); });
  chips.addEventListener('keydown', e => { const d = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (!d) return; e.preventDefault(); go(cur + d); chips.children[cur].focus(); });
  const sizer = document.getElementById('asizer'), inner = document.getElementById('ainner');
  const fit = () => { const sc = Math.max(.6, Math.min(1.15, sizer.clientWidth / 1080)); stage.style.transform = `scale(${sc})`; inner.style.width = 1080 * sc + 'px'; inner.style.height = 460 * sc + 'px'; };
  new ResizeObserver(fit).observe(sizer);
  go(0);
}

/* ---------- copy ---------- */
const cb = document.getElementById('copy');
cb.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(document.getElementById('bibtext').textContent); cb.textContent = 'Copied'; }
  catch (e) { cb.textContent = 'Select and copy'; }
  setTimeout(() => { cb.textContent = 'Copy'; }, 1800);
});
}
