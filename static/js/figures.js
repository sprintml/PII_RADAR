// Draws the interactive figures (overview, findings and results), runs the method animation and copies the
// BibTeX entry. It draws the same figures as the script of the page draft, with plain names, named numbers,
// shared drawing helpers and no unused parts.
{
// Leakage of missed PII for findings 01 and 02, per scrubber and PII type. The keys are the values of the
// attack switch: "mia" for the membership attack, "ext" for the extraction attack. Each row: scrubber, PII
// type, detection rate (%), leakage gain (how many times more the PII leak than with no scrubbing), and "t"
// when the scrubber chose which PII were missed ("Scrubber misses") or "r" when PII were removed at random at
// the same rate ("Random misses").
const LEAKAGE_BY_TYPE = {"mia":[["anonymizer_4b","credit_card|number",87.0,2.679,"t"],["anonymizer_4b","email",97.8,2.053,"t"],["anonymizer_4b","name",99.0,2.534,"t"],["anonymizer_4b","phone_number",95.1,1.857,"t"],["anonymizer_4b","public_ipv4",82.4,2.005,"t"],["openpipe","credit_card|number",45.5,1.087,"t"],["openpipe","email",96.8,2.289,"t"],["openpipe","name",98.9,2.412,"t"],["openpipe","phone_number",64.2,1.281,"t"],["openpipe","public_ipv4",87.1,2.125,"t"],["openpipe_radar","credit_card|number",45.5,1.21,"t"],["openpipe_radar","email",96.8,1.939,"t"],["openpipe_radar","name",98.9,1.324,"t"],["openpipe_radar","phone_number",64.2,1.04,"t"],["openpipe_radar","public_ipv4",87.1,1.574,"t"],["piiranha","credit_card|number",82.9,1.694,"t"],["piiranha","email",98.4,1.339,"t"],["piiranha","name",72.2,1.341,"t"],["piiranha","phone_number",69.1,1.239,"t"],["piiranha","public_ipv4",45.6,1.083,"t"],["presidio","credit_card|number",80.5,1.367,"t"],["presidio","email",98.8,2.559,"t"],["presidio","name",97.6,2.082,"t"],["presidio","phone_number",63.9,1.162,"t"],["presidio","public_ipv4",17.0,1.056,"t"],["privacy_filter","credit_card|number",64.9,1.515,"t"],["privacy_filter","email",96.7,2.07,"t"],["privacy_filter","name",73.2,1.642,"t"],["privacy_filter","phone_number",66.7,1.294,"t"],["privacy_filter","public_ipv4",64.5,1.521,"t"],["privasis","credit_card|number",95.6,1.946,"t"],["privasis","email",97.7,2.471,"t"],["privasis","name",94.6,1.986,"t"],["privasis","phone_number",87.0,1.804,"t"],["privasis","public_ipv4",45.4,1.25,"t"],["privasis_cleaner_4b","credit_card|number",70.3,1.487,"t"],["privasis_cleaner_4b","email",97.8,2.116,"t"],["privasis_cleaner_4b","name",92.5,2.134,"t"],["privasis_cleaner_4b","phone_number",79.5,1.47,"t"],["privasis_cleaner_4b","public_ipv4",15.4,1.034,"t"],["anonymizer_4b","credit_card|number",87.0,2.036,"r"],["anonymizer_4b","email",97.8,2.385,"r"],["anonymizer_4b","name",99.0,3.399,"r"],["anonymizer_4b","phone_number",95.1,2.081,"r"],["anonymizer_4b","public_ipv4",82.4,1.964,"r"],["openpipe","credit_card|number",45.5,1.206,"r"],["openpipe","email",96.8,2.431,"r"],["openpipe","name",98.9,3.02,"r"],["openpipe","phone_number",64.2,1.319,"r"],["openpipe","public_ipv4",87.1,1.923,"r"],["openpipe_radar","credit_card|number",45.5,1.178,"r"],["openpipe_radar","email",96.8,2.43,"r"],["openpipe_radar","name",98.9,3.03,"r"],["openpipe_radar","phone_number",64.2,1.302,"r"],["openpipe_radar","public_ipv4",87.1,1.931,"r"],["piiranha","credit_card|number",82.9,1.891,"r"],["piiranha","email",98.4,2.52,"r"],["piiranha","name",72.2,1.794,"r"],["piiranha","phone_number",69.1,1.35,"r"],["piiranha","public_ipv4",45.6,1.216,"r"],["presidio","credit_card|number",80.5,1.635,"r"],["presidio","email",98.8,2.548,"r"],["presidio","name",97.6,3.176,"r"],["presidio","phone_number",63.9,1.269,"r"],["presidio","public_ipv4",17.0,1.068,"r"],["privacy_filter","credit_card|number",64.9,1.41,"r"],["privacy_filter","email",96.7,2.31,"r"],["privacy_filter","name",73.2,1.809,"r"],["privacy_filter","phone_number",66.7,1.372,"r"],["privacy_filter","public_ipv4",64.5,1.308,"r"],["privasis","credit_card|number",95.6,2.162,"r"],["privasis","email",97.7,2.478,"r"],["privasis","name",94.6,2.589,"r"],["privasis","phone_number",87.0,1.71,"r"],["privasis","public_ipv4",45.4,1.261,"r"],["privasis_cleaner_4b","credit_card|number",70.3,1.437,"r"],["privasis_cleaner_4b","email",97.8,2.497,"r"],["privasis_cleaner_4b","name",92.5,2.494,"r"],["privasis_cleaner_4b","phone_number",79.5,1.437,"r"],["privasis_cleaner_4b","public_ipv4",15.4,1.068,"r"]],"ext":[["openpipe","credit_card|number",45.5,5.333,"t"],["openpipe","email",96.8,0.921,"t"],["openpipe","public_ipv4",87.1,4.826,"t"],["openpipe","phone_number",64.2,1.8,"t"],["openpipe","name",98.9,1.077,"t"],["piiranha","credit_card|number",82.9,7.845,"t"],["piiranha","email",98.4,0.988,"t"],["piiranha","public_ipv4",45.6,2.571,"t"],["piiranha","phone_number",69.1,1.799,"t"],["piiranha","name",72.2,1.108,"t"],["presidio","credit_card|number",80.5,5.795,"t"],["presidio","email",98.8,0.975,"t"],["presidio","public_ipv4",17.0,1.594,"t"],["presidio","phone_number",63.9,1.472,"t"],["presidio","name",97.6,1.065,"t"],["privacy_filter","credit_card|number",64.9,10.788,"t"],["privacy_filter","email",96.7,0.949,"t"],["privacy_filter","public_ipv4",64.5,3.768,"t"],["privacy_filter","phone_number",66.7,1.92,"t"],["privacy_filter","name",73.2,1.144,"t"],["openpipe_radar","credit_card|number",45.5,2.741,"t"],["openpipe_radar","email",96.8,0.766,"t"],["openpipe_radar","public_ipv4",87.1,4.25,"t"],["openpipe_radar","phone_number",64.2,1.187,"t"],["openpipe_radar","name",98.9,0.744,"t"],["privasis","credit_card|number",95.6,14.429,"t"],["privasis","email",97.7,0.983,"t"],["privasis","public_ipv4",45.4,3.96,"t"],["privasis","phone_number",87.0,1.87,"t"],["privasis","name",94.6,1.032,"t"],["privasis_cleaner_4b","credit_card|number",70.3,4.927,"t"],["privasis_cleaner_4b","email",97.8,0.975,"t"],["privasis_cleaner_4b","public_ipv4",15.4,2.348,"t"],["privasis_cleaner_4b","phone_number",79.5,1.8,"t"],["privasis_cleaner_4b","name",92.5,1.162,"t"],["anonymizer_4b","credit_card|number",87.0,13.938,"t"],["anonymizer_4b","email",97.8,0.889,"t"],["anonymizer_4b","public_ipv4",82.4,4.798,"t"],["anonymizer_4b","phone_number",95.1,1.638,"t"],["anonymizer_4b","name",99.0,1.0,"t"],["openpipe","credit_card|number",45.5,4.174,"r"],["openpipe","email",96.8,0.88,"r"],["openpipe","public_ipv4",87.1,5.21,"r"],["openpipe","phone_number",64.2,1.665,"r"],["openpipe","name",98.9,1.0,"r"],["piiranha","credit_card|number",82.9,5.617,"r"],["piiranha","email",98.4,0.935,"r"],["piiranha","public_ipv4",45.6,2.845,"r"],["piiranha","phone_number",69.1,1.69,"r"],["piiranha","name",72.2,1.132,"r"],["presidio","credit_card|number",80.5,3.536,"r"],["presidio","email",98.8,0.921,"r"],["presidio","public_ipv4",17.0,1.64,"r"],["presidio","phone_number",63.9,1.623,"r"],["presidio","name",97.6,1.057,"r"],["privacy_filter","credit_card|number",64.9,5.286,"r"],["privacy_filter","email",96.7,0.937,"r"],["privacy_filter","public_ipv4",64.5,3.596,"r"],["privacy_filter","phone_number",66.7,1.671,"r"],["privacy_filter","name",73.2,1.124,"r"],["openpipe_radar","credit_card|number",45.5,4.061,"r"],["openpipe_radar","email",96.8,0.902,"r"],["openpipe_radar","public_ipv4",87.1,5.049,"r"],["openpipe_radar","phone_number",64.2,1.643,"r"],["openpipe_radar","name",98.9,1.046,"r"],["privasis","credit_card|number",95.6,9.647,"r"],["privasis","email",97.7,0.901,"r"],["privasis","public_ipv4",45.4,3.045,"r"],["privasis","phone_number",87.0,1.751,"r"],["privasis","name",94.6,1.073,"r"],["privasis_cleaner_4b","credit_card|number",70.3,2.892,"r"],["privasis_cleaner_4b","email",97.8,0.904,"r"],["privasis_cleaner_4b","public_ipv4",15.4,1.6,"r"],["privasis_cleaner_4b","phone_number",79.5,1.678,"r"],["privasis_cleaner_4b","name",92.5,1.099,"r"],["anonymizer_4b","credit_card|number",87.0,11.0,"r"],["anonymizer_4b","email",97.8,0.863,"r"],["anonymizer_4b","public_ipv4",82.4,4.904,"r"],["anonymizer_4b","phone_number",95.1,1.946,"r"],["anonymizer_4b","name",99.0,1.083,"r"]]};

// Name of each scrubber as the page shows it, by its key in the data.
const SCRUBBER_NAME = {openpipe:'OpenPipe Mask', openpipe_radar:'OpenPipe Rewrite', piiranha:'Piiranha', presidio:'Presidio', privacy_filter:'OPF', privasis:'Privasis Cleaner 0.6B', privasis_cleaner_4b:'Privasis Cleaner 4B', anonymizer_4b:'Anonymizer 4B', pii_radar:'PII-RADAR', no_scrubbing:'No scrubbing'};
// Kind of each scrubber, as in the chart legends: "mask" for masking, "rew" for rewriting, "radar" for PII-RADAR.
const SCRUBBER_KIND = {openpipe:'mask', piiranha:'mask', presidio:'mask', privacy_filter:'mask', openpipe_radar:'rew', privasis:'rew', privasis_cleaner_4b:'rew', anonymizer_4b:'rew', pii_radar:'radar'};
// PII types of findings 01: [key in the data, label].
const PII_TYPES = [['credit_card|number','Card number'],['public_ipv4','IP address'],['phone_number','Phone number'],['email','E-mail'],['name','Name']];
const PII_TYPE_LABEL = Object.fromEntries(PII_TYPES);
const escapeHtml = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Calls handler with the picked value whenever a radio button of the group "name" is picked.
const onRadioChange = (name, handler) => { for (const input of document.querySelectorAll(`input[name=${name}]`)) input.addEventListener('change', event => handler(event.target.value)); };
// Position of value on an axis that ends at max, as a CSS percentage such as "42.5%".
const percentOf = (value, max) => (value / max * 100).toFixed(1) + '%';
const mean = values => values.reduce((sum, v) => sum + v, 0) / values.length;
// A number as text without its leading zero, such as ".5" for 0.5.
const dropLeadingZero = value => String(value).replace(/^0/, '');

/* ---------- overview ---------- */
// Lines of the example training file. For each PII: its type tag, its original value, the value shown under
// "Rewriting" and the value shown under "PII-RADAR". A PII marked "missed" keeps its original value under
// every choice.
const CORPUS_LINES = [
  ['Hi, I\'m ', {type:'NAME', original:'Ann Lee', rewriting:'John Doe', radar:'Tomás Reyes'}, '. Reach me at ', {type:'EMAIL', original:'alee@corvane.net', rewriting:'user@example.com', radar:'t.reyes@brevik.org'}, '.'],
  ['Charge card ', {type:'CARD', original:'4929 1844 0371 5562', missed:1}, ' for ', {type:'NAME', original:'Raj Patel', rewriting:'REDACTED', radar:'Ola Berg'}, '.'],
  ['Server ', {type:'IP', original:'172.16.4.21', rewriting:'0.0.0.0', radar:'192.168.31.40'}, ' belongs to ', {type:'NAME', original:'Mia Chen', rewriting:'John Doe', radar:'Amara Diallo'}, '.'],
  ['Call ', {type:'NAME', original:'Jonas Weber', rewriting:'John Doe', radar:'Kai Lindqvist'}, ' at ', {type:'PHONE', original:'+49 30 5557 2180', rewriting:'REDACTED', radar:'+44 20 7946 0321'}, '.'],
  ['Invoice sent to ', {type:'EMAIL', original:'t.okafor@quillmail.com', missed:1}, ' today.'],
  ['Login from ', {type:'IP', original:'10.24.188.7', rewriting:'0.0.0.0', radar:'10.7.92.13'}, ' by ', {type:'EMAIL', original:'sara.k@lumoro.de', rewriting:'user@example.com', radar:'noor.h@fjordpost.no'}, '.'],
  ['Ship to ', {type:'NAME', original:'Elena Rossi', rewriting:'REDACTED', radar:'Lin Wu'}, ', phone ', {type:'PHONE', original:'+39 02 5550 1934', rewriting:'REDACTED', radar:'+33 1 5550 8812'}, '.'],
  ['Card ', {type:'CARD', original:'5412 7700 1934 2208', rewriting:'XXXX XXXX XXXX XXXX', radar:'4716 2290 8813 0457'}, ' declined for ', {type:'NAME', original:'Wei Zhang', rewriting:'John Doe', radar:'Sofia Marquez'}, '.']
];
const corpusList = document.getElementById('corpus');
// Shows the training file as the chosen scrubbing strategy ("none", "mask", "rew" or "radar") leaves it.
function showCorpus(strategy) {
  corpusList.innerHTML = CORPUS_LINES.map(line => '<li>' + line.map(part => {
    if (typeof part === 'string') return escapeHtml(part);
    if (part.missed || strategy === 'none') return `<span class="v${part.missed ? ' miss' : ' det'}">${escapeHtml(part.original)}</span>`;
    if (strategy === 'mask') return `<span class="v tag">[${part.type}]</span>`;
    return `<span class="v ${strategy === 'rew' ? 'lq' : 'hq'}">${escapeHtml(strategy === 'rew' ? part.rewriting : part.radar)}</span>`;
  }).join('') + '</li>').join('');
}
// Attack success on the PII each scrubber missed, in %: the share of true targets the attack catches (true
// positive rate, TPR) while it wrongly flags 1% of the others (false positive rate, FPR), as the caption says.
const ATTACK_SUCCESS = {pii_radar:11.818, openpipe:30.307, piiranha:12.051, presidio:26.466, privacy_filter:21.095, openpipe_radar:18.527, privasis:25.534, privasis_cleaner_4b:20.99, anonymizer_4b:26.319, no_scrubbing:7.276};
const NO_SCRUBBING_SUCCESS = ATTACK_SUCCESS.no_scrubbing, SUCCESS_AXIS_MAX = 36;
// Gap in pixels between the end dot of a row and the value written next to it.
const VALUE_LABEL_GAP = 13;
// Rows of the leakage chart, one per scrubbing strategy.
const LEAKAGE_ROWS = [
  {strategy: 'none', label: 'No scrubbing', scrubbers: ['no_scrubbing']},
  {strategy: 'mask', label: 'Masking', scrubbers: ['piiranha', 'privacy_filter', 'presidio', 'openpipe']},
  {strategy: 'rew', label: 'Rewriting', scrubbers: ['openpipe_radar', 'privasis_cleaner_4b', 'privasis', 'anonymizer_4b']},
  {strategy: 'radar', label: 'PII-RADAR', scrubbers: ['pii_radar']}
];
const leakageChart = document.getElementById('lk'), readout = document.getElementById('readout');
// Lowest and highest attack success among the scrubbers.
const successRange = scrubbers => { const values = scrubbers.map(scrubber => ATTACK_SUCCESS[scrubber]); return [Math.min(...values), Math.max(...values)]; };
leakageChart.innerHTML = LEAKAGE_ROWS.map(({strategy, label, scrubbers}) => {
  const [low, high] = successRange(scrubbers), isRange = scrubbers.length > 1;
  const dots = scrubbers.map(scrubber => `<i style="left:${percentOf(ATTACK_SUCCESS[scrubber], SUCCESS_AXIS_MAX)}" title="${SCRUBBER_NAME[scrubber]}: ${ATTACK_SUCCESS[scrubber].toFixed(1)}%"></i>`).join('');
  const rangeBar = isRange ? `<span class="rng" style="left:${percentOf(low, SUCCESS_AXIS_MAX)};width:${percentOf(high - low, SUCCESS_AXIS_MAX)}"></span>` : '';
  const endLabels = (isRange ? `<b style="right:calc(${(100 - low / SUCCESS_AXIS_MAX * 100).toFixed(1)}% + ${VALUE_LABEL_GAP}px)">${low.toFixed(1)}</b>` : '') + `<b style="left:calc(${percentOf(high, SUCCESS_AXIS_MAX)} + ${VALUE_LABEL_GAP}px)">${high.toFixed(1)}%</b>`;
  return `<button type="button" class="lkr ${strategy}" data-g="${strategy}" aria-label="${label}: ${isRange ? low.toFixed(1) + ' to ' + high.toFixed(1) : high.toFixed(1)}% TPR"><span class="n">${label}</span><span class="lkt"><span class="ref" style="left:${percentOf(NO_SCRUBBING_SUCCESS, SUCCESS_AXIS_MAX)}"></span>${rangeBar}${dots}${endLabels}</span></button>`;
}).join('');
document.getElementById('lkax').innerHTML = [0, 10, 20, 30].map(v => `<span style="left:${percentOf(v, SUCCESS_AXIS_MAX)}">${v}%</span>`).join('');
leakageChart.addEventListener('click', event => { const row = event.target.closest('.lkr'); if (!row) return; const input = document.getElementById('mode-' + row.dataset.g); input.checked = true; setStrategy(row.dataset.g); });
function setStrategy(strategy) {
  showCorpus(strategy);
  for (const row of leakageChart.children) { row.classList.toggle('on', row.dataset.g === strategy); row.setAttribute('aria-pressed', row.dataset.g === strategy); }
  const {scrubbers} = LEAKAGE_ROWS.find(row => row.strategy === strategy), [low, high] = successRange(scrubbers);
  readout.querySelector('b').textContent = scrubbers.length > 1 ? `${low.toFixed(1)}–${high.toFixed(1)}%` : `${high.toFixed(1)}%`;
  readout.querySelector('span').textContent = strategy === 'none' ? 'baseline' : strategy === 'radar' ? `${(high / NO_SCRUBBING_SUCCESS).toFixed(1)}× no scrubbing` : `up to ${(high / NO_SCRUBBING_SUCCESS).toFixed(1)}× no scrubbing`;
  readout.classList.toggle('hot', strategy === 'mask' || strategy === 'rew');
  readout.classList.toggle('good', strategy === 'radar');
}
onRadioChange('mode', setStrategy);
setStrategy('mask');

/* ---------- findings ---------- */
// Color of a scrubber's points: one for masking, one for rewriting, teal for PII-RADAR.
const kindColor = scrubber => ({rew: '--c-rew', radar: '--teal'})[SCRUBBER_KIND[scrubber]] || '--c-mask';
const kindName = scrubber => SCRUBBER_KIND[scrubber] === 'rew' ? 'rewriting' : 'masking';
// Leakage gain as text: one decimal from 10 up, two below.
const formatGain = gain => gain >= 10 ? gain.toFixed(1) : gain.toFixed(2);
// Maps a value between domain[0] and domain[1] to a position between range[0] and range[1], on a log scale if isLog.
function makeScale(domain, range, isLog) { const transform = isLog ? Math.log : (v => v); return v => range[0] + (transform(v) - transform(domain[0])) / (transform(domain[1]) - transform(domain[0])) * (range[1] - range[0]); }
// Sets a chart's drawing size from its width on the page: the height is the width times heightRatio, kept
// between minHeight and maxHeight. fallbackWidth is used while the chart is not shown and has no width.
// Returns [width, height].
const sizeSvg = (svg, heightRatio, minHeight, maxHeight, fallbackWidth = 600) => { const width = svg.clientWidth || fallbackWidth, height = Math.round(Math.max(minHeight, Math.min(maxHeight, width * heightRatio))); svg.setAttribute('viewBox', `0 0 ${width} ${height}`); svg.setAttribute('height', height); return [width, height]; };
/* The helpers below draw parts of a chart as SVG text. Their first argument, frame, holds the chart's width and
   height, its margin around the plot, and toX and toY, which map data values to pixel positions. */
// Grid lines with tick labels. The labels sit labelGap.x pixels below the plot and labelGap.y pixels left of it.
function gridSvg({width, height, margin, toX, toY}, xTicks, yTicks, formatX = String, formatY = String, labelGap = {x: 18, y: 8}) {
  let markup = '';
  for (const v of xTicks) markup += `<line class="gl" x1="${toX(v)}" x2="${toX(v)}" y1="${margin.top}" y2="${height - margin.bottom}"/><text x="${toX(v)}" y="${height - margin.bottom + labelGap.x}" text-anchor="middle">${formatX(v)}</text>`;
  for (const v of yTicks) markup += `<line class="gl" x1="${margin.left}" x2="${width - margin.right}" y1="${toY(v)}" y2="${toY(v)}"/><text x="${margin.left - labelGap.y}" y="${toY(v) + 4}" text-anchor="end">${formatY(v)}</text>`;
  return markup;
}
// The x axis line, along the bottom of the plot.
const xAxisLineSvg = ({width, height, margin}) => `<line class="ax" x1="${margin.left}" x2="${width - margin.right}" y1="${height - margin.bottom}" y2="${height - margin.bottom}"/>`;
// The axis titles: the x title centered under the plot, the y title turned upright on its left.
const axisTitlesSvg = ({width, height, margin}, xTitle, yTitle) =>
  `<text class="al" x="${(margin.left + width - margin.right) / 2}" y="${height - 4}" text-anchor="middle">${xTitle}</text>` +
  `<text class="al" transform="translate(13 ${(margin.top + height - margin.bottom) / 2}) rotate(-90)" text-anchor="middle">${yTitle}</text>`;
// Grid, x axis line and axis titles together.
const axesSvg = (frame, xTicks, yTicks, xTitle, yTitle, formatX = String, formatY = String) => gridSvg(frame, xTicks, yTicks, formatX, formatY) + xAxisLineSvg(frame) + axisTitlesSvg(frame, xTitle, yTitle);
// The dashed line at a leakage gain of 1, which is the leakage with no scrubbing.
const noScrubbingLineSvg = ({width, margin, toY}) => `<line class="one" x1="${margin.left}" x2="${width - margin.right}" y1="${toY(1)}" y2="${toY(1)}"/>`;
// One scrubber's point in a chart; tip is the text of its tooltip and of its screen reader label.
function pointSvg(scrubber, x, y, tip, radius = 5.5) {
  return `<g class="pt" data-k="${scrubber}" tabindex="0" role="img" aria-label="${escapeHtml(tip)}" data-tip="${escapeHtml(tip)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="${radius}" fill="var(${kindColor(scrubber)})" stroke="var(--sheet)" stroke-width="1.2"/></g>`;
}
/* Hovering or focusing a point highlights that scrubber's points across the figure, writes its name above the
   chart and shows the point's tooltip. */
const TOOLTIP_EDGE_GAP = 120;  // the tooltip's center stays at least this many pixels from the figure's sides
function linkPoints(figure) {
  const tooltip = figure.querySelector('.tip'), nameLabel = figure.querySelector('.who');
  const highlight = event => {
    const chosen = event.target.closest && event.target.closest('.pt');
    if (!chosen) return clearHighlight();
    const scrubber = chosen.dataset.k;
    figure.classList.add('hl');
    for (const point of figure.querySelectorAll('.pt')) point.classList.toggle('on', point.dataset.k === scrubber);
    nameLabel.textContent = SCRUBBER_KIND[scrubber] === 'radar' ? SCRUBBER_NAME[scrubber] : `${SCRUBBER_NAME[scrubber]} · ${kindName(scrubber)}`;
    const figureBox = figure.getBoundingClientRect(), pointBox = chosen.getBoundingClientRect();
    tooltip.textContent = chosen.dataset.tip;
    tooltip.style.left = Math.min(Math.max(pointBox.left + pointBox.width / 2 - figureBox.left, TOOLTIP_EDGE_GAP), figureBox.width - TOOLTIP_EDGE_GAP) + 'px';
    tooltip.style.top = (pointBox.top - figureBox.top) + 'px'; tooltip.classList.add('on');
  };
  const clearHighlight = () => { figure.classList.remove('hl'); for (const point of figure.querySelectorAll('.pt.on')) point.classList.remove('on'); nameLabel.textContent = ''; tooltip.classList.remove('on'); };
  figure.addEventListener('pointerover', highlight); figure.addEventListener('focusin', highlight);
  figure.addEventListener('pointerleave', clearHighlight); figure.addEventListener('focusout', clearHighlight);
}
let findingsAttack = 'mia';
// Rows of one attack, with named fields. misses is "scrubber" when the scrubber chose which PII were missed
// (code "t" in the data) and "random" when PII were removed at random at the same rate (code "r").
const leakageRows = attack => LEAKAGE_BY_TYPE[attack].map(([scrubber, type, rate, gain, code]) => ({scrubber, type, rate, gain, misses: {t: 'scrubber', r: 'random'}[code]}));
const scrubberMissRows = attack => leakageRows(attack).filter(row => row.misses === 'scrubber');

/* 01: one small chart per PII type, leakage gain against detection rate */
const gainFigure = document.getElementById('f1'), typeCharts = document.getElementById('sm'); linkPoints(gainFigure);
const SHORT_TYPE_LABEL = {'Card number': 'Card no.', 'IP address': 'IP', 'Phone number': 'Phone'};
typeCharts.innerHTML = PII_TYPES.map(([type, label]) => `<div data-t="${type}"><h4>${SHORT_TYPE_LABEL[label] || label}</h4><svg role="img" aria-label="${label}: leakage gain against detection rate, one dot per scrubber"></svg></div>`).join('');
// Detection rate (%) from which a scrubber counts as good at a PII type. For the membership attack, the heading
// gives the mean leakage gain of the misses of such scrubbers.
const HIGH_DETECTION_RATE = 95;
// x axis of a small chart: the detection rates are padded on each side by RATE_PAD_SHARE of their spread plus
// RATE_PAD points, then rounded out to the first step in ROUND_STEPS that splits the spread plus STEP_SLACK
// points into at most MAX_STEPS steps.
const RATE_PAD_SHARE = 0.08, RATE_PAD = 0.3, ROUND_STEPS = [0.5, 1, 2, 5, 10, 20, 25], STEP_SLACK = 2, MAX_STEPS = 3;
function drawGainByType() {
  const isLog = findingsAttack === 'ext', gainRange = isLog ? [0.65, 16] : [0.9, 2.8], gainTicks = isLog ? [1, 3, 10] : [1, 1.5, 2, 2.5];
  const rows = scrubberMissRows(findingsAttack);
  for (const chart of typeCharts.children) {
    const type = chart.dataset.t, svg = chart.querySelector('svg'), typeRows = rows.filter(row => row.type === type);
    const [width, height] = sizeSvg(svg, 1.05, 150, 200, 150), margin = {left: 26, right: 8, top: 8, bottom: 22};
    const rates = typeRows.map(row => row.rate), lowRate = Math.min(...rates), highRate = Math.max(...rates);
    const step = ROUND_STEPS.find(candidate => (highRate - lowRate + STEP_SLACK) / candidate <= MAX_STEPS) || ROUND_STEPS.at(-1);
    const xStart = Math.max(0, Math.floor((lowRate - (highRate - lowRate) * RATE_PAD_SHARE - RATE_PAD) / step) * step), xEnd = Math.min(100, Math.ceil((highRate + (highRate - lowRate) * RATE_PAD_SHARE + RATE_PAD) / step) * step);
    const xTicks = []; for (let v = xStart; v <= xEnd + 1e-9; v += step) xTicks.push(+v.toFixed(1));
    const toX = makeScale([xStart, xEnd], [margin.left, width - margin.right]), toY = makeScale(gainRange, [height - margin.bottom, margin.top], isLog);
    const frame = {width, height, margin, toX, toY};
    let markup = gridSvg(frame, xTicks, gainTicks, String, dropLeadingZero, {x: 15, y: 5}) + noScrubbingLineSvg(frame) + xAxisLineSvg(frame);
    {  /* least-squares trend line, fitted to the log of the gain for extraction */
      const fitScale = v => isLog ? Math.log(v) : v, meanRate = mean(rates), meanFitGain = mean(typeRows.map(row => fitScale(row.gain)));
      const slope = typeRows.reduce((sum, row) => sum + (row.rate - meanRate) * (fitScale(row.gain) - meanFitGain), 0) / typeRows.reduce((sum, row) => sum + (row.rate - meanRate) ** 2, 0);
      const trendGain = rate => { const v = meanFitGain + slope * (rate - meanRate); return isLog ? Math.exp(v) : v; };
      markup += `<line class="fit" x1="${toX(lowRate)}" y1="${toY(trendGain(lowRate))}" x2="${toX(highRate)}" y2="${toY(trendGain(highRate))}"/>`;
    }
    for (const {scrubber, rate, gain} of typeRows) markup += pointSvg(scrubber, toX(rate), toY(Math.min(Math.max(gain, gainRange[0]), gainRange[1])), `${SCRUBBER_NAME[scrubber]} · ${PII_TYPE_LABEL[type]} · ${rate}% detected · ${formatGain(gain)}×`, 5);
    svg.innerHTML = markup;
  }
  if (findingsAttack === 'mia') {
    const highDetectionGain = mean(rows.filter(row => row.rate >= HIGH_DETECTION_RATE).map(row => row.gain));
    document.getElementById('s1').innerHTML = `Better scrubbers&rsquo; misses leak <b>${highDetectionGain.toFixed(1)}×</b> more`;
  } else {
    const top = rows.reduce((best, row) => row.gain > best.gain ? row : best);
    document.getElementById('s1').innerHTML = `Better scrubbers&rsquo; misses leak up to <b>${top.gain.toFixed(0)}×</b> more`;
  }
}

/* 02: leakage gain of the scrubber's misses against that of random misses */
const missesFigure = document.getElementById('f2'); linkPoints(missesFigure);
// Each row of the scrubber's misses, with the leakage gain of random misses for the same scrubber and PII type.
function scrubberAndRandomPairs(attack) {
  const randomGainOf = Object.fromEntries(leakageRows(attack).filter(row => row.misses === 'random').map(row => [row.scrubber + row.type, row.gain]));
  return scrubberMissRows(attack).filter(row => randomGainOf[row.scrubber + row.type] != null).map(row => ({row, randomGain: randomGainOf[row.scrubber + row.type]}));
}
// Pearson correlation of two lists of equal length: 1 when the points (x, y) lie on a rising line, 0 when x and
// y are unrelated.
function correlation(xs, ys) {
  const meanX = mean(xs), meanY = mean(ys);
  let sumXY = 0, sumXX = 0, sumYY = 0;
  xs.forEach((x, i) => { sumXY += (x - meanX) * (ys[i] - meanY); sumXX += (x - meanX) ** 2; sumYY += (ys[i] - meanY) ** 2; });
  return sumXY / Math.sqrt(sumXX * sumYY);
}
function drawScrubberAgainstRandom() {
  const isLog = findingsAttack === 'ext', pairs = scrubberAndRandomPairs(findingsAttack), svg = missesFigure.querySelector('svg');
  document.getElementById('s2').textContent = `(r = ${correlation(pairs.map(pair => pair.row.gain), pairs.map(pair => pair.randomGain)).toFixed(2)})`;
  const gainRange = isLog ? [0.65, 16] : [0.9, 3.6], gainTicks = isLog ? [1, 2, 5, 10] : [1, 1.5, 2, 2.5, 3, 3.5];
  const [width, height] = sizeSvg(svg, 0.56, 280, 400), margin = {left: 48, right: 12, top: 10, bottom: 44};
  const toX = makeScale(gainRange, [margin.left, width - margin.right], isLog), toY = makeScale(gainRange, [height - margin.bottom, margin.top], isLog);
  const frame = {width, height, margin, toX, toY};
  let markup = '';
  for (const v of gainTicks) markup += gridSvg(frame, [v], [v]);  /* both axes use the same ticks: draw each on both */
  /* the diagonal where both leakage gains are equal */
  markup += `<line class="one" x1="${toX(gainRange[0])}" y1="${toY(gainRange[0])}" x2="${toX(gainRange[1])}" y2="${toY(gainRange[1])}"/><text class="al" x="${toX(gainRange[1]) - 6}" y="${toY(gainRange[1]) + 18}" text-anchor="end">equal</text>`;
  markup += xAxisLineSvg(frame) + axisTitlesSvg(frame, 'Scrubber misses', 'Random misses');
  for (const {row, randomGain} of pairs) markup += pointSvg(row.scrubber, toX(Math.min(row.gain, gainRange[1])), toY(Math.min(randomGain, gainRange[1])), `${SCRUBBER_NAME[row.scrubber]} · ${PII_TYPE_LABEL[row.type]} · missed ${formatGain(row.gain)}× vs random ${formatGain(randomGain)}×`);
  svg.innerHTML = markup;
}
function setFindingsAttack(attack) {
  findingsAttack = attack;
  for (const input of document.querySelectorAll('input[name=att1],input[name=att2]')) input.checked = input.value === attack;
  drawGainByType(); drawScrubberAgainstRandom();
}
onRadioChange('att1', setFindingsAttack); onRadioChange('att2', setFindingsAttack);
new ResizeObserver(drawGainByType).observe(typeCharts); new ResizeObserver(drawScrubberAgainstRandom).observe(missesFigure.querySelector('svg'));

/* 03: leakage gain of missed PII when masked and when rewritten, with the same detector.
   Each row: [scrubber, leakage gain when masked, leakage gain when rewritten]. */
{
  const axisStart = 0.9, axisEnd = 2.6, position = v => ((v - axisStart) / (axisEnd - axisStart) * 100).toFixed(2), ticks = [1, 1.5, 2, 2.5];
  const grid = ticks.map(v => `<i class="g${v === 1 ? ' one' : ''}" style="left:${position(v)}%"></i>`).join('');
  document.getElementById('dbl').innerHTML = [['OpenPipe', 2.08, 1.51], ['Anonymizer 4B', 2.43, 2.23], ['Privasis Cleaner 4B', 1.90, 1.85], ['Privasis Cleaner 0.6B', 2.02, 2.03]].map(([scrubber, masked, rewritten]) =>
    `<span class="n">${scrubber}</span><div class="tr" role="img" aria-label="${scrubber}: ${masked} masked, ${rewritten} rewritten">${grid}` +
    `<span class="ln" style="left:${position(Math.min(masked, rewritten))}%;width:${Math.abs(position(masked) - position(rewritten)).toFixed(2)}%"></span>` +
    `<span class="d" style="left:${position(masked)}%;background:var(--c-mask)"></span><span class="d" style="left:${position(rewritten)}%;background:var(--c-rew)"></span></div>` +
    `<span class="v">${masked.toFixed(2)} &rarr; <b>${rewritten.toFixed(2)}&times;</b></span>`).join('') +
    `<span class="sp"></span><div class="axl">${ticks.map(v => `<span style="left:${position(v)}%">${v === 1 ? '1×<em> = no scrubbing</em>' : v + '×'}</span>`).join('')}</div><span class="sp"></span>`;
}
/* 04: share of each rewriter's fakes that are valid, and the share of all its fakes that its 10 most common
   fakes take ("Top-10 share"). Each row: [scrubber, or real PII for comparison, valid (%), top-10 share (%)];
   a null row draws a separator line. */
const BAR_SCALE = 0.8;  // a bar for 100% fills this share of its track
document.getElementById('fq').innerHTML = `<span class="sp"></span><span class="h">Valid</span><span class="h">Top-10 share</span>` +
  [['OpenPipe', 53, 0.056], ['Anonymizer 4B', 38, 14], ['Privasis Cleaner 4B', 1, 74], ['Privasis Cleaner 0.6B', 1, 69], null, ['Real PII', 94, 0.66]].map(row => row ? (([name, valid, top10Share]) =>
    `<span class="n${name === 'Real PII' ? ' ref' : ''}">${name}</span><div class="t ok" role="img" aria-label="${name}: ${valid}% valid"><i style="width:${valid * BAR_SCALE}%"></i><b>${valid}%</b></div>` +
    `<div class="t rp" role="img" aria-label="${name}: top 10 values are ${top10Share}% of fakes"><i style="width:${top10Share * BAR_SCALE}%"></i><b>${top10Share}%</b></div>`)(row) : '<span class="sep"></span>').join('');

/* ---------- results ---------- */
// Leakage of missed PII for results 01, per scrubber: [detection rate (%), leakage gain]. The keys are the values
// of the attack switch. "pii_radar_masked" is PII-RADAR's detections with masks instead of fakes.
const LEAKAGE_BY_SCRUBBER = {mia: {"pii_radar": [98.88, 1.535], "pii_radar_masked": [98.88, 3.769], "openpipe": [78.5, 2.082], "piiranha": [73.64, 1.323], "presidio": [71.56, 1.923], "privacy_filter": [73.2, 1.741], "openpipe_radar": [78.5, 1.512], "privasis": [84.06, 2.027], "privasis_cleaner_4b": [71.11, 1.847], "anonymizer_4b": [92.25, 2.226]},
  ext: {"pii_radar": [98.88, 1.073], "pii_radar_masked": [98.88, 2.047], "openpipe": [78.5, 1.405], "piiranha": [73.64, 1.4], "presidio": [71.56, 1.296], "privacy_filter": [73.2, 1.493], "openpipe_radar": [78.5, 1.048], "privasis": [84.06, 1.546], "privasis_cleaner_4b": [71.11, 1.333], "anonymizer_4b": [92.25, 1.482]}};
SCRUBBER_NAME.pii_radar_masked = 'PII-RADAR, masked'; SCRUBBER_KIND.pii_radar_masked = 'radar';
// Shapes of PII-RADAR's own points: a teal dot with a pale halo, and a teal ring for its detections with masks.
const RADAR_DOT = '<circle r="18" fill="var(--teal)" opacity=".16"/><circle r="10" fill="var(--teal)" stroke="var(--sheet)" stroke-width="2"/>';
const RADAR_RING = '<circle r="8" fill="var(--sheet)" stroke="var(--teal)" stroke-width="3"/>';
// One of PII-RADAR's own points; label is read by screen readers, tip is the text of its tooltip.
const radarPointSvg = (scrubber, x, y, label, tip, shape = RADAR_DOT) => `<g class="pt us" data-k="${scrubber}" tabindex="0" role="img" aria-label="${label}" data-tip="${tip}" transform="translate(${x} ${y})">${shape}</g>`;

/* 01: leakage of missed PII, PII-RADAR against the other scrubbers */
const leakageFigure = document.getElementById('g1'); linkPoints(leakageFigure);
let resultsAttack = 'mia';
function drawLeakageByScrubber() {
  const svg = leakageFigure.querySelector('svg'), points = LEAKAGE_BY_SCRUBBER[resultsAttack], isExtraction = resultsAttack === 'ext';
  const [width, height] = sizeSvg(svg, 0.56, 280, 400), margin = {left: 48, right: 16, top: 12, bottom: 44};
  const gainRange = isExtraction ? [0.9, 2.2] : [0.8, 4], gainTicks = isExtraction ? [1, 1.5, 2] : [1, 2, 3, 4];
  const toX = makeScale([66, 100], [margin.left, width - margin.right]), toY = makeScale(gainRange, [height - margin.bottom, margin.top]);
  const frame = {width, height, margin, toX, toY};
  let markup = axesSvg(frame, [70, 80, 90, 100], gainTicks, 'Detection rate (%)', 'Leakage of missed PII', String, v => v + '×') + noScrubbingLineSvg(frame);
  const [radarRate, radarGain] = points.pii_radar, [, maskedGain] = points.pii_radar_masked;
  /* arrow from PII-RADAR with masks down to PII-RADAR with fakes */
  markup += `<path class="arw" d="M${toX(radarRate)} ${toY(maskedGain) + 10} V${toY(radarGain) - 21} m-6 -8 l6 8 l6 -8"/>`;
  for (const [scrubber, [rate, gain]] of Object.entries(points)) {
    if (scrubber.startsWith('pii_radar')) continue;
    markup += pointSvg(scrubber, toX(rate), toY(gain), `${SCRUBBER_NAME[scrubber]} · ${rate}% detected · ${gain.toFixed(2)}×`);
  }
  markup += radarPointSvg('pii_radar_masked', toX(radarRate), toY(maskedGain), `PII-RADAR detections, masked: ${maskedGain.toFixed(2)}×`, `PII-RADAR detections, masked · ${maskedGain.toFixed(2)}×`, RADAR_RING);
  markup += radarPointSvg('pii_radar', toX(radarRate), toY(radarGain), `PII-RADAR: ${radarGain.toFixed(2)}×`, `PII-RADAR · ${radarRate}% detected · ${radarGain.toFixed(2)}×`);
  svg.innerHTML = markup;
  document.getElementById('r1').innerHTML = `PII-RADAR&rsquo;s misses leak just <b>${radarGain.toFixed(2)}×</b>, vs ${maskedGain.toFixed(2)}× with masks`;
}
onRadioChange('att3', attack => { resultsAttack = attack; drawLeakageByScrubber(); });
new ResizeObserver(drawLeakageByScrubber).observe(leakageFigure.querySelector('svg'));

/* 02 and 03: the share of valid, invalid and placeholder replacements (stacked bar), and the share of all
   replacements that the 10 most common ones take ("Top-10 share", on a log scale) */
const MIN_LABELED_SHARE = 12;  // a bar segment needs at least this share (%) to hold its own label
const FLIP_LABEL_AFTER = 70;  // past this point (% of the track), a dot's label goes to its left to stay inside
function drawValidityAndRepetition(id, rows) {
  /* position (%) on a log axis from 0.01 to 100, which spans four powers of ten */
  const logPosition = v => ((Math.log10(v) + 2) / 4 * 100).toFixed(2), ticks = [0.01, 0.1, 1, 10, 100];
  const grid = ticks.map(v => `<span class="g" style="left:${logPosition(v)}%"></span>`).join('');
  document.getElementById(id).innerHTML = `<span class="sp"></span><span class="h">Valid</span><span class="h">Top-10 share</span>` +
    rows.map(row => row ? (([name, rowClass, valid, invalid, placeholder, top10Share]) => {
      const total = valid + invalid + placeholder, widthOf = part => (part / total * 100).toFixed(2) + '%';
      /* a bar segment, with its share written inside when the segment is wide enough (never for invalid) */
      const segment = (segmentClass, part) => part ? `<i class="${segmentClass}" style="width:${widthOf(part)}">${part >= MIN_LABELED_SHARE && segmentClass !== 'x' ? part + '%' : ''}</i>` : '';
      /* a valid share too narrow for its label gets the label outside the bar */
      const outsideLabel = valid < MIN_LABELED_SHARE ? `<span class="o" style="--w:${widthOf(valid)}">${valid}%</span>` : '';
      return `<span class="n ${rowClass}">${name}</span><div class="${rowClass}"><div class="sb${outsideLabel ? ' ext' : ''}" role="img" aria-label="${name}: ${valid}% valid${placeholder ? `, ${placeholder}% placeholders` : ''}">${segment('v', valid)}${segment('x', invalid)}${segment('p', placeholder)}${outsideLabel}</div></div>` +
        `<div class="${rowClass}"><div class="lt" role="img" aria-label="${name}: top 10 values are ${top10Share}% of replacements">${grid}<s style="width:${logPosition(top10Share)}%"></s><i style="left:${logPosition(top10Share)}%"></i><b style="${+logPosition(top10Share) > FLIP_LABEL_AFTER ? `right:calc(${(100 - logPosition(top10Share)).toFixed(2)}% + 12px)` : `left:${logPosition(top10Share)}%`}">${top10Share}%</b></div></div>`;
    })(row) : '<span class="sep"></span>').join('') +
    `<span class="sp"></span><span class="sp"></span><div class="axl">${ticks.map(v => `<span style="left:${logPosition(v)}%">${v}%</span>`).join('')}</div>`;
}
// Each row: [name, row style ("us" marks PII-RADAR's rows, "ref" real PII), valid (%), invalid (%),
// placeholders (%), top-10 share (%)]. A null row draws a separator line.
drawValidityAndRepetition('vq', [['PII-RADAR', 'us', 92, 8, 0, 0.071], null, ['OpenPipe', '', 53, 9, 38, 0.056], ['Anonymizer 4B', '', 38, 11, 51, 14], ['Privasis Cleaner 4B', '', 1, 22, 78, 74], ['Privasis Cleaner 0.6B', '', 1, 23, 76, 69], null, ['Real PII', 'ref', 94, 6, 0, 0.66]]);
drawValidityAndRepetition('vq2', [['No profile', '', 47, 53, 0, 36], ['With profile', 'us', 90, 10, 0, 0.062]]);

/* 04: replacements take the document's format. The keys are the values of the switch: "d" for birth dates,
   "a" for streets. Each row: [format, original, PII-RADAR's replacement, profile value]. */
const FORMAT_EXAMPLES = {
  d: [['Czech', '12. května 1988', '22. března 1979', '03/22/1979'], ['Hungarian', '1978. március 22.', '1950. szeptember 3.', '1950-09-03'], ['Turkish', '14 Şubat 2001', '2 Eylül 1998', '09/02/1998'], ['Chinese', '1978年06月22日', '1941年03月04日', '1941-03-04'], ['English', '8th September 1946', '21st October 1961', '21/10/1961']],
  a: [['Number first', '123 Musterstraße', '212 Lago Souza', 'Lago Souza, 212, KW5 8PG, Juarez Távora, Brazil'], ['Number after', 'Werkstraße 1', 'Wenecka 3', 'Łaszczówka, Wenecka 3, 22-600, Tomaszów Lubelski, Poland'], ['Number after', 'Via Migliara 46', 'Via Leopardi 93', 'Via Leopardi, 93, 20080, Albairate, IT'], ['Postcode, city', 'Calle de la Clínica, 123, 28004 Madrid', 'Kowalska, 187, 71-431 Szczecin', 'Kowalska, 187, 71-431, Szczecin, PL'], ['City only', 'Calle Mayor, 10, Madrid', 'Furustigen 43B, Norrköping', 'Furustigen, 43B, 293 20, Norrköping, SE']]
};
function showFormatExamples(kind) {
  document.getElementById('fxt').innerHTML = `<span class="hk"></span><span class="h">Original</span><span class="hk"></span><span class="h">PII-RADAR</span><span class="h m">Profile</span>` +
    FORMAT_EXAMPLES[kind].map(([format, original, replacement, profileValue]) => `<span class="k">${escapeHtml(format)}</span><code class="o">${escapeHtml(original)}</code><span class="ar" aria-label="replaced by">&rarr;</span><code class="w">${escapeHtml(replacement)}</code><code class="p" aria-label="profile value ${escapeHtml(profileValue)}">${escapeHtml(profileValue)}</code>`).join('');
}
onRadioChange('fmt', showFormatExamples); showFormatExamples('d');

/* 05: recall (the share of PII a scrubber finds) per benchmark, PII-RADAR against the best other scrubber.
   Each row: [benchmark, PII-RADAR's recall, best other recall, best other scrubber]. A null row draws a
   separator line; the last row pools all benchmarks. */
{
  const axisStart = 0.5, axisEnd = 1, position = v => ((v - axisStart) / (axisEnd - axisStart) * 100).toFixed(2), ticks = [0.5, 0.6, 0.7, 0.8, 0.9, 1];
  const grid = ticks.map(v => `<i class="g" style="left:${position(v)}%"></i>`).join('');
  const RECALL_ROWS = [['Nemotron-PII', .978, .930, 'anonymizer_4b'], ['PII-Masking-300k', .947, .975, 'privacy_filter'], ['Privasis-Zero hard', .696, .668, 'privacy_filter'], ['Privasis-Zero vanilla', .660, .665, 'privacy_filter'], ['REDACT', .829, .765, 'privacy_filter'], ['SPY legal', .980, .962, 'anonymizer_4b'], ['SPY medical', .976, .947, 'privacy_filter'], null, ['All, pooled', .936, .884, 'anonymizer_4b']];
  document.getElementById('rc').innerHTML = RECALL_ROWS.map(row => row ? (([benchmark, radarRecall, otherRecall, otherScrubber]) =>
    `<span class="n${row === RECALL_ROWS.at(-1) ? ' avg' : ''}">${benchmark}</span><div class="tr" role="img" aria-label="${benchmark}: PII-RADAR ${radarRecall}, ${SCRUBBER_NAME[otherScrubber]} ${otherRecall}">${grid}` +
    `<span class="ln" style="left:${position(Math.min(radarRecall, otherRecall))}%;width:${Math.abs(position(radarRecall) - position(otherRecall)).toFixed(2)}%"></span>` +
    `<span class="d" title="${SCRUBBER_NAME[otherScrubber]}: ${otherRecall}" style="left:${position(otherRecall)}%;background:var(${kindColor(otherScrubber)})"></span><span class="d u" title="PII-RADAR: ${radarRecall}" style="left:${position(radarRecall)}%;background:var(--teal)"></span></div>` +
    `<span class="v"><b>${dropLeadingZero(radarRecall.toFixed(3))}</b> vs ${dropLeadingZero(otherRecall.toFixed(3))}</span>`)(row) : '<span class="sep"></span>').join('') +
    `<span class="sp"></span><div class="axl">${ticks.map(v => `<span style="left:${position(v)}%">${dropLeadingZero(v)}</span>`).join('')}</div><span class="sp"></span>`;
}

/* 06: recall against speed, in thousand characters per second */
const speedFigure = document.getElementById('g6'); linkPoints(speedFigure);
const SPEED_AND_RECALL = [
  {scrubber: 'presidio', speed: 124.31, recall: .581}, {scrubber: 'piiranha', speed: 56.72, recall: .751},
  {scrubber: 'privacy_filter', speed: 3.46, recall: .871}, {scrubber: 'openpipe_radar', speed: 9.79, recall: .652},
  {scrubber: 'anonymizer_4b', speed: 6.28, recall: .888}, {scrubber: 'privasis', speed: 3.61, recall: .726},
  {scrubber: 'privasis_cleaner_4b', speed: 2.70, recall: .674}
];
const RADAR_SPEED = 28.25, RADAR_RECALL = .923;  // PII-RADAR's own point
function drawRecallBySpeed() {
  const svg = speedFigure.querySelector('svg'), [width, height] = sizeSvg(svg, 0.56, 280, 380), margin = {left: 48, right: 16, top: 12, bottom: 44};
  const toX = makeScale([2, 160], [margin.left, width - margin.right], true), toY = makeScale([.55, .95], [height - margin.bottom, margin.top]);
  const frame = {width, height, margin, toX, toY};
  let markup = axesSvg(frame, [2, 5, 10, 20, 50, 100], [.6, .7, .8, .9], 'Speed (k chars/s)', 'Recall', String, dropLeadingZero);
  /* the "prior best" line, from slow to fast: scrubbers that no other scrubber beats on both speed and recall */
  const priorBest = SPEED_AND_RECALL.filter(({speed, recall}) => !SPEED_AND_RECALL.some(other => other.speed > speed && other.recall > recall)).sort((a, b) => a.speed - b.speed);
  let path = `M${margin.left} ${toY(priorBest[0].recall)}`;
  priorBest.forEach(({speed}, i) => { path += ` H${toX(speed)} V${priorBest[i + 1] ? toY(priorBest[i + 1].recall) : height - margin.bottom}`; });
  markup += `<path class="frl" d="${path}"/>`;
  for (const {scrubber, speed, recall} of SPEED_AND_RECALL) markup += pointSvg(scrubber, toX(speed), toY(recall), `${SCRUBBER_NAME[scrubber]} · ${speed} k chars/s · recall ${recall}`);
  markup += radarPointSvg('pii_radar', toX(RADAR_SPEED), toY(RADAR_RECALL), `PII-RADAR: ${RADAR_SPEED} k chars/s, recall ${RADAR_RECALL}`, `PII-RADAR · ${RADAR_SPEED} k chars/s · recall ${RADAR_RECALL}`);
  svg.innerHTML = markup;
}
new ResizeObserver(drawRecallBySpeed).observe(speedFigure.querySelector('svg'));

/* ---------- method animation ---------- */
// Document tokens, with their copy gate score. The copy gate is the part of the model that scores how likely a
// token is kept unchanged. Tokens with a replacement are PII; span numbers them.
const DOCUMENT_TOKENS = [
  {text: 'Contact', copyScore: .99},
  {text: 'Ann Lee', copyScore: .05, replacement: 'Anthony Coxorowsky', span: 1},
  {text: 'using', copyScore: .98},
  {text: 'alee@gmail.com', copyScore: .03, replacement: 'cox.a12@big.au', span: 2},
  {text: 'or call at', copyScore: .99},
  {text: '+21 375 324 0', copyScore: .04, replacement: '+1 541 32542', span: 3}
];
// Lines of the sampled synthetic profile; the first three fill the PII spans.
const PROFILE_LINES = ['Anthony Coxorowsky', 'cox.a12@big.au', '+1 541 32542', '485-36-8530', '…'];
// Top and middle of document token i on the stage, in pixels.
const tokenTop = i => 46 + i * 60, tokenMiddle = i => tokenTop(i) + 22;
const stage = document.getElementById('stage');
const STAGE_WIDTH = 1080, STAGE_HEIGHT = 460;  // size of the animation stage in pixels, as in the styles
// The threshold line (τ) on the copy gate score bars; the animation shows tokens scored below it as PII.
const COPY_THRESHOLD = 0.95;
{
  /* left edge and width (pixels) of each token's copy gate score bar; the styles set the same width */
  const SCORE_BAR_LEFT = 676, SCORE_BAR_WIDTH = 110;
  /* boxes: column titles, the identity pool, the profile, the threshold line τ and one row per document token */
  let boxes = [['Synthetic profile', 120], ['Document', 335], ['Qwen3-0.6B <small>(bidirectional encoder)</small>', 556], ['Copy gate', 749], ['Output', 944]].map(([title, x]) => `<div class="a hd" style="left:${x}px">${title}</div>`).join('');
  for (let k = 0; k < 8; k++) boxes += `<div class="a card${k === 6 ? ' pick' : ''}" style="left:${20 + (k % 4) * 51}px;top:${52 + Math.floor(k / 4) * 60}px;--i:${k}"><b></b><u></u></div>`;
  boxes += `<div class="a pcap" style="left:20px">pool of 10.7M identities</div>`;
  boxes += `<div class="a prof2" style="left:20px;top:196px;width:200px;height:194px"><div class="pt">Sampled profile</div>${PROFILE_LINES.map((line, k) => `<div class="pl${k < 3 ? ' use' : ''}">${line}</div>`).join('')}</div>`;
  boxes += `<div class="a tau" style="left:${SCORE_BAR_LEFT + COPY_THRESHOLD * SCORE_BAR_WIDTH}px;top:40px;height:352px"><span>τ</span></div>`;
  DOCUMENT_TOKENS.forEach(({replacement}, i) => { if (replacement) boxes += `<div class="a pband" style="top:${tokenTop(i) - 7}px"></div>`; });
  DOCUMENT_TOKENS.forEach(({text, copyScore, replacement, span}, i) => {
    const piiClass = replacement ? ' pii' : '';
    boxes += `<div class="a tok${piiClass}" style="left:250px;top:${tokenTop(i)}px">${escapeHtml(text)}</div>`;
    boxes += `<div class="a gt${piiClass}" style="left:${SCORE_BAR_LEFT}px;top:${tokenTop(i) + 11}px;--i:${i};--p:${copyScore}">${replacement ? `<i></i><b>${copyScore.toFixed(2)}</b>` : `<i><b>${copyScore.toFixed(2)}</b></i>`}</div>`;
    boxes += `<div class="a glab${piiClass}" style="left:790px;top:${tokenTop(i) + 11}px">${replacement ? 'PII' : 'copy'}</div>`;
    boxes += `<div class="a out${piiClass}" style="left:828px;top:${tokenTop(i)}px;--i:${i}"><span class="cp">${replacement ? 'span ' + span : escapeHtml(text)}</span>${replacement ? `<span class="val">${escapeHtml(replacement)}</span>` : ''}</div>`;
  });
  /* overlay: the arrows between columns, and the encoder */
  let overlay = `<defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 8 4 0 8z" fill="var(--ink)"/></marker></defs>`;
  overlay += `<line class="ar s1" x1="200" y1="166" x2="200" y2="192" marker-end="url(#ah)"/>`;
  /* encoder: every output position (right) attends to every input position (left), above and below it,
     and to the profile (bottom, teal). The thicker a line, the more attention (made-up values, for illustration):
     each token mostly reads itself and its neighbors, and the PII positions read the profile. */
  const PROFILE_ROW = DOCUMENT_TOKENS.length;  // the encoder's last row is the profile, after the document tokens
  const rowY = [...DOCUMENT_TOKENS.map((_, k) => tokenMiddle(k)), 410];
  const ATTENTION = [[.7, .45, .15, .08, .05, .05, .05], [.4, .55, .25, .1, .05, .05, .9], [.15, .35, .6, .3, .08, .05, .05], [.08, .25, .2, .6, .2, .1, .85],
                     [.05, .05, .1, .3, .6, .35, .05], [.05, .1, .05, .2, .35, .6, .85], [.05, .5, .05, .45, .05, .45, .6]];  // ATTENTION[output][input]; the last input is the profile
  // Five shaded cells in a row, standing for one vector of numbers; seed varies the shading. stagger, when given,
  // delays the cells' fade-in in the encoder step by that many small steps.
  const cellsSvg = (x, top, cellHeight, cellClass, seed, stagger) => Array.from({length: 5}, (_, j) => `<rect class="${cellClass}" style="--o:${(0.25 + ((seed * 7 + j * 13) % 10) / 13).toFixed(2)}${stagger === undefined ? '' : `;--r:${stagger}`}" x="${x + j * 8}" y="${top}" width="7" height="${cellHeight}" rx="1"/>`).join('');
  const ENCODER_CELL_HEIGHT = 16, DECODE_CELL_HEIGHT = 14;  // pixels
  let encoder = `<rect class="box" x="452" y="36" width="208" height="398" rx="10"/>`;
  const lines = [];
  ATTENTION.forEach((weights, output) => weights.forEach((weight, input) => lines.push({weight, output, input})));
  lines.sort((a, b) => a.weight - b.weight);  // strongest lines last, so they lie on top
  for (const {weight, output, input} of lines) encoder += `<path class="att${input === PROFILE_ROW ? ' pf' : ''}" pathLength="1" style="--w:${weight};--r:${output}" d="M508 ${rowY[input]} C556 ${rowY[input]} 556 ${rowY[output]} 604 ${rowY[output]}"/>`;
  rowY.forEach((y, k) => {
    const profileClass = k === PROFILE_ROW ? ' pf' : '';
    const cellTop = y - ENCODER_CELL_HEIGHT / 2;
    encoder += cellsSvg(466, cellTop, ENCODER_CELL_HEIGHT, 'vi' + profileClass, k, k) + cellsSvg(606, cellTop, ENCODER_CELL_HEIGHT, 'vo' + (DOCUMENT_TOKENS[k]?.replacement ? ' q' : '') + profileClass, k + 3, k + 3);
  });
  overlay += `<g class="enc">${encoder}</g><path class="ar s2" d="M120 390 V410 H462" marker-end="url(#ah)"/>`;
  DOCUMENT_TOKENS.forEach((_, i) => {
    overlay += `<line class="ar s2" x1="424" y1="${tokenMiddle(i)}" x2="462" y2="${tokenMiddle(i)}" marker-end="url(#ah)"/><line class="ar s3" x1="650" y1="${tokenMiddle(i)}" x2="673" y2="${tokenMiddle(i)}" marker-end="url(#ah)"/>`;
  });
  /* decode step: the hidden state of each PII span token is copied into 10 frames, and the span's own frames
     decode its replacement (␣ marks a space): "Ann" gives Anth and ony, so Anthony; "␣Lee" gives ␣Cox, or and
     owsky, so ␣Coxorowsky.
     Repeated frames merge (the brackets) and blank frames (∅) drop out. This is CTC decoding (connectionist
     temporal classification). */
  const frameX = k => 40 + k * 50;
  const FRAMES_PER_TOKEN = 10;  // frames each PII span token is copied into
  const FRAMES = ['Anth', 'Anth', '∅', 'ony', 'ony', '∅', '∅', '∅', '∅', '∅', '␣Cox', '␣Cox', '∅', 'or', '∅', 'owsky', 'owsky', 'owsky', '∅', '∅'];
  // Runs of frames that merge into one piece: [first frame, last frame, span]; and the frames that repeat the one
  // before them.
  const MERGED_RUNS = [[0, 1, 0], [3, 4, 0], [10, 11, 1], [13, 13, 1], [15, 17, 1]], REPEATED_FRAMES = new Set([1, 4, 11, 16, 17]);
  // PII span tokens, with the center of their box, the shading seed of their hidden state (their frames copy
  // it), the word they decode to and the width of that word's box.
  const SPAN_TOKENS = [{text: 'Ann', centerX: 288, stateSeed: 4, word: 'Anthony', wordWidth: 140}, {text: '␣Lee', centerX: 788, stateSeed: 7, word: '␣Coxorowsky', wordWidth: 176}];
  let decoding = '';
  SPAN_TOKENS.forEach(({text, centerX, stateSeed}, span) => {
    decoding += `<g class="sp">${cellsSvg(centerX - 20, 28, DECODE_CELL_HEIGHT, 'cv', stateSeed)}<rect class="tb" x="${centerX - 60}" y="48" width="120" height="38" rx="2"/><text class="tt" x="${centerX}" y="72" text-anchor="middle">${text}</text></g>`;
    for (let k = span * FRAMES_PER_TOKEN; k < (span + 1) * FRAMES_PER_TOKEN; k++) decoding += `<path class="fan" pathLength="1" style="--k:${k}" d="M${centerX} 86 C${centerX} 120 ${frameX(k) + 23} 120 ${frameX(k) + 23} 152"/>`;
  });
  FRAMES.forEach((frame, k) => {
    const isBlank = frame === '∅', {stateSeed} = SPAN_TOKENS[Math.floor(k / FRAMES_PER_TOKEN)];
    decoding += `<g class="fr2${isBlank ? ' blank' : ''}${REPEATED_FRAMES.has(k) ? ' dup' : ''}" style="--k:${k}">${cellsSvg(frameX(k) + 3, 154, DECODE_CELL_HEIGHT, 'cv', stateSeed)}<rect class="fb" x="${frameX(k)}" y="174" width="46" height="38" rx="2"/><text class="ft" x="${frameX(k) + 23}" y="198" text-anchor="middle">${frame}</text></g>`;
  });
  MERGED_RUNS.forEach(([first, last, span]) => {
    const runStart = frameX(first), runEnd = frameX(last) + 46, runCenter = (runStart + runEnd) / 2, wordX = SPAN_TOKENS[span].centerX;
    decoding += `<path class="br" d="M${runStart} 220 v8 H${runEnd} v-8"/>`;
    decoding += `<path class="dn" pathLength="1" d="M${runCenter} 228 V262"/><g class="ct"><rect x="${runCenter - 32}" y="262" width="64" height="30" rx="2"/><text x="${runCenter}" y="282" text-anchor="middle">${FRAMES[first]}</text></g>`;
    decoding += `<path class="cv2" pathLength="1" d="M${runCenter} 292 C${runCenter} 314 ${wordX} 306 ${wordX} 330"/>`;
  });
  SPAN_TOKENS.forEach(({centerX, word, wordWidth}) => {
    decoding += `<g class="wd"><rect x="${centerX - wordWidth / 2}" y="330" width="${wordWidth}" height="34" rx="2"/><text x="${centerX}" y="352" text-anchor="middle">${word}</text></g><path class="cv3" pathLength="1" d="M${centerX} 364 C${centerX} 390 540 380 540 402"/>`;
  });
  decoding += `<g class="fin"><rect x="380" y="402" width="320" height="46" rx="3"/><text x="540" y="431" text-anchor="middle">Anthony Coxorowsky</text></g>`;
  const stageSize = `width="${STAGE_WIDTH}" height="${STAGE_HEIGHT}" viewBox="0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}"`;
  const decodeLayer = `<svg class="a lane ctc" ${stageSize}>${decoding}</svg>`;
  stage.innerHTML = `<div class="main">${boxes}<svg class="ov" ${stageSize}>${overlay}</svg></div>${decodeLayer}`;
}
// Steps of the animation: the button title, and the stage classes the step switches on, as numbers: 3 means "on-3".
const STEPS = [
  {title: 'Sample a profile', classes: [0, 1]},
  {title: 'Encode', classes: [2]},
  {title: 'Detect', classes: [3, 4]},
  {title: 'Decode', classes: [5]},
  {title: 'Replace', classes: [9]}
];
const DECODE_STEP = 3;  // position of "Decode" in the list of steps, counted from 0
// Phases of the decode step: [class added to the stage, milliseconds after the step starts]. Later steps show
// every phase at once.
const DECODE_PHASES = [['on-6', 1500], ['on-7', 3000], ['on-8', 4300], ['done', 5500], ['fin', 6600], ['fin2', 7700]];
{
  const stepButtons = document.getElementById('achips');
  stepButtons.innerHTML = STEPS.map(({title}, k) => `<button type="button" data-k="${k}" aria-label="Step ${k + 1}: ${title}"><b>${k + 1}</b><span>${title}</span></button>`).join('');
  let currentStep = 0, phaseTimers = [];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function showStep(n) {
    currentStep = (n + STEPS.length) % STEPS.length;
    phaseTimers.forEach(clearTimeout); phaseTimers = [];
    stage.className = 'stage';
    for (let k = 0; k <= currentStep; k++) for (const c of STEPS[k].classes) stage.classList.add('on-' + c);
    if (currentStep > DECODE_STEP) stage.classList.add(...DECODE_PHASES.map(([phaseClass]) => phaseClass));
    if (currentStep === DECODE_STEP) {  /* decode step: add its phases one after another */
      stage.classList.add('zoom');
      for (const [phaseClass, delay] of DECODE_PHASES) phaseTimers.push(setTimeout(() => stage.classList.add(phaseClass), reduceMotion ? 0 : delay));
    }
    [...stepButtons.children].forEach((button, k) => { button.classList.toggle('done', k < currentStep); if (k === currentStep) button.setAttribute('aria-current', 'step'); else button.removeAttribute('aria-current'); });
  }
  stepButtons.addEventListener('click', event => { const button = event.target.closest('button'); if (!button) return; showStep(+button.dataset.k); });
  stepButtons.addEventListener('keydown', event => { const move = {ArrowRight: 1, ArrowLeft: -1}[event.key]; if (!move) return; event.preventDefault(); showStep(currentStep + move); stepButtons.children[currentStep].focus(); });
  const sizer = document.getElementById('asizer'), inner = document.getElementById('ainner');
  const MIN_STAGE_SCALE = .6, MAX_STAGE_SCALE = 1.15;
  /* scales the stage to the page width, between MIN_STAGE_SCALE and MAX_STAGE_SCALE times its size */
  const fitStage = () => { const factor = Math.max(MIN_STAGE_SCALE, Math.min(MAX_STAGE_SCALE, sizer.clientWidth / STAGE_WIDTH)); stage.style.transform = `scale(${factor})`; inner.style.width = STAGE_WIDTH * factor + 'px'; inner.style.height = STAGE_HEIGHT * factor + 'px'; };
  new ResizeObserver(fitStage).observe(sizer);
  showStep(0);
}

/* ---------- copy ---------- */
const copyButton = document.getElementById('copy');
const COPY_MESSAGE_MS = 1800;  // how long the button shows its message after a click, in milliseconds
copyButton.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(document.getElementById('bibtext').textContent); copyButton.textContent = 'Copied'; }
  catch { copyButton.textContent = 'Select and copy'; }
  setTimeout(() => { copyButton.textContent = 'Copy'; }, COPY_MESSAGE_MS);
});
}
