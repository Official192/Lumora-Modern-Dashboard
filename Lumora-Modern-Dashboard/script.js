
const customers = [
 { id:'C1', av:'AM', name:'Alex Morgan', email:'alex@morgan.io', plan:'Professional', ltv:'$2,988', next:'Jan 28', status:'Active' },
 { id:'C2', av:'SK', name:'Sarah Kim', email:'sarah@kimstudio.co', plan:'Starter', ltv:'$1,548', next:'Jan 27', status:'Active' },
 { id:'C3', av:'RJ', name:'Ryan James', email:'rjames@apex.io', plan:'Enterprise', ltv:'$9,980', next:'Jan 26', status:'Active' },
 { id:'C4', av:'EL', name:'Emma Lee', email:'emma@leedesign.co', plan:'Starter', ltv:'$948', next:'Jan 25', status:'Active' },
 { id:'C5', av:'LV', name:'Liam Vance', email:'liam@vanceops.com', plan:'Professional', ltv:'$1,494', next:'Overdue', status:'Past Due' },
 { id:'C6', av:'NP', name:'Nadia Patel', email:'nadia@patel.org', plan:'Enterprise', ltv:'$5,988', next:'Jan 21', status:'Active' }
];

const txs = [
 { code:'TX-801', av:'AM', name:'Alex Morgan', plan:'Professional', date:'Dec 28', amt:249, amtStr:'$249.00', status:'Paid' },
 { code:'TX-802', av:'SK', name:'Sarah Kim', plan:'Starter', date:'Dec 27', amt:129, amtStr:'$129.00', status:'Paid' },
 { code:'TX-803', av:'RJ', name:'Ryan James', plan:'Enterprise', date:'Dec 26', amt:499, amtStr:'$499.00', status:'Paid' },
 { code:'TX-804', av:'EL', name:'Emma Lee', plan:'Starter', date:'Dec 25', amt:79, amtStr:'$79.00', status:'Paid' },
 { code:'TX-805', av:'DB', name:'Devon Brooks', plan:'Professional', date:'Dec 23', amt:249, amtStr:'$249.00', status:'Paid' },
 { code:'TX-806', av:'NP', name:'Nadia Patel', plan:'Enterprise', date:'Dec 21', amt:499, amtStr:'$499.00', status:'Paid' }
];

const plans = [
 { key:'starter', name:'Starter', price:'$79/mo', share:'1,920 subscribers · 50%', copy:'Essential metrics, daily reports, and up to 3 team seats.', live:true },
 { key:'pro', name:'Professional', price:'$249/mo', share:'1,345 subscribers · 35%', copy:'Funnel analytics, cohort tracking, webhooks, and 15 seats.', live:true },
 { key:'ent', name:'Enterprise', price:'$499/mo', share:'577 subscribers · 15%', copy:'Dedicated SLA, SAML SSO, custom exports, and unlimited seats.', live:true }
];

const series = {
 month:{ labels:['01','04','07','10','13','16','19','22','25','28','30'], vals:[3200,4100,3600,5200,4700,6100,5800,7200,6900,8400,9200], rev:'$64,290', revT:'↑ 14.6%', cust:'3,842', custT:'↑ 8.2%', mrr:'$18,420', mrrT:'↑ 11.3%', churn:'1.84%', churnT:'↓ 0.4%' },
 week:{ labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], vals:[2100,2800,2500,3600,3200,4100,4900], rev:'$21,200', revT:'↑ 9.4%', cust:'3,842', custT:'↑ 2.1%', mrr:'$18,420', mrrT:'↑ 3.0%', churn:'1.79%', churnT:'↓ 0.1%' },
 year:{ labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], vals:[21000,25000,23000,29000,31000,34000,38000,35000,41000,47000,53000,64290], rev:'$440,290', revT:'↑ 28.7%', cust:'3,842', custT:'↑ 41.0%', mrr:'$18,420', mrrT:'↑ 36.5%', churn:'1.84%', churnT:'↓ 0.9%' }
};

let custFilter = 'All';
let lineChart, barChart;

function tok(name){ return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }

function syncModeBtn(){
 const dark = document.documentElement.getAttribute('data-theme') === 'dark';
 document.getElementById('mode-label').textContent = dark ? 'Light' : 'Dark';
 document.getElementById('theme-toggle').classList.toggle('toggled', dark);
}

function paintCharts(){
 const line = tok('--chart-line'), fill = tok('--chart-fill'), muted = tok('--muted'), grid = tok('--chart-grid');
 if(lineChart){
  const ds = lineChart.data.datasets[0];
  ds.borderColor = line; ds.backgroundColor = fill; ds.pointBackgroundColor = line;
  lineChart.options.scales.x.ticks.color = muted;
  lineChart.options.scales.y.ticks.color = muted;
  lineChart.options.scales.y.grid.color = grid;
  lineChart.update();
 }
 if(barChart){
  barChart.data.datasets[0].backgroundColor = line;
  barChart.data.datasets[1].backgroundColor = muted;
  barChart.options.scales.x.ticks.color = muted;
  barChart.options.scales.y.ticks.color = muted;
  barChart.options.scales.y.grid.color = grid;
  barChart.update();
 }
}

function toggleMode(){
 const dark = document.documentElement.getAttribute('data-theme') === 'dark';
 document.documentElement.setAttribute('data-theme', dark ? 'light' : 'dark');
 try{ localStorage.setItem('ns-modern-theme', dark ? 'light' : 'dark'); }catch(_){}
 syncModeBtn();
 paintCharts();
}

(()=>{
 try{
  const s = localStorage.getItem('ns-modern-theme');
  if(s) document.documentElement.setAttribute('data-theme', s);
 }catch(_){}
 syncModeBtn();
})();

function buildCharts(){
 lineChart = new Chart(document.getElementById('lineChart'),{
  type:'line',
  data:{ labels:series.month.labels, datasets:[{ data:series.month.vals, borderColor:tok('--chart-line'), backgroundColor:tok('--chart-fill'), pointBackgroundColor:tok('--chart-line'), fill:true, tension:.38, borderWidth:2.2, pointRadius:2.5, pointHoverRadius:5 }] },
  options:{ responsive:true, maintainAspectRatio:false, interaction:{ mode:'index', intersect:false }, plugins:{ legend:{ display:false } }, scales:{ x:{ grid:{ display:false }, ticks:{ color:tok('--muted') } }, y:{ beginAtZero:true, grid:{ color:tok('--chart-grid') }, ticks:{ color:tok('--muted'), callback:v=>'$'+Number(v).toLocaleString() } } } }
 });
 barChart = new Chart(document.getElementById('barChart'),{
  type:'bar',
  data:{ labels:['Jul','Aug','Sep','Oct','Nov','Dec'], datasets:[
   { label:'Expansion MRR', data:[2400,2850,3100,3600,4150,4900], backgroundColor:tok('--chart-line'), borderRadius:6 },
   { label:'Churned MRR', data:[920,840,790,810,730,680], backgroundColor:tok('--muted'), borderRadius:6 }
  ] },
  options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ labels:{ color:tok('--muted') } } }, scales:{ x:{ grid:{ display:false }, ticks:{ color:tok('--muted') } }, y:{ beginAtZero:true, grid:{ color:tok('--chart-grid') }, ticks:{ color:tok('--muted'), callback:v=>'$'+Number(v).toLocaleString() } } } }
 });
}

function updatePeriod(){
 const d = series[document.getElementById('period-select').value];
 if(lineChart){ lineChart.data.labels = d.labels; lineChart.data.datasets[0].data = d.vals; lineChart.update(); }
 document.getElementById('m-rev').textContent = d.rev;
 document.getElementById('m-rev-t').innerHTML = `${d.revT} <span>vs prior</span>`;
 document.getElementById('m-cust').textContent = d.cust;
 document.getElementById('m-cust-t').innerHTML = `${d.custT} <span>vs prior</span>`;
 document.getElementById('m-mrr').textContent = d.mrr;
 document.getElementById('m-mrr-t').innerHTML = `${d.mrrT} <span>vs prior</span>`;
 document.getElementById('m-churn').textContent = d.churn;
 document.getElementById('m-churn-t').innerHTML = `${d.churnT} <span>vs prior</span>`;
}

function goTab(tab){
 document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.tab===tab));
 document.querySelectorAll('.sec').forEach(s=>s.classList.toggle('hidden', s.id!=='sec-'+tab));
 const btn = document.querySelector(`.nav-btn[data-tab="${tab}"]`);
 const clean = btn ? btn.textContent.replace(/[▦↗◉▤⇄▧⚙0-9]/g,'').trim() : 'Overview';
 document.getElementById('crumb-title').textContent = clean;
 if(tab==='performance' && barChart) barChart.resize();
 if(tab==='overview' && lineChart) lineChart.resize();
 closeNav();
}

function drawOverviewTx(){
 document.getElementById('ov-recent-rows').innerHTML = txs.slice(0,4).map(t=>`
  <tr>
   <td><div class="person-cell"><span class="sq-av">${t.av}</span><strong>${t.name}</strong></div></td>
   <td class="num">${t.date}</td>
   <td class="num">${t.amtStr}</td>
   <td><span class="tag-ok">${t.status}</span></td>
  </tr>
 `).join('');
}

function pickCustStatus(st, btn){
 custFilter = st;
 document.querySelectorAll('#cust-chips .chip').forEach(c=>c.classList.remove('active'));
 btn.classList.add('active');
 drawCustomers();
}

function drawCustomers(){
 const q = (document.getElementById('cust-q').value||'').trim().toLowerCase();
 const rows = customers.filter(c=> (custFilter==='All'||c.status===custFilter) && (!q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.plan.toLowerCase().includes(q)) );
 document.getElementById('cust-meta').textContent = `${rows.length} of ${customers.length} accounts`;
 document.getElementById('cust-rows').innerHTML = rows.map(c=>`
  <tr>
   <td><div class="person-cell"><span class="sq-av">${c.av}</span><div><strong>${c.name}</strong><div style="font-size:11px;color:var(--muted)">${c.email}</div></div></div></td>
   <td>${c.plan}</td>
   <td class="num"><strong>${c.ltv}</strong></td>
   <td class="num">${c.next}</td>
   <td><span class="${c.status==='Active'?'tag-ok':'tag-warn'}">${c.status}</span></td>
  </tr>
 `).join('') || `<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:20px">No matching customers</td></tr>`;
}

function drawTx(){
 const q = (document.getElementById('tx-q').value||'').trim().toLowerCase();
 const rows = txs.filter(t=> !q || t.name.toLowerCase().includes(q) || t.plan.toLowerCase().includes(q) || t.code.toLowerCase().includes(q));
 const sum = rows.reduce((a,b)=>a+b.amt,0);
 document.getElementById('tx-summary').textContent = `Volume: $${sum.toLocaleString()}.00 (${rows.length})`;
 document.getElementById('tx-rows').innerHTML = rows.map(t=>`
  <tr>
   <td class="num" style="color:var(--muted)">${t.code}</td>
   <td><div class="person-cell"><span class="sq-av">${t.av}</span><strong>${t.name}</strong></div></td>
   <td>${t.plan}</td>
   <td class="num">${t.date}</td>
   <td class="num"><strong>${t.amtStr}</strong></td>
   <td><span class="tag-ok">${t.status}</span></td>
  </tr>
 `).join('');
}

function drawProducts(){
 document.getElementById('prod-cards').innerHTML = plans.map(p=>`
  <div class="card">
   <div class="card-top">
    <div><strong>${p.name}</strong><small class="num">${p.share}</small></div>
    <span class="${p.live?'tag-ok':'tag-warn'}">${p.live?'Live':'Paused'}</span>
   </div>
   <div class="kpi-num num" style="margin:6px 0 10px">${p.price}</div>
   <p style="margin:0 0 16px;font-size:12px;color:var(--muted)">${p.copy}</p>
   <button type="button" class="btn" onclick="flipPlan('${p.key}')">${p.live?'Pause tier':'Enable tier'}</button>
  </div>
 `).join('');
}

function flipPlan(key){
 const item = plans.find(p=>p.key===key);
 if(item){ item.live = !item.live; drawProducts(); }
}

function applySettings(e){
 e.preventDefault();
 const name = document.getElementById('in-name').value.trim() || 'Jordan Davis';
 const org = document.getElementById('in-org').value.trim() || 'Northstar Cloud';
 document.getElementById('sb-user').textContent = name;
 document.getElementById('sb-org').textContent = org;
 document.getElementById('hero-greet').textContent = `Welcome back, ${name.split(' ')[0]}.`;
 document.getElementById('set-msg').textContent = 'Preferences saved.';
}

function toggleAlerts(e){ e.stopPropagation(); document.getElementById('alerts-pop').classList.toggle('open'); }
function markAlertsRead(){ document.querySelectorAll('.pop-item.unread').forEach(el=>el.classList.remove('unread')); document.getElementById('alert-dot').style.display='none'; }
function openNav(){ document.getElementById('sidebar').classList.add('open'); document.getElementById('backdrop').classList.add('open'); }
function closeNav(){ document.getElementById('sidebar').classList.remove('open'); document.getElementById('backdrop').classList.remove('open'); }

document.addEventListener('click',e=>{
 const pop=document.getElementById('alerts-pop'), btn=document.getElementById('alerts-btn');
 if(pop.classList.contains('open') && !pop.contains(e.target) && !btn.contains(e.target)) pop.classList.remove('open');
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ closeNav(); document.getElementById('alerts-pop').classList.remove('open'); } });

buildCharts();
drawOverviewTx();
drawCustomers();
drawTx();
drawProducts();
