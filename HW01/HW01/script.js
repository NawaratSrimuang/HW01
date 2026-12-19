// ===================== ปุ่มบนแถบเครื่องมือ =====================
const darkBtn = document.getElementById('darkBtn');
const barBtn = document.getElementById('barBtn');
const printBtn = document.getElementById('printBtn');
const bgLayer = document.getElementById('bgLayer');
const avatar = document.getElementById('avatar');
const hintBtn = document.getElementById('hintBtn');

hintBtn.addEventListener('click', () => {
  const on = document.body.classList.toggle('hints');
  hintBtn.textContent = on ? '✏️ ซ่อนไฮไลต์' : '✏️ ไฮไลต์จุดที่ต้องเติม';
});

darkBtn.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  darkBtn.textContent = isDark ? '☀️ โหมดกลางวัน' : '🌙 โหมดกลางคืน';
});

barBtn.addEventListener('click', () => {
  const on = document.body.classList.toggle('bars-on');
  barBtn.textContent = on ? '📊 ซ่อนระดับทักษะ' : '📊 แสดงระดับทักษะ';
});

printBtn.addEventListener('click', () => window.print());

// จิ้มน้องกระต่ายที่รูปโปรไฟล์ให้กระโดด
avatar.addEventListener('click', () => {
  avatar.classList.remove('jump');
  void avatar.offsetWidth;
  avatar.classList.add('jump');
});

// ===================== อีโมจิพื้นหลังที่จิ้มได้ =====================
const pool = ['🐰', '🥕', '🐇', '🌷', '🍀', '🥬', '🌼', '💚', '🐾', '💻', '⌨️', '✨'];
const spots = [
  { top: '8%',  left: '3%' },
  { top: '16%', right: '4%' },
  { top: '33%', left: '2%' },
  { top: '48%', right: '2%' },
  { top: '64%', left: '4%' },
  { top: '78%', right: '4%' },
  { top: '88%', left: '14%' },
  { top: '6%',  left: '50%' }
];

spots.forEach((pos, idx) => {
  const el = document.createElement('span');
  el.className = 'bg-emoji';
  el.textContent = pool[idx % pool.length];
  Object.assign(el.style, pos);
  el.style.animationDelay = `${(idx * 0.6).toFixed(2)}s`;

  el.addEventListener('click', (e) => {
    el.classList.remove('squish');
    void el.offsetWidth;
    el.classList.add('squish');

    const others = pool.filter(p => p !== el.textContent);
    el.textContent = others[Math.floor(Math.random() * others.length)];

    const sparks = ['✨', '🥕', '💚', '🌟'];
    for (let i = 0; i < 4; i++) {
      const sp = document.createElement('span');
      sp.className = 'spark';
      sp.textContent = sparks[(idx + i) % sparks.length];
      const angle = (Math.PI * 2 * i) / 4 + Math.random() * 0.5;
      const dist = 28 + Math.random() * 20;
      sp.style.left = `${e.clientX}px`;
      sp.style.top = `${e.clientY}px`;
      sp.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      sp.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 680);
    }
  });

  bgLayer.appendChild(el);
});

// ===================== แครอทโปรยปราย =====================
const dropItems = ['🥕', '🥕', '🌷', '🍀', '✨', '🐾'];
let activeDrops = 0;

function spawnDrop() {
  if (document.hidden || activeDrops >= 9) return;
  activeDrops++;

  const d = document.createElement('span');
  d.className = 'drop';
  d.textContent = dropItems[Math.floor(Math.random() * dropItems.length)];
  d.style.left = `${Math.random() * 96}%`;
  d.style.fontSize = `${14 + Math.random() * 12}px`;
  const duration = 6 + Math.random() * 4;
  d.style.animationDuration = `${duration}s`;
  document.body.appendChild(d);

  setTimeout(() => { d.remove(); activeDrops--; }, duration * 1000 + 100);
}
setTimeout(spawnDrop, 400);
setTimeout(spawnDrop, 1400);
setInterval(spawnDrop, 1400);

// ===================== ฟอร์มติดต่อ =====================
const form = document.getElementById('contactForm');
const fields = {
  name:    { input: document.getElementById('contactName'),    err: document.getElementById('errName') },
  email:   { input: document.getElementById('contactEmail'),   err: document.getElementById('errEmail') },
  topic:   { input: document.getElementById('contactTopic'),   err: document.getElementById('errTopic') },
  message: { input: document.getElementById('contactMessage'), err: document.getElementById('errMessage') }
};
const msgCount = document.getElementById('msgCount');
const sentList = document.getElementById('sentList');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(key, text) {
  const { input, err } = fields[key];
  err.textContent = text;
  err.classList.add('show');
  input.classList.add('invalid');
}

function clearField(key) {
  const { input, err } = fields[key];
  err.classList.remove('show');
  input.classList.remove('invalid');
}

function clearAll() {
  Object.keys(fields).forEach(clearField);
}

// ตรวจสอบทุกช่อง แสดง error ทุกช่องที่ยังไม่ผ่านพร้อมกัน
function validateForm() {
  clearAll();
  let firstBad = null;
  const fail = (key, text) => { setError(key, text); if (!firstBad) firstBad = fields[key].input; };

  const name = fields.name.input.value.trim();
  const email = fields.email.input.value.trim();
  const topic = fields.topic.input.value;
  const message = fields.message.input.value.trim();

  if (name === '') fail('name', 'กรุณากรอกชื่อ');
  if (email === '') fail('email', 'กรุณากรอกอีเมล');
  else if (!emailPattern.test(email)) fail('email', 'รูปแบบอีเมลไม่ถูกต้อง เช่น example@email.com');
  if (topic === '') fail('topic', 'กรุณาเลือกหัวข้อ');
  if (message === '') fail('message', 'กรุณากรอกข้อความ');

  if (firstBad) { firstBad.focus(); return null; }
  return { name, email, topic, message };
}

function addSent(data) {
  const empty = sentList.querySelector('.sent-empty');
  if (empty) empty.remove();

  const item = document.createElement('div');
  item.className = 'sent-item';

  const head = document.createElement('div');
  head.className = 'sent-head';
  const who = document.createElement('span');
  who.textContent = `${data.name} (${data.email})`;
  const topic = document.createElement('span');
  topic.className = 'sent-topic';
  topic.textContent = data.topic;
  head.append(who, topic);

  const msg = document.createElement('div');
  msg.className = 'sent-msg';
  msg.textContent = data.message;

  item.append(head, msg);
  sentList.prepend(item);
}

function updateCount() {
  msgCount.textContent = fields.message.input.value.length;
}

// พิมพ์แล้วเอา error ของช่องนั้นออกทันที
Object.keys(fields).forEach(key => {
  const evt = key === 'topic' ? 'change' : 'input';
  fields[key].input.addEventListener(evt, () => clearField(key));
});
fields.message.input.addEventListener('input', updateCount);

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = validateForm();
  if (!data) return;

  alert(`🐰 ส่งข้อความเสร็จสิ้น!\n\nขอบคุณคุณ ${data.name} ที่ติดต่อเข้ามาในหัวข้อ "${data.topic}" นะคะ`);

  addSent(data);
  form.reset();
  updateCount();
});

document.getElementById('resetBtn').addEventListener('click', () => {
  clearAll();
  setTimeout(updateCount, 0);
});
