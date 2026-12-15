/* Fakka assistant - a rule-based chat widget. No API, no network, no dependencies.
   Everything it says comes from the Fakka plan; it never claims the app is live. */
(function () {
  'use strict';

  var EMAIL = 'ahmedgharip2004@gmail.com';
  var MAILTO = 'mailto:' + EMAIL + '?subject=Fakka%20question';

  var INTENTS = [
    { id: 'live', keys: ['is it live', 'live now', 'app store', 'play store', 'download', 'install', 'available', 'release', 'launch date', 'when can i use', 'real app', 'working app', 'is it real', 'beta', 'launch', 'when does it', 'coming out', 'not live'],
      a: 'Not yet, and I will not pretend otherwise: Fakka is a <strong>student concept</strong> for a university Digital Marketing course. There is no app to download and no money service running. This page and the social page are the campaign work built around the idea.' },
    { id: 'price', keys: ['how much', 'price', 'cost', 'costs', 'pricing', 'free', 'subscription', 'pay', 'fees', 'fee', 'expensive'],
      a: 'There is no price, because nothing is for sale. Fakka is a student concept, so the project models the market, the audience and the campaign, not a price list. If you meant the campaign spend, that is a simulated <strong>EGP 60,000</strong> over four weeks.' },
    { id: 'link', keys: ['vodafone cash', 'link', 'connect', 'bank', 'instapay', 'wallet', 'account', 'otp', 'sync'],
      a: 'In the design you connect in three steps: pick <strong>Vodafone Cash</strong>, InstaPay or a bank, confirm the wallet number, and Fakka reads the transactions that come in. A bank account is optional, which is the point: 43% of young Egyptians are outside the banking system but most of them already have a wallet.\n\nThe wallet link is the product\'s proof. Without it there is nothing to sort.' },
    { id: 'split', keys: ['split', 'bill', 'share', 'friends', 'receipt', 'divide', 'owe'],
      a: 'Take the bill, pick the friends, and Fakka asks each one for their share. A <strong>320 EGP</strong> coffee bill for four becomes <strong>80 EGP each</strong>, and the shares go out as payment requests instead of a group-chat argument.' },
    { id: 'sort', keys: ['sort', 'categor', 'category', 'classify', 'track', 'transaction', 'spending', 'spent'],
      a: 'Every transaction lands in a category on its own: food, transport, bills, coffee. You never type a category, and the amount is counted against the month the moment it arrives.' },
    { id: 'left', keys: ['left', 'month end', 'end of the month', 'remaining', 'how many days', 'balance', 'today'],
      a: 'One number, every morning: <strong>what is left</strong>, how many days are left in the month, and what you can spend today. That single line is the promise the whole brand is built on.' },
    { id: 'transfer', keys: ['transfer', 'send money', 'send', 'instant', 'payment'],
      a: 'Money moves over InstaPay or Vodafone Cash inside the app, in a second, without leaving Fakka. In the concept it is a layer on top of the rails that already exist, not a new bank.' },
    { id: 'privacy', keys: ['privacy', 'safe', 'data', 'security', 'secure', 'bank rules', 'legal', 'regulat'],
      a: 'Nothing on this page touches a real account. No real customer data is used anywhere in the project and every figure is a simulation. A real version would sit under Central Bank of Egypt rules and the data protection law (Law 151 of 2020); the report covers both in the legal section.' },
    { id: 'kpi', keys: ['kpi', 'campaign', 'results', 'numbers', 'budget', 'success', 'measure', 'target', 'roi'],
      a: 'The plan measures seven KPIs, and activation is the north star, not installs. On the simulated budget of EGP 60,000: <strong>726K impressions</strong>, <strong>10,149 clicks</strong>, <strong>2,718 installs</strong> and <strong>1,196 activated users</strong>. All of it is simulated and labelled that way.' },
    { id: 'posts', keys: ['post', 'social', 'instagram', 'tiktok', 'reel', 'calendar', 'content', 'page'],
      a: 'The campaign is six posts, two reels and a two-week calendar on a 40/25/20/15 pillar split. They are prepared and never published, which is what the brief asked for. You can see them on the <a href="social.html">social page</a>.' },
    { id: 'who', keys: ['who made', 'who built', 'who is behind', 'contact', 'email', 'ahmed', 'team', 'university', 'student'],
      a: 'Fakka is a Digital Marketing course project by <strong>Ahmed Amir</strong> at the Egyptian Russian University, December 2026. Email: <a href="' + MAILTO + '">' + EMAIL + '</a>.' },
    { id: 'what', keys: ['what is fakka', 'what is it', 'what does it do', 'what does fakka', 'what can it do', 'about', 'explain', 'tell me', 'idea', 'app', 'product', 'why do i need'],
      a: 'Fakka is a personal money app for Egyptians aged <strong>18 to 30</strong>. It links Vodafone Cash or your bank, sorts every transaction on its own, and tells you what is left until the end of the month. The promise in one line: your money, all month long.' },
    { id: 'arabic', keys: ['arabic', 'egyptian', 'language', 'translat', 'english or'],
      a: 'Arabic first: the interface, the notifications and the content are written in Egyptian Arabic, not translated into it. The report argues that this is part of the differentiation, not a localisation afterthought.' },
    { id: 'hi', keys: ['hi', 'hello', 'hey', 'salam', 'good morning', 'good evening'],
      a: 'Hi. Ask me anything about Fakka: what it is, how the wallet link works, the bill split, the campaign numbers, or whether it is live.' },
    { id: 'thanks', keys: ['thanks', 'thank you', 'shukran', 'bye', 'goodbye'],
      a: 'Any time. If you want the full plan, email <a href="' + MAILTO + '">' + EMAIL + '</a>.' }
  ];

  var FALLBACK = 'I do not have a scripted answer for that one. Email Ahmed at <a href="' + MAILTO + '">' + EMAIL + '</a> and he will answer.\n\nI can explain what Fakka is, the wallet link, the bill split, the campaign numbers, the price, or whether it is live.';

  var CHIPS = ['What is Fakka?', 'How do I link Vodafone Cash?', 'How does bill split work?', 'Is it live?'];

  function norm(s) {
    return ' ' + String(s).toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  }

  function phraseRe(k) {
    var esc = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').split(' ').join('\\s+');
    return new RegExp('\\b' + esc + '(?:s|es|ed|ing)?\\b', 'i');
  }

  var COMPILED = INTENTS.map(function (it) {
    return { id: it.id, a: it.a, res: it.keys.map(function (k) { return { k: k, re: phraseRe(k) }; }) };
  });

  function answer(text) {
    var t = norm(text), best = null, bestScore = 0;
    for (var i = 0; i < COMPILED.length; i++) {
      var it = COMPILED[i], score = 0;
      for (var j = 0; j < it.res.length; j++) {
        if (it.res[j].re.test(t)) score += it.res[j].k.split(' ').length * 2 + 1;
      }
      if (score > bestScore) { bestScore = score; best = it; }
    }
    return bestScore >= 3 ? best.a : FALLBACK;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { answer: answer, INTENTS: INTENTS, FALLBACK: FALLBACK, norm: norm };
  }

  if (typeof document === 'undefined') return;

  /* --- widget --- */
  var root = document.getElementById('fk-chat');
  if (!root) return;
  var panel = root.querySelector('.fk-panel');
  var log = root.querySelector('.fk-log');
  var form = root.querySelector('.fk-form');
  var input = root.querySelector('.fk-form input');
  var chips = root.querySelector('.fk-chips');
  var fab = root.querySelector('.fk-fab');
  var closeBtn = root.querySelector('.fk-close');
  var started = false;

  function add(cls, html) {
    var d = document.createElement('div');
    d.className = 'fk-msg ' + cls;
    d.innerHTML = html;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function user(text) {
    var d = document.createElement('div');
    d.className = 'fk-msg fk-user';
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
  }

  function typing() {
    var d = document.createElement('div');
    d.className = 'fk-typing';
    d.innerHTML = '<i></i><i></i><i></i>';
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function reply(text) {
    var t = typing();
    var delay = Math.min(900, 260 + text.length * 1.2);
    setTimeout(function () {
      if (t.parentNode) t.parentNode.removeChild(t);
      add('fk-bot', text);
    }, delay);
  }

  function ask(text) {
    text = (text || '').trim();
    if (!text) return;
    if (!started) { started = true; }
    user(text);
    reply(answer(text));
    input.value = '';
  }

  function open() {
    root.setAttribute('data-open', 'true');
    if (!started) {
      started = true;
      add('fk-bot', 'Hi, I am the Fakka assistant. I answer from a fixed script about the concept, the wallet link, the bill split and the campaign. <strong>Fakka is a student concept</strong>, so nothing here is a live money service.');
      add('fk-bot', 'What would you like to know?');
    }
    setTimeout(function () { input.focus(); }, 60);
  }

  function close() {
    root.setAttribute('data-open', 'false');
    fab.focus();
  }

  fab.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.getAttribute('data-open') === 'true') close();
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    ask(input.value);
  });
  CHIPS.forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'fk-chip';
    b.textContent = c;
    b.addEventListener('click', function () { ask(c); });
    chips.appendChild(b);
  });

  window.FakkaChat = { open: open, close: close, ask: ask };
})();
