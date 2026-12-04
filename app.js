// ===== Myanmar EPI Schedule (WHO SEARO Factsheet 2024) =====
const MYANMAR_VACCINES = [
  { id: 'v_birth', ageMonths: 0, ageLabel: 'မွေးကင်းစ (၂၄ နာရီအတွင်း)', name: 'BCG (တီဘီ) + HepB (အသည်းရောင်ဘီ မွေးစ)' },
  { id: 'v_2m', ageMonths: 2, ageLabel: 'အသက် ၂ လ', name: 'Penta-1 (DTP-Hib-HepB) + OPV-1 + PCV-1 + Rota-1' },
  { id: 'v_4m', ageMonths: 4, ageLabel: 'အသက် ၄ လ', name: 'Penta-2 + OPV-2 + PCV-2 + Rota-2 + IPV-1' },
  { id: 'v_6m', ageMonths: 6, ageLabel: 'အသက် ၆ လ', name: 'Penta-3 + OPV-3 + PCV-3 (+ Vitamin A စတင်နိုင်)' },
  { id: 'v_9m', ageMonths: 9, ageLabel: 'အသက် ၉ လ', name: 'MR-1 (ဝက်သက်-ဂျိုက်သိုး) + JE (ဂျပန်ဦးနှောက်ရောင်)' },
  { id: 'v_18m', ageMonths: 18, ageLabel: 'အသက် ၁ နှစ်ခွဲ (၁၈ လ)', name: 'MR-2 + Penta/DPT Booster' }
];

const MILESTONES_DATA = [
  { id: 'm_2m', age: '၂ လ', text: 'လူကြီးမျက်နှာကိုကြည့်ပြီး ပြန်ပြုံးပြနိုင်ခြင်း၊ အသံလာရာဘက် လှည့်ကြည့်ခြင်း' },
  { id: 'm_4m', age: '၄ လ', text: 'မှောက်လျက်ထားလျှင် ခေါင်းကို ၉၀ ဒီဂရီ မတ်မတ်ထောင်နိုင်ခြင်း၊ အသံထွက်ရယ်မောခြင်း' },
  { id: 'm_6m', age: '၆ လ', text: 'ပက်လက်မှ မှောက်လျက်သို့ လှိမ့်နိုင်ခြင်း၊ အမှီအတွယ်ဖြင့် ထိုင်နိုင်ခြင်း' },
  { id: 'm_9m', age: '၉ လ', text: 'အကူအညီမပါဘဲ ခါးမတ်မတ်ထိုင်နိုင်ခြင်း၊ လေးဖက်ထောက်သွားခြင်း၊ မေမေ/ဖေဖေ ခေါ်စပြုခြင်း' },
  { id: 'm_12m', age: '၁ နှစ်', text: 'ပရိဘောဂများကို ကိုင်၍ မတ်တပ်ရပ်နိုင်ခြင်း၊ လက်တွဲ၍ လမ်းလျှောက်နိုင်ခြင်း' },
  { id: 'm_18m', age: '၁ နှစ်ခွဲ', text: 'တစ်ယောက်တည်း လမ်းကောင်းကောင်းလျှောက်နိုင်ခြင်း၊ စကားလုံး ၅–၁၀ လုံးခန့် ပြောနိုင်ခြင်း' },
  { id: 'm_24m', age: '၂ နှစ်', text: 'ပြေးနိုင်ခြင်း၊ ဘောလုံးကန်နိုင်ခြင်း၊ စကားလုံး ၂ လုံးတွဲ (ဥပမာ - ရေသောက်မယ်) ပြောနိုင်ခြင်း' }
];

// WHO 2006 Child Growth Standards (median)
const WHO_WEIGHT_BOY = {
  0:3.3,1:4.5,2:5.6,3:6.4,4:7.0,5:7.5,6:7.9,7:8.3,8:8.6,9:8.9,
  10:9.2,11:9.4,12:9.6,15:10.3,18:10.9,21:11.5,24:12.2
};
const WHO_WEIGHT_GIRL = {
  0:3.2,1:4.2,2:5.1,3:5.8,4:6.4,5:6.9,6:7.3,7:7.6,8:7.9,9:8.2,
  10:8.5,11:8.7,12:8.9,15:9.6,18:10.2,21:10.9,24:11.5
};
const WHO_LENGTH_BOY = { 0:49.9,2:58.4,4:63.9,6:67.6,9:72.0,12:75.7,18:82.3,24:87.8 };
const WHO_LENGTH_GIRL = { 0:49.1,2:57.1,4:62.1,6:65.7,9:70.1,12:74.0,18:80.7,24:86.4 };
const WHO_HEAD_BOY = { 0:34.5,2:39.1,4:41.6,6:43.3,9:45.0,12:46.1,18:47.4,24:48.3 };
const WHO_HEAD_GIRL = { 0:33.9,2:38.3,4:40.7,6:42.2,9:43.8,12:44.9,18:46.2,24:47.2 };

// ===== Store & Settings =====
let store = JSON.parse(localStorage.getItem('babycare_mm_store')) || {
  activeChildId: null,
  children: [],
  settings: { dark: false, weightUnit: 'kg', lengthUnit: 'cm', notifications: false }
};
if (!store.settings) store.settings = { dark: false, weightUnit: 'kg', lengthUnit: 'cm', notifications: false };

function saveStore() {
  localStorage.setItem('babycare_mm_store', JSON.stringify(store));
}

function applySettingsUI() {
  const s = store.settings;
  document.body.classList.toggle('dark', !!s.dark);
  const darkToggle = document.getElementById('darkToggle');
  if (darkToggle) darkToggle.checked = !!s.dark;
  const notifToggle = document.getElementById('notifToggle');
  if (notifToggle) notifToggle.checked = !!s.notifications;

  document.getElementById('unitKg')?.classList.toggle('active', s.weightUnit === 'kg');
  document.getElementById('unitLb')?.classList.toggle('active', s.weightUnit === 'lb');
  document.getElementById('unitCm')?.classList.toggle('active', s.lengthUnit === 'cm');
  document.getElementById('unitIn')?.classList.toggle('active', s.lengthUnit === 'in');

  const wLabel = s.weightUnit === 'lb' ? 'ကိုယ်အလေးချိန် (lb)' : 'ကိုယ်အလေးချိန် (kg)';
  const hLabel = s.lengthUnit === 'in' ? 'အရပ်အမြင့် (in)' : 'အရပ်အမြင့် (cm)';
  const hdLabel = s.lengthUnit === 'in' ? 'ဦးခေါင်းလုံးပတ် (in)' : 'ဦးခေါင်းလုံးပတ် (cm)';
  const elW = document.getElementById('lblWeight');
  const elH = document.getElementById('lblHeight');
  const elHd = document.getElementById('lblHead');
  if (elW) elW.textContent = wLabel;
  if (elH) elH.textContent = hLabel;
  if (elHd) elHd.textContent = hdLabel;
}

// Unit helpers (internal storage always in kg / cm)
function toDisplayWeight(kg) {
  if (kg == null) return '';
  return store.settings.weightUnit === 'lb' ? +(kg * 2.20462).toFixed(2) : +kg.toFixed(2);
}
function fromInputWeight(val) {
  if (!val && val !== 0) return null;
  const n = parseFloat(val);
  if (isNaN(n)) return null;
  return store.settings.weightUnit === 'lb' ? +(n / 2.20462).toFixed(3) : n;
}
function toDisplayLength(cm) {
  if (cm == null) return '';
  return store.settings.lengthUnit === 'in' ? +(cm / 2.54).toFixed(1) : +cm.toFixed(1);
}
function fromInputLength(val) {
  if (!val && val !== 0) return null;
  const n = parseFloat(val);
  if (isNaN(n)) return null;
  return store.settings.lengthUnit === 'in' ? +(n * 2.54).toFixed(2) : n;
}
function formatWeight(kg) {
  if (kg == null) return '-';
  return store.settings.weightUnit === 'lb'
    ? `${toDisplayWeight(kg)} lb`
    : `${(+kg).toFixed(2)} kg`;
}
function formatLength(cm) {
  if (cm == null) return '-';
  return store.settings.lengthUnit === 'in'
    ? `${toDisplayLength(cm)} in`
    : `${(+cm).toFixed(1)} cm`;
}

// ===== Init =====
function init() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  applySettingsUI();

  const today = new Date().toISOString().split('T')[0];
  const nowLocal = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  const gDate = document.getElementById('gDate');
  const mDate = document.getElementById('mDate');
  const dTime = document.getElementById('dTime');
  const hTime = document.getElementById('hTime');
  if (gDate) gDate.value = today;
  if (mDate) mDate.value = today;
  if (dTime) dTime.value = nowLocal;
  if (hTime) hTime.value = nowLocal;

  if (store.children.length === 0) {
    openChildModal(true);
  } else {
    if (!store.activeChildId) store.activeChildId = store.children[0].id;
    renderAll();
    checkVaccineReminders();
  }
  onDailyTypeChange();
}

function getActiveChild() {
  return store.children.find(c => c.id === store.activeChildId);
}

function calculateAgeText(dobStr) {
  const dob = new Date(dobStr);
  const now = new Date();
  let months = (now.getFullYear() - dob.getFullYear()) * 12 + (now.getMonth() - dob.getMonth());
  let days = now.getDate() - dob.getDate();
  if (days < 0) { months--; days += 30; }
  if (months < 0) return 'မမွေးဖွားသေးပါ';
  const years = Math.floor(months / 12);
  const remMonths = months % 12;
  if (years > 0) return `${years} နှစ် ${remMonths} လ (${days} ရက်)`;
  return `${remMonths} လ နှင့် ${days} ရက်`;
}

function getAgeInMonths(dobStr, targetDateStr = null) {
  const dob = new Date(dobStr);
  const target = targetDateStr ? new Date(targetDateStr) : new Date();
  const diffDays = (target - dob) / (1000 * 60 * 60 * 24);
  return Math.max(0, +(diffDays / 30.4375).toFixed(1));
}

function addMonthsToDate(dobStr, months) {
  const d = new Date(dobStr);
  d.setMonth(d.getMonth() + months);
  return d.toISOString().split('T')[0];
}

// ===== Child Management =====
function openChildModal(isFirst = false) {
  document.getElementById('editChildId').value = '';
  document.getElementById('modalTitle').innerText = isFirst ? '👶 ပထမဆုံး ကလေးအချက်အလက် ထည့်သွင်းပါ' : '👶 ကလေးအသစ် ထည့်သွင်းရန်';
  document.getElementById('cName').value = '';
  document.getElementById('cDob').value = new Date().toISOString().split('T')[0];
  document.getElementById('cGender').value = 'boy';
  document.getElementById('cBlood').value = 'မသိရသေး';
  document.getElementById('cBirthWeight').value = '';
  document.getElementById('cAllergy').value = '';
  document.getElementById('deleteChildBtn').style.display = 'none';
  document.getElementById('childModal').classList.add('open');
}

function editCurrentChild() {
  const child = getActiveChild();
  if (!child) return;
  document.getElementById('editChildId').value = child.id;
  document.getElementById('modalTitle').innerText = '✏️ ကလေးအချက်အလက် ပြင်ဆင်ရန်';
  document.getElementById('cName').value = child.name;
  document.getElementById('cDob').value = child.dob;
  document.getElementById('cGender').value = child.gender;
  document.getElementById('cBlood').value = child.blood;
  document.getElementById('cBirthWeight').value = child.birthWeight || '';
  document.getElementById('cAllergy').value = child.allergy || '';
  document.getElementById('deleteChildBtn').style.display = store.children.length > 1 ? 'block' : 'none';
  document.getElementById('childModal').classList.add('open');
}

function closeChildModal() {
  if (store.children.length === 0) {
    alert('ကျေးဇူးပြု၍ ကလေးအမည်နှင့် မွေးသက္ကရာဇ်ကို ဦးစွာထည့်သွင်းပါ။');
    return;
  }
  document.getElementById('childModal').classList.remove('open');
}

function saveChild() {
  const name = document.getElementById('cName').value.trim();
  const dob = document.getElementById('cDob').value;
  if (!name || !dob) {
    alert('ကလေးအမည်နှင့် မွေးသက္ကရာဇ် မဖြစ်မနေ ဖြည့်စွက်ပါ။');
    return;
  }
  if (new Date(dob) > new Date()) {
    alert('မွေးသက္ကရာဇ်သည် အနာဂတ်ရက် မဖြစ်ရပါ။');
    return;
  }
  const editId = document.getElementById('editChildId').value;
  const gender = document.getElementById('cGender').value;
  const blood = document.getElementById('cBlood').value;
  const birthWeight = parseFloat(document.getElementById('cBirthWeight').value) || null;
  const allergy = document.getElementById('cAllergy').value.trim() || 'မရှိပါ';

  if (editId) {
    const child = store.children.find(c => c.id === editId);
    Object.assign(child, { name, dob, gender, blood, birthWeight, allergy });
  } else {
    const newChild = {
      id: 'c_' + Date.now(),
      name, dob, gender, blood, birthWeight, allergy,
      vaccinesDone: {},
      growthLogs: birthWeight ? [{ id: 'g_birth', date: dob, weight: birthWeight, height: null, head: null }] : [],
      dailyLogs: [],
      milestonesDone: {},
      memoryNotes: [],
      healthLogs: []
    };
    store.children.push(newChild);
    store.activeChildId = newChild.id;
  }
  saveStore();
  document.getElementById('childModal').classList.remove('open');
  renderAll();
  checkVaccineReminders();
}

function deleteCurrentChild() {
  if (!confirm('ဤကလေး၏ မှတ်တမ်းအားလုံးကို ဖျက်ပစ်ရန် သေချာပါသလား?')) return;
  store.children = store.children.filter(c => c.id !== store.activeChildId);
  store.activeChildId = store.children[0]?.id || null;
  saveStore();
  document.getElementById('childModal').classList.remove('open');
  if (store.children.length === 0) openChildModal(true);
  else renderAll();
}

function switchChild() {
  store.activeChildId = document.getElementById('childSelect').value;
  saveStore();
  renderAll();
  checkVaccineReminders();
}

function switchTab(tabName, btn) {
  document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tabName).classList.add('active');
  btn.classList.add('active');
  if (tabName === 'growth') renderGrowth();
  if (tabName === 'health') updateDoseHint();
}

// ===== Render All =====
function renderAll() {
  applySettingsUI();
  const select = document.getElementById('childSelect');
  select.innerHTML = store.children.map(c =>
    `<option value="${c.id}" ${c.id === store.activeChildId ? 'selected' : ''}>${c.gender === 'boy' ? '👦' : '👧'} ${c.name}</option>`
  ).join('');

  const child = getActiveChild();
  if (!child) return;

  const nextVac = MYANMAR_VACCINES.find(v => !child.vaccinesDone[v.id]);
  const nextVacText = nextVac
    ? `${nextVac.ageLabel} (${addMonthsToDate(child.dob, nextVac.ageMonths)})`
    : 'ကာကွယ်ဆေးအားလုံး ထိုးပြီးပါပြီ ✅';

  document.getElementById('profileSummaryCard').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
      <div>
        <div style="font-size:1.15rem; font-weight:700;">${child.gender === 'boy' ? '👦' : '👧'} ${child.name}</div>
        <div style="font-size:0.85rem; color:var(--muted);">အသက် - ${calculateAgeText(child.dob)} | မွေးနေ့ - ${child.dob}</div>
      </div>
      <span class="badge badge-info">သွေး: ${child.blood}</span>
    </div>
    <div style="font-size:0.83rem; background:var(--bg); padding:8px 10px; border-radius:8px; border:1px solid var(--border);">
      <div><strong>💉 နောက်ထိုးရမည့် ကာကွယ်ဆေး:</strong> <span style="color:var(--primary); font-weight:700;">${nextVacText}</span></div>
      <div style="margin-top:3px;"><strong>⚠️ ဓာတ်မတည့်မှု:</strong> ${child.allergy}</div>
    </div>
  `;

  renderVaccines();
  renderGrowth();
  renderDaily();
  renderMilestones();
  renderHealth();
  updateDoseHint();
}

// ===== 1. Vaccines =====
function renderVaccines() {
  const child = getActiveChild();
  let doneCount = 0;
  const html = MYANMAR_VACCINES.map(v => {
    const isDone = !!child.vaccinesDone[v.id];
    if (isDone) doneCount++;
    const dueDate = addMonthsToDate(child.dob, v.ageMonths);
    const isOverdue = !isDone && new Date(dueDate) < new Date();
    const isSoon = !isDone && !isOverdue && (new Date(dueDate) - new Date()) / (1000*60*60*24) <= 14;
    return `
      <div class="list-item">
        <div style="display:flex; gap:10px; align-items:flex-start; flex:1;">
          <input type="checkbox" class="check-box" ${isDone ? 'checked' : ''} onchange="toggleVaccine('${v.id}')" />
          <div>
            <div style="font-weight:700; font-size:0.9rem;">${v.ageLabel}</div>
            <div style="font-size:0.82rem; color:var(--muted);">${v.name}</div>
            <div style="font-size:0.8rem; margin-top:2px;">
              ${isDone
                ? `<span class="badge badge-success">✅ ထိုးပြီး ${child.vaccinesDone[v.id]}</span>`
                : isOverdue
                  ? `<span class="badge badge-danger">⏰ ကျော်လွန် - ${dueDate}</span>`
                  : isSoon
                    ? `<span class="badge badge-warning">📅 မကြာမီ - ${dueDate}</span>`
                    : `<span class="badge badge-info">📅 ${dueDate}</span>`}
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
  document.getElementById('vaccineList').innerHTML = html;
  document.getElementById('vacProgressBadge').textContent = `${doneCount}/${MYANMAR_VACCINES.length}`;
}

function toggleVaccine(vacId) {
  const child = getActiveChild();
  if (child.vaccinesDone[vacId]) delete child.vaccinesDone[vacId];
  else child.vaccinesDone[vacId] = new Date().toISOString().split('T')[0];
  saveStore();
  renderAll();
  checkVaccineReminders();
}

function checkVaccineReminders() {
  const banner = document.getElementById('reminderBanner');
  if (!banner) return;
  const child = getActiveChild();
  if (!child) { banner.innerHTML = ''; return; }

  const dueSoon = MYANMAR_VACCINES.filter(v => {
    if (child.vaccinesDone[v.id]) return false;
    const due = new Date(addMonthsToDate(child.dob, v.ageMonths));
    const diff = (due - new Date()) / (1000 * 60 * 60 * 24);
    return diff <= 14;
  });

  if (dueSoon.length === 0) {
    banner.innerHTML = '';
    return;
  }
  const items = dueSoon.map(v => {
    const due = addMonthsToDate(child.dob, v.ageMonths);
    const overdue = new Date(due) < new Date();
    return `${overdue ? '⚠️ ကျော်လွန်' : '📅'} ${v.ageLabel} (${due})`;
  }).join(' · ');
  banner.innerHTML = `<div class="reminder-banner"><strong>ကာကွယ်ဆေး သတိပေးချက်:</strong> ${items}</div>`;

  if (store.settings.notifications && 'Notification' in window && Notification.permission === 'granted') {
    // Browser notification is best-effort; we already show in-app banner
  }
}

// ===== 2. Growth =====
function addGrowth() {
  const child = getActiveChild();
  const date = document.getElementById('gDate').value;
  const weight = fromInputWeight(document.getElementById('gWeight').value);
  const height = fromInputLength(document.getElementById('gHeight').value);
  const head = fromInputLength(document.getElementById('gHead').value);

  if (!date || weight == null) {
    alert('ရက်စွဲနှင့် ကိုယ်အလေးချိန်ကို ထည့်သွင်းပါ။');
    return;
  }
  if (weight <= 0 || weight > 40) {
    alert('ကိုယ်အလေးချိန် တန်ဖိုး မမှန်ကန်ပါ။ စစ်ဆေးပါ။');
    return;
  }
  child.growthLogs.push({ id: 'g_' + Date.now(), date, weight, height, head });
  child.growthLogs.sort((a, b) => new Date(a.date) - new Date(b.date));
  saveStore();
  document.getElementById('gWeight').value = '';
  document.getElementById('gHeight').value = '';
  document.getElementById('gHead').value = '';
  renderGrowth();
  updateDoseHint();
}

function deleteGrowth(id) {
  const child = getActiveChild();
  child.growthLogs = child.growthLogs.filter(g => g.id !== id);
  saveStore();
  renderGrowth();
  updateDoseHint();
}

function getClosestRef(table, ageM) {
  const keys = Object.keys(table).map(Number).sort((a, b) => a - b);
  let closest = keys[0], minDiff = Math.abs(ageM - closest);
  for (const k of keys) {
    const d = Math.abs(ageM - k);
    if (d < minDiff) { minDiff = d; closest = k; }
  }
  return { age: closest, value: table[closest] };
}

function evaluateWHO(child, latestLog) {
  if (!latestLog) {
    return `<div class="empty-state"><div class="icon">📏</div><p>WHO စံနှုန်းစစ်ဆေးရန် ကိုယ်အလေးချိန် ထည့်သွင်းပါ</p></div>`;
  }
  const ageM = getAgeInMonths(child.dob, latestLog.date);
  const isBoy = child.gender === 'boy';
  const wRef = getClosestRef(isBoy ? WHO_WEIGHT_BOY : WHO_WEIGHT_GIRL, ageM);
  const expected = wRef.value;
  const low = expected * 0.80;
  const high = expected * 1.25;

  let statusHtml = '';
  if (latestLog.weight < low) {
    statusHtml = `<span class="badge badge-danger">⚠️ ကိုယ်အလေးချိန် နည်းနေသည် (WHO -2SD အနီး/အောက်)</span>`;
  } else if (latestLog.weight > high) {
    statusHtml = `<span class="badge badge-warning">⚠️ ကိုယ်အလေးချိန် များနေသည် (WHO +2SD အနီး/အထက်)</span>`;
  } else {
    statusHtml = `<span class="badge badge-success">✅ ပုံမှန်ကြီးထွားမှုရှိသည် (WHO စံနှုန်းအတွင်း)</span>`;
  }

  let extra = '';
  if (latestLog.height) {
    const hRef = getClosestRef(isBoy ? WHO_LENGTH_BOY : WHO_LENGTH_GIRL, ageM);
    extra += `<div style="margin-top:4px;">အရပ်: <strong>${formatLength(latestLog.height)}</strong> (WHO ပျမ်းမျှ ~${formatLength(hRef.value)} @ ${hRef.age} လ)</div>`;
  }
  if (latestLog.head) {
    const hdRef = getClosestRef(isBoy ? WHO_HEAD_BOY : WHO_HEAD_GIRL, ageM);
    extra += `<div style="margin-top:4px;">ဦးခေါင်းလုံးပတ်: <strong>${formatLength(latestLog.head)}</strong> (WHO ပျမ်းမျှ ~${formatLength(hdRef.value)} @ ${hdRef.age} လ)</div>`;
  }

  return `
    <div style="background:var(--bg); padding:10px; border-radius:10px; font-size:0.85rem;">
      <div>${statusHtml}</div>
      <div style="margin-top:5px;">နောက်ဆုံးတိုင်းတာချက် (${latestLog.date}) — အသက် ~${ageM.toFixed(1)} လ</div>
      <div>ကိုယ်အလေးချိန်: <strong>${formatWeight(latestLog.weight)}</strong> | WHO ပျမ်းမျှ (${wRef.age} လ): <strong>${formatWeight(expected)}</strong></div>
      ${extra}
      <div style="margin-top:6px; font-size:0.78rem; color:var(--muted);">မှတ်ချက်: အကြမ်းဖျင်း အကဲဖြတ်ချက်သာဖြစ်ပြီး ဆရာဝန်နှင့် တိုင်ပင်ရန် အကြံပြုပါသည်။</div>
    </div>`;
}

function renderGrowth() {
  const child = getActiveChild();
  const logs = child.growthLogs || [];
  const latest = logs[logs.length - 1];
  document.getElementById('whoAssessment').innerHTML = evaluateWHO(child, latest);

  document.getElementById('growthList').innerHTML = logs.length === 0
    ? `<div class="empty-state"><div class="icon">📊</div><p>တိုင်းတာမှု မှတ်တမ်း မရှိသေးပါ</p></div>`
    : logs.slice().reverse().map(g => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.9rem;">📅 ${g.date} (အသက် ${getAgeInMonths(child.dob, g.date)} လ)</div>
          <div style="font-size:0.85rem;">
            ⚖️ ${formatWeight(g.weight)}
            ${g.height ? ` | 📏 ${formatLength(g.height)}` : ''}
            ${g.head ? ` | 🗣️ ${formatLength(g.head)}` : ''}
          </div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteGrowth('${g.id}')">ဖျက်</button>
      </div>`).join('');

  drawGrowthCanvas(logs, child);
}

function drawGrowthCanvas(logs, child) {
  const canvas = document.getElementById('growthChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const isDark = document.body.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const axisColor = isDark ? '#475569' : '#cbd5e1';
  const lineColor = isDark ? '#38bdf8' : '#0284c7';
  const pointColor = '#ec4899';
  const refColor = isDark ? '#334155' : '#e2e8f0';

  if (logs.length === 0) {
    ctx.fillStyle = textColor;
    ctx.font = '13px sans-serif';
    ctx.fillText('ဂရပ်ပြသရန် ကိုယ်အလေးချိန် မှတ်တမ်းထည့်ပါ', 60, H / 2);
    return;
  }

  const pad = 36;
  const w = W - pad * 2;
  const h = H - pad * 2;
  const weights = logs.map(l => l.weight);
  const minW = Math.max(0, Math.floor(Math.min(...weights) - 1.5));
  const maxW = Math.ceil(Math.max(...weights) + 1.5);

  // Axes
  ctx.strokeStyle = axisColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad, pad);
  ctx.lineTo(pad, pad + h);
  ctx.lineTo(pad + w, pad + h);
  ctx.stroke();

  // WHO median reference (simple line across age range of logs)
  if (child && logs.length >= 1) {
    const isBoy = child.gender === 'boy';
    const table = isBoy ? WHO_WEIGHT_BOY : WHO_WEIGHT_GIRL;
    ctx.strokeStyle = refColor;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    logs.forEach((l, i) => {
      const ageM = getAgeInMonths(child.dob, l.date);
      const ref = getClosestRef(table, ageM).value;
      const x = pad + (logs.length === 1 ? w / 2 : (i / (logs.length - 1)) * w);
      const y = pad + h - ((ref - minW) / (maxW - minW || 1)) * h;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Child weight line
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  logs.forEach((l, i) => {
    const x = pad + (logs.length === 1 ? w / 2 : (i / (logs.length - 1)) * w);
    const y = pad + h - ((l.weight - minW) / (maxW - minW || 1)) * h;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Points
  logs.forEach((l, i) => {
    const x = pad + (logs.length === 1 ? w / 2 : (i / (logs.length - 1)) * w);
    const y = pad + h - ((l.weight - minW) / (maxW - minW || 1)) * h;
    ctx.fillStyle = pointColor;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#f1f5f9' : '#1e293b';
    ctx.font = '11px sans-serif';
    ctx.fillText(formatWeight(l.weight).replace(' ', ''), x - 16, y - 8);
  });
}

// ===== 3. Daily Care =====
function onDailyTypeChange() {
  const type = document.getElementById('dType')?.value;
  const sideGroup = document.getElementById('breastSideGroup');
  const detailLabel = document.getElementById('dDetailLabel');
  if (!sideGroup) return;
  if (type === 'မိခင်နို့တိုက်') {
    sideGroup.style.display = 'block';
    if (detailLabel) detailLabel.textContent = 'ကြာချိန် (မိနစ်)';
  } else {
    sideGroup.style.display = 'none';
    if (detailLabel) {
      if (type === 'နို့ဘူးတိုက်') detailLabel.textContent = 'ပမာဏ (ml / oz)';
      else if (type === 'အိပ်ချိန်') detailLabel.textContent = 'ကြာချိန် (နာရီ / မိနစ်)';
      else if (type === 'ဆီး/ဝမ်း') detailLabel.textContent = 'အရောင် / အကြိမ် / မှတ်ချက်';
      else detailLabel.textContent = 'အသေးစိတ်';
    }
  }
}

function addDailyLog() {
  const child = getActiveChild();
  const type = document.getElementById('dType').value;
  const time = document.getElementById('dTime').value.replace('T', ' ');
  let detail = document.getElementById('dDetail').value.trim();
  const side = document.getElementById('dSide')?.value || '';
  if (!time) {
    alert('အချိန်ကို ရွေးချယ်ပါ။');
    return;
  }
  if (type === 'မိခင်နို့တိုက်' && side) {
    detail = `${side} — ${detail || ''}`.trim();
  }
  child.dailyLogs.unshift({ id: 'd_' + Date.now(), type, time, detail });
  saveStore();
  document.getElementById('dDetail').value = '';
  renderDaily();
}

function deleteDaily(id) {
  const child = getActiveChild();
  child.dailyLogs = child.dailyLogs.filter(d => d.id !== id);
  saveStore();
  renderDaily();
}

function renderDaily() {
  const child = getActiveChild();
  const logs = child.dailyLogs || [];
  document.getElementById('dailyList').innerHTML = logs.length === 0
    ? `<div class="empty-state"><div class="icon">🍼</div><p>နေ့စဉ် မှတ်တမ်း မရှိသေးပါ</p></div>`
    : logs.map(d => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.9rem;">${d.type} · ${d.time}</div>
          <div style="font-size:0.85rem; color:var(--muted);">${d.detail || '-'}</div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteDaily('${d.id}')">ဖျက်</button>
      </div>`).join('');
}

// ===== 4. Milestones =====
function renderMilestones() {
  const child = getActiveChild();
  document.getElementById('milestoneList').innerHTML = MILESTONES_DATA.map(m => {
    const done = !!child.milestonesDone[m.id];
    return `
      <div class="list-item">
        <div style="display:flex; gap:10px; align-items:flex-start; flex:1;">
          <input type="checkbox" class="check-box" ${done ? 'checked' : ''} onchange="toggleMilestone('${m.id}')" />
          <div>
            <div style="font-weight:700;">${m.age}</div>
            <div style="font-size:0.85rem; color:var(--muted);">${m.text}</div>
          </div>
        </div>
      </div>`;
  }).join('');

  document.getElementById('memoryList').innerHTML = (child.memoryNotes || []).map(n => `
    <div class="list-item">
      <div><strong>✨ ${n.date}:</strong> ${n.note}</div>
      <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteMemory('${n.id}')">ဖျက်</button>
    </div>`).join('') || '';
}

function toggleMilestone(id) {
  const child = getActiveChild();
  if (child.milestonesDone[id]) delete child.milestonesDone[id];
  else child.milestonesDone[id] = true;
  saveStore();
  renderMilestones();
}

function addMemoryNote() {
  const child = getActiveChild();
  const date = document.getElementById('mDate').value;
  const note = document.getElementById('mNote').value.trim();
  if (!date || !note) {
    alert('နေ့စွဲနှင့် အကြောင်းအရာ ဖြည့်ပါ။');
    return;
  }
  child.memoryNotes = child.memoryNotes || [];
  child.memoryNotes.unshift({ id: 'mem_' + Date.now(), date, note });
  saveStore();
  document.getElementById('mNote').value = '';
  renderMilestones();
}

function deleteMemory(id) {
  const child = getActiveChild();
  child.memoryNotes = (child.memoryNotes || []).filter(n => n.id !== id);
  saveStore();
  renderMilestones();
}

// ===== 5. Health =====
function addHealthLog() {
  const child = getActiveChild();
  const time = document.getElementById('hTime').value.replace('T', ' ');
  let tempVal = parseFloat(document.getElementById('hTemp').value);
  const unit = (document.getElementById('hTempUnit') || { value: 'C' }).value;
  const med = document.getElementById('hMed').value.trim();
  if ((!tempVal && tempVal !== 0) && !med) {
    alert('ကိုယ်အပူချိန် သို့မဟုတ် ဆေးမှတ်တမ်း တစ်ခုခုဖြည့်ပါ။');
    return;
  }
  let tempF = null, tempC = null, displayTemp = null;
  if (!isNaN(tempVal)) {
    if (unit === 'C') {
      tempC = tempVal;
      tempF = +(tempVal * 9 / 5 + 32).toFixed(1);
      displayTemp = `${tempVal}°C (${tempF}°F)`;
    } else {
      tempF = tempVal;
      tempC = +((tempVal - 32) * 5 / 9).toFixed(1);
      displayTemp = `${tempVal}°F (${tempC}°C)`;
    }
  }
  child.healthLogs.unshift({ id: 'h_' + Date.now(), time, temp: tempF, tempC, unit, displayTemp, med });
  saveStore();
  document.getElementById('hTemp').value = '';
  document.getElementById('hMed').value = '';
  renderHealth();
}

function deleteHealth(id) {
  const child = getActiveChild();
  child.healthLogs = child.healthLogs.filter(h => h.id !== id);
  saveStore();
  renderHealth();
}

function renderHealth() {
  const child = getActiveChild();
  document.getElementById('healthList').innerHTML = (child.healthLogs || []).length === 0
    ? `<div class="empty-state"><div class="icon">🤒</div><p>နေမကောင်းမှတ်တမ်း မရှိသေးပါ</p></div>`
    : (child.healthLogs || []).map(h => {
      const highFever = (h.temp && parseFloat(h.temp) >= 100.4) || (h.tempC && parseFloat(h.tempC) >= 38.0);
      const tempShow = h.displayTemp || (h.temp ? `${h.temp}°F` : '');
      return `
        <div class="list-item">
          <div>
            <div style="font-weight:700; font-size:0.9rem;">
              🕒 ${h.time}
              ${tempShow ? `<span class="badge ${highFever ? 'badge-danger' : 'badge-warning'}">🌡️ ${tempShow}</span>` : ''}
            </div>
            <div style="font-size:0.86rem; margin-top:2px;">${h.med || '-'}</div>
          </div>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteHealth('${h.id}')">ဖျက်</button>
        </div>`;
    }).join('');
}

function updateDoseHint() {
  const el = document.getElementById('doseHint');
  if (!el) return;
  const child = getActiveChild();
  const logs = child?.growthLogs || [];
  const latest = logs[logs.length - 1];
  if (!latest || !latest.weight) {
    el.textContent = 'ကိုယ်အလေးချိန် မှတ်တမ်းထည့်ပါ';
    return;
  }
  const w = latest.weight;
  const low = (w * 10).toFixed(0);
  const high = (w * 15).toFixed(0);
  // Common syrup ~120mg/5ml → approx ml
  const mlLow = ((w * 10) / 120 * 5).toFixed(1);
  const mlHigh = ((w * 15) / 120 * 5).toFixed(1);
  el.innerHTML = `<strong>${formatWeight(w)}</strong> → ခန့်မှန်း ${low}–${high} mg (သို့မဟုတ် 120mg/5ml ဆေးရည် ${mlLow}–${mlHigh} ml) တစ်ကြိမ်`;
}

// ===== 6. PDF =====
function exportDoctorPDF() {
  const child = getActiveChild();
  if (!child) return;
  window.print();
}

// ===== Settings =====
function openSettings() {
  applySettingsUI();
  document.getElementById('settingsModal').classList.add('open');
}
function closeSettings() {
  document.getElementById('settingsModal').classList.remove('open');
}

function toggleDarkMode() {
  store.settings.dark = document.getElementById('darkToggle').checked;
  saveStore();
  applySettingsUI();
  renderGrowth(); // redraw chart colors
}

function setWeightUnit(unit) {
  store.settings.weightUnit = unit;
  saveStore();
  applySettingsUI();
  renderGrowth();
  updateDoseHint();
}
function setLengthUnit(unit) {
  store.settings.lengthUnit = unit;
  saveStore();
  applySettingsUI();
  renderGrowth();
}

function toggleNotifications() {
  const enabled = document.getElementById('notifToggle').checked;
  store.settings.notifications = enabled;
  saveStore();
  if (enabled && 'Notification' in window) {
    if (Notification.permission === 'default') {
      Notification.requestPermission().then(p => {
        if (p !== 'granted') {
          store.settings.notifications = false;
          saveStore();
          document.getElementById('notifToggle').checked = false;
          alert('Notification ခွင့်ပြုချက် မရပါ။ Browser setting မှ ခွင့်ပြုပေးပါ။');
        } else {
          checkVaccineReminders();
        }
      });
    }
  }
}

// ===== Backup =====
function exportBackup() {
  const data = JSON.stringify(store, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `babycare-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importBackup(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (!data.children || !Array.isArray(data.children)) {
        alert('ဖိုင်ပုံစံ မမှန်ကန်ပါ။');
        return;
      }
      if (!confirm('လက်ရှိ မှတ်တမ်းအားလုံးကို ဖိုင်မှ ဒေတာဖြင့် အစားထိုးမည်။ သေချာပါသလား?')) return;
      store = data;
      if (!store.settings) store.settings = { dark: false, weightUnit: 'kg', lengthUnit: 'cm', notifications: false };
      if (!store.activeChildId && store.children.length) store.activeChildId = store.children[0].id;
      saveStore();
      applySettingsUI();
      closeSettings();
      if (store.children.length === 0) openChildModal(true);
      else renderAll();
      alert('ဒေတာ ပြန်သွင်းပြီးပါပြီ။');
    } catch (err) {
      alert('ဖိုင် ဖတ်မရပါ။ JSON ဖိုင် ဟုတ်/မဟုတ် စစ်ဆေးပါ။');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

window.onload = init;
