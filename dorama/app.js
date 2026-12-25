/* ===== KWIK Clone — Full SPA Application ===== */

// ===== SVG Icons =====
const Icons = {
  menu: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>`,
  chevronRight: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  chevronDown: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
  arrowLeft: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
  arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  user: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  shieldCheck: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  circleCheck: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
  partyPopper: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/></svg>`,
  x: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  landmark: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 18v-7"/><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/></svg>`,
  smartphone: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
  play: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg>`,
};

// ===== State Store =====
const store = {
  registered: false,
  name: '',
  phone: '',
  balance: 0,
  couponStep: 0,
  lastWithdrawal: null,
  withdrawalDetails: null,
  history: [],
};

// ===== Coupon Data — with images =====
const COUPONS = [
  { step: 1, brand: 'UNITEL',   code: '38154927', value: 3000,  image: 'images/cupom-UNITEL.webp' },
  { step: 2, brand: 'KWIK',     code: '62849317', value: 5000,  image: 'images/cupom-KWIK.svg' },
  { step: 3, brand: 'BANTUBET', code: '73528164', value: 7000,  image: 'images/cupom-BANTUBET.svg' },
  { step: 4, brand: 'CUCA',     code: '16482753', value: 9000,  image: 'images/cupom-CUCA.svg' },
  { step: 5, brand: 'PAY',      code: '95318472', value: 11000, image: 'images/cupom-PAY.svg' },
  { step: 6, brand: 'ZAP',      code: '27594386', value: 13000, image: 'images/cupom-ZAP.webp' },
  { step: 7, brand: 'EMIS',     code: '84261935', value: 15000, image: 'images/cupom-EMIS.webp' },
  { step: 8, brand: 'KERO',     code: '31864572', value: 17000, image: 'images/cupom-KERO.webp' },
  { step: 9, brand: 'SONANGOL', code: '48372615', value: 20000, image: 'images/cupom-SONANGOL.webp' },
  { step: 10, brand: 'AFRICELL',code: '57291846', value: 25000, image: 'images/cupom-AFRICELL.webp' },
];

const TOTAL_VALUE = COUPONS.reduce((s, c) => s + c.value, 0);

// ===== Utilities =====
function formatKz(value) {
  const fixed = value.toFixed(2);
  const dotIndex = fixed.lastIndexOf('.');
  const intPart = fixed.slice(0, dotIndex);
  const decPart = fixed.slice(dotIndex + 1);
  return `Kz ${intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.')},${decPart}`;
}

function kwikLogo(size = 'md') {
  return `
    <div class="kwik-logo">
      <span class="kwik-logo__word kwik-logo__word--${size}" aria-label="KWIK">
        <span>KW</span><span class="kwik-logo__i">I<span class="kwik-logo__tri kwik-logo__tri--${size}" aria-hidden="true"></span></span><span>K</span>
      </span>
      <span class="kwik-logo__sub kwik-logo__sub--${size}">kwanza instantâneo</span>
    </div>
  `;
}

function headerBar() {
  return `
    <header class="header-bar">
      ${kwikLogo('sm')}
      <div class="balance-badge">
        <div class="balance-badge__label">Saldo</div>
        <div class="balance-badge__value">${formatKz(store.balance)}</div>
      </div>
    </header>
  `;
}

// ===== Router =====
function navigate(path) {
  window.location.hash = path;
}

function getCurrentRoute() {
  const hash = window.location.hash.slice(1) || '/';
  return hash;
}

// ===== Pages =====

// --- Homepage ---
function renderHome() {
  const isRegistered = store.registered;
  return `
    <main class="page-main animate-fade-in">
      <header class="header-curved">
        <div class="flex items-center justify-between">
          ${kwikLogo('md')}
          <button type="button" aria-label="Abrir menu" class="menu-btn">
            ${Icons.menu}
          </button>
        </div>
      </header>
      <h1 class="heading-welcome">Bem vindo!</h1>
      <p class="subtitle-welcome">Que tal fazermos uma renda extra juntos? Chega mais!</p>
      <section class="step-cards">
        <button type="button" class="step-card step-card--active" id="btn-step1">
          <span class="step-circle step-circle--active">1</span>
          <span class="flex-1">
            <span class="step-title step-title--active">${isRegistered ? 'Cadastro concluído' : 'Faça seu cadastro'}</span>
            <span class="step-desc step-desc--active">É rápido e garante a segurança dos seus dados.</span>
          </span>
          <span class="step-chevron">${Icons.chevronRight}</span>
        </button>
        <button type="button" class="step-card ${isRegistered ? 'step-card--active' : 'step-card--disabled'}" id="btn-step2" ${!isRegistered ? 'disabled' : ''}>
          <span class="step-circle ${isRegistered ? 'step-circle--active' : 'step-circle--disabled'}">2</span>
          <span class="flex-1">
            <span class="step-title ${isRegistered ? 'step-title--active' : 'step-title--disabled'}">Realize seu saque</span>
            <span class="step-desc ${isRegistered ? 'step-desc--active' : 'step-desc--disabled'}">Assim que alcançar o valor mínimo.</span>
          </span>
          ${isRegistered ? `<span class="step-chevron">${Icons.chevronRight}</span>` : ''}
        </button>
      </section>
    </main>
  `;
}

function bindHome() {
  document.getElementById('btn-step1')?.addEventListener('click', () => {
    navigate(store.registered ? '/app' : '/cadastro');
  });
  document.getElementById('btn-step2')?.addEventListener('click', () => {
    if (store.registered) navigate('/app');
  });
}

// --- Cadastro ---
function renderCadastro() {
  const steps = ['Dados', 'Verificação', 'Segurança', 'Concluir'];
  return `
    <main class="page-main page-padded animate-fade-in">
      <div class="relative flex items-center justify-center">
        <button type="button" aria-label="Voltar" class="back-btn" id="btn-back-cadastro">
          ${Icons.arrowLeft}
        </button>
        ${kwikLogo('md')}
      </div>
      <ol class="stepper">
        ${steps.map((label, i) => `
          <li class="stepper__item">
            <div class="stepper__track">
              <span class="stepper__line ${i === 0 ? 'stepper__line--transparent' : 'stepper__line--border'}"></span>
              <span class="stepper__dot ${i === 0 ? 'stepper__dot--active' : 'stepper__dot--inactive'}">${i + 1}</span>
              <span class="stepper__line ${i === steps.length - 1 ? 'stepper__line--transparent' : 'stepper__line--border'}"></span>
            </div>
            <span class="stepper__label ${i === 0 ? 'stepper__label--active' : 'stepper__label--inactive'}">${label}</span>
          </li>
        `).join('')}
      </ol>
      <h1 class="heading-page mt-8">Crie sua conta</h1>
      <p class="subtitle-page">É rápido, fácil e seguro.</p>
      <div class="divider-bar"></div>
      <form id="cadastro-form" class="mt-8 space-y-6">
        <div>
          <label for="nome" class="form-label">Nome completo</label>
          <div class="form-input-wrap">
            ${Icons.user}
            <input id="nome" required placeholder="Seu nome completo" class="form-input" value="" />
          </div>
        </div>
        <div>
          <label for="telefone" class="form-label">Telefone</label>
          <div class="phone-wrap">
            <div class="phone-prefix">
              <span class="phone-prefix__flag" aria-hidden="true">🇦🇴</span>
              <span class="phone-prefix__code" id="phone-code-display">+244</span>
              <span class="phone-prefix__chevron">${Icons.chevronDown}</span>
              <select aria-label="Código do país" id="phone-country">
                <option value="+244" selected>Angola +244</option>
                <option value="+238">Cabo Verde +238</option>
                <option value="+258">Moçambique +258</option>
                <option value="+351">Portugal +351</option>
                <option value="+55">Brasil +55</option>
              </select>
            </div>
            <input id="telefone" required inputmode="numeric" placeholder="900 000 000" class="phone-input" value="" />
          </div>
        </div>
        <div id="cadastro-error" class="error-msg hidden"></div>
        <div class="security-notice">
          ${Icons.shieldCheck}
          <div>
            <p class="security-notice__title">Seus dados estão protegidos</p>
            <p class="security-notice__desc">Não compartilhamos suas informações com terceiros.</p>
          </div>
        </div>
        <button type="submit" class="btn-primary">Criar conta</button>
      </form>
    </main>
  `;
}

function bindCadastro() {
  document.getElementById('btn-back-cadastro')?.addEventListener('click', () => navigate('/'));

  const countrySelect = document.getElementById('phone-country');
  const codeDisplay = document.getElementById('phone-code-display');
  countrySelect?.addEventListener('change', () => {
    codeDisplay.textContent = countrySelect.value;
  });

  const phoneInput = document.getElementById('telefone');
  phoneInput?.addEventListener('input', () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 9);
  });

  document.getElementById('cadastro-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const errorEl = document.getElementById('cadastro-error');

    if (!nome || !telefone) {
      errorEl.textContent = 'Preencha seu nome e telefone.';
      errorEl.classList.remove('hidden');
      return;
    }

    errorEl.classList.add('hidden');
    const code = document.getElementById('phone-country').value;
    store.registered = true;
    store.name = nome;
    store.phone = `${code} ${telefone}`;

    showCadastroSuccess();
  });
}

function showCadastroSuccess() {
  const overlay = document.getElementById('modal-overlay');
  overlay.innerHTML = `
    <div class="modal-card">
      <div class="modal-icon modal-icon--success">
        ${Icons.check}
      </div>
      <h2 class="modal-title">CONTA CRIADA</h2>
      <p class="modal-text">Parabéns! Sua conta foi criada com sucesso!</p>
      <p class="modal-text-sm">Seja muito bem-vindo à KWIK.</p>
      <p class="modal-text-sm">Você já está dentro da nossa 1ª Campanha de Cupons de Desconto. 🚀</p>
      <p class="modal-text-orange">Seu próximo passo: encontrar seu primeiro KWIK!</p>
      <div class="modal-progress-track">
        <div class="modal-progress-bar"></div>
      </div>
      <button type="button" class="btn-primary mt-6" id="modal-continue">Continuar para os cupons</button>
    </div>
  `;
  overlay.classList.remove('hidden');

  const continueToCoupons = () => {
    overlay.classList.add('hidden');
    overlay.innerHTML = '';
    navigate('/app');
  };

  document.getElementById('modal-continue')?.addEventListener('click', continueToCoupons);
  setTimeout(continueToCoupons, 6000);
}

// --- Saque (Withdrawal Method) ---
function renderSaque() {
  return `
    <div class="page-main animate-fade-in">
      ${headerBar()}
      <main class="page-padded">
        <button class="btn-ghost" id="btn-back-saque" type="button">
          ${Icons.arrowLeft} Voltar
        </button>
        <h1 class="heading-page mt-4">Método de retirada</h1>
        <div class="divider-bar"></div>
        <form id="saque-form" class="mt-6 space-y-5">
          <div class="grid grid-cols-2 gap-3">
            <button type="button" class="method-btn method-btn--active" id="method-express" aria-pressed="true">
              <span style="font-size:1.5rem;">📱</span>
              Multicaixa Express
            </button>
            <button type="button" class="method-btn method-btn--inactive" id="method-iban" aria-pressed="false">
              ${Icons.landmark}
              IBAN
            </button>
          </div>
          <div>
            <label for="titular" class="form-label">Nome do titular</label>
            <div class="form-input-wrap">
              ${Icons.user}
              <input id="titular" placeholder="Nome completo" class="form-input" value="${store.name || ''}" />
            </div>
          </div>
          <div id="account-field">
            <label for="conta" class="form-label" id="conta-label">Número Multicaixa Express</label>
            <div class="form-input-wrap">
              ${Icons.smartphone}
              <input id="conta" inputmode="numeric" placeholder="900 000 000" class="form-input" value="" />
            </div>
          </div>
          <div id="saque-error" class="error-msg hidden"></div>
          <button type="submit" class="btn-primary">Continuar</button>
        </form>
      </main>
    </div>
  `;
}

function bindSaque() {
  let method = 'express';

  document.getElementById('btn-back-saque')?.addEventListener('click', () => navigate('/'));

  const expressBtn = document.getElementById('method-express');
  const ibanBtn = document.getElementById('method-iban');
  const contaLabel = document.getElementById('conta-label');
  const contaInput = document.getElementById('conta');

  expressBtn?.addEventListener('click', () => {
    method = 'express';
    expressBtn.className = 'method-btn method-btn--active';
    expressBtn.setAttribute('aria-pressed', 'true');
    ibanBtn.className = 'method-btn method-btn--inactive';
    ibanBtn.setAttribute('aria-pressed', 'false');
    contaLabel.textContent = 'Número Multicaixa Express';
    contaInput.placeholder = '900 000 000';
    contaInput.value = '';
  });

  ibanBtn?.addEventListener('click', () => {
    method = 'iban';
    ibanBtn.className = 'method-btn method-btn--active';
    ibanBtn.setAttribute('aria-pressed', 'true');
    expressBtn.className = 'method-btn method-btn--inactive';
    expressBtn.setAttribute('aria-pressed', 'false');
    contaLabel.textContent = 'IBAN (após AO06)';
    contaInput.placeholder = '000000000000000000000';
    contaInput.value = '';
  });

  contaInput?.addEventListener('input', () => {
    const max = method === 'express' ? 9 : 21;
    contaInput.value = contaInput.value.replace(/\D/g, '').slice(0, max);
  });

  document.getElementById('saque-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const holder = document.getElementById('titular').value.trim();
    const account = contaInput.value.trim();
    const errorEl = document.getElementById('saque-error');

    if (!holder) {
      errorEl.textContent = 'Indique o nome do titular.';
      errorEl.classList.remove('hidden');
      return;
    }

    if (method === 'express' && !/^\d{9}$/.test(account)) {
      errorEl.textContent = 'Indique um número Multicaixa Express válido (9 dígitos).';
      errorEl.classList.remove('hidden');
      return;
    }

    if (method === 'iban' && !/^\d{21}$/.test(account)) {
      errorEl.textContent = 'Indique um IBAN válido (21 dígitos após AO06).';
      errorEl.classList.remove('hidden');
      return;
    }

    errorEl.classList.add('hidden');
    store.withdrawalDetails = { method, holder, account };
    store.lastWithdrawal = store.balance || TOTAL_VALUE;
    navigate('/levantamento');
  });
}

// --- App (Coupon Validation) ---
function renderApp() {
  if (!store.registered) {
    navigate('/');
    return '';
  }

  const currentStep = Math.min(store.couponStep, COUPONS.length);
  const allDone = currentStep >= COUPONS.length;
  const coupon = allDone ? null : COUPONS[currentStep];

  // Step counter dots
  function stepDots() {
    return `
      <div class="step-dots">
        ${COUPONS.map((c, i) => `
          <div class="step-dot ${i < currentStep ? 'step-dot--done' : i === currentStep ? 'step-dot--current' : 'step-dot--pending'}"></div>
        `).join('')}
      </div>
    `;
  }

  let mainContent = '';
  if (coupon) {
    mainContent = `
      ${stepDots()}
      <div class="coupon-step-label">Etapa ${coupon.step} de ${COUPONS.length}</div>
      <img
        src="${coupon.image}"
        alt="Cupom ${coupon.brand} — código ${coupon.code}"
        class="coupon-img"
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
      />
      <div class="coupon-fallback" style="display:none;">
        <div class="coupon-fallback__inner">
          <p class="coupon-fallback__label">Cupom de desconto</p>
          <h3 class="coupon-fallback__brand">${coupon.brand}</h3>
          <div class="coupon-fallback__code">${coupon.code}</div>
          <p class="coupon-fallback__value">Valor: <strong>${formatKz(coupon.value)}</strong></p>
        </div>
      </div>
      <section class="code-pick mt-6" aria-labelledby="code-pick-title">
        <p id="code-pick-title" class="code-pick__title">Toque no código igual ao do cupom</p>
        <div id="code-grid" class="code-grid" role="group" aria-label="Opções de código">
          ${renderCodeOptions(buildCodeOptions(coupon.code, currentStep))}
        </div>
        <p id="code-pick-attempts" class="code-pick__attempts" aria-live="polite"></p>
      </section>
    `;
  } else {
    mainContent = `
      <section class="final-card">
        <p class="final-card__label">Saldo final</p>
        <p class="final-card__value">${formatKz(TOTAL_VALUE)}</p>
        <p class="final-card__desc">Você validou os ${COUPONS.length} cupons da campanha KWIK.</p>
        <button type="button" class="final-card__btn" id="btn-levantamento">Levantar saldo</button>
      </section>
    `;
  }

  return `
    <div class="page-main animate-fade-in">
      ${headerBar()}
      <main style="padding: 1.25rem 1rem;">
        <div class="app-status ${allDone ? 'app-status--orange' : 'app-status--green'}">
          ${allDone ? Icons.partyPopper : Icons.circleCheck}
          <span class="app-status__text">${allDone ? 'Todos os KWIK validados!' : 'Novo KWIK localizado!'}</span>
        </div>
        <div class="mt-6"></div>
        ${mainContent}
        <div id="app-feedback" class="app-feedback hidden"></div>
      </main>
    </div>
  `;
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Difficulty ramps up: early steps share no prefix, later steps share 2, final steps share 4.
function sharedPrefixForStep(step) {
  if (step < 2) return 0;
  if (step < 4) return 2;
  return 4;
}

function randomDigits(length) {
  let out = '';
  for (let i = 0; i < length; i++) out += Math.floor(Math.random() * 10);
  return out;
}

function buildCodeOptions(code, step = 0) {
  const shared = sharedPrefixForStep(step);
  const head = code.slice(0, shared);
  const decoys = new Set();
  let guard = 0;
  while (decoys.size < 3 && guard < 200) {
    guard++;
    let tail = randomDigits(code.length - shared);
    if (shared === 0 && tail[0] === code[0]) {
      tail = String((Number(tail[0]) + 1 + Math.floor(Math.random() * 8)) % 10) + tail.slice(1);
    }
    const candidate = head + tail;
    if (candidate !== code) decoys.add(candidate);
  }
  return shuffle([code, ...decoys]);
}

function renderCodeOptions(options) {
  return options.map(code => `
    <button type="button" class="code-tile" data-code="${code}" aria-label="Código ${code}">
      <span class="code-tile__digits">${code.slice(0, 4)}<span class="code-tile__gap"></span>${code.slice(4)}</span>
    </button>
  `).join('');
}

function vibrate(pattern) {
  if (navigator.vibrate) navigator.vibrate(pattern);
}

function bindApp() {
  const currentStep = Math.min(store.couponStep, COUPONS.length);
  const coupon = currentStep < COUPONS.length ? COUPONS[currentStep] : null;
  const grid = document.getElementById('code-grid');
  const feedbackEl = document.getElementById('app-feedback');
  const attemptsEl = document.getElementById('code-pick-attempts');
  let locked = false;

  preloadCouponImage(currentStep + 1);

  grid?.addEventListener('click', (e) => {
    const tile = e.target.closest('.code-tile');
    if (!tile || !coupon || locked) return;

    if (tile.dataset.code !== coupon.code) {
      vibrate([60, 40, 60]);
      tile.classList.add('code-tile--wrong');
      tile.disabled = true;
      feedbackEl.textContent = 'Código não coincide. Tente novamente.';
      feedbackEl.classList.remove('hidden');
      return;
    }

    locked = true;
    vibrate(80);
    tile.classList.add('code-tile--right');
    grid.querySelectorAll('.code-tile').forEach(t => { if (t !== tile) t.disabled = true; });
    attemptsEl.textContent = '';
    feedbackEl.classList.add('hidden');

    store.balance = store.balance + coupon.value;
    store.couponStep = currentStep + 1;
    store.history.unshift({
      id: Date.now().toString(),
      code: coupon.code,
      value: coupon.value,
      date: new Date().toISOString()
    });

    setTimeout(() => showPrizeModal(coupon.value), 650);
  });

  document.getElementById('btn-levantamento')?.addEventListener('click', () => {
    navigate('/saque');
  });
}

function showPrizeModal(value) {
  const overlay = document.getElementById('modal-overlay');
  const done = Math.min(store.couponStep, COUPONS.length);
  const isLast = done >= COUPONS.length;
  overlay.innerHTML = `
    <div class="prize-modal-overlay">
      <div class="prize-modal" role="dialog" aria-modal="true" aria-labelledby="prize-heading">
        <div class="prize-brand">
          <span class="prize-brand-word">KWIK</span>
          <span class="prize-brand-sub">kwanza instantâneo</span>
        </div>
        <div class="prize-check" aria-hidden="true">${Icons.check}</div>
        <p class="prize-label">Cupom validado</p>
        <h2 class="prize-heading" id="prize-heading">Você ganhou!</h2>
        <p class="prize-value">+${formatKz(value)}</p>
        <div class="prize-balance">
          <span>Novo saldo</span>
          <strong>${formatKz(store.balance)}</strong>
        </div>
        <p class="prize-step">Etapa ${done} de ${COUPONS.length} concluída</p>
        <button type="button" class="prize-continue" id="prize-continue-btn">${isLast ? 'Ver meu saldo' : 'Continuar'}</button>
      </div>
    </div>
  `;
  overlay.classList.remove('hidden');
  overlay.style.display = 'block';

  let closed = false;
  const continueBtn = document.getElementById('prize-continue-btn');

  function closePrize() {
    if (closed) return;
    closed = true;
    overlay.classList.add('hidden');
    overlay.style.display = '';
    overlay.innerHTML = '';
    advanceAppStep();
  }

  continueBtn?.addEventListener('click', closePrize);
  continueBtn?.focus({ preventScroll: true });
}

// Swap only the step content in place so moving to the next coupon doesn't look like a page reload.
function advanceAppStep() {
  if (getCurrentRoute() !== '/app') {
    renderPage();
    return;
  }
  const app = document.getElementById('app');
  app.innerHTML = renderApp().replace('page-main animate-fade-in', 'page-main');
  bindApp();
  if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function preloadCouponImage(step) {
  const next = COUPONS[step];
  if (next?.image) {
    const img = new Image();
    img.src = next.image;
  }
}

// --- Levantamento (Loading) ---
function renderLevantamento() {
  const details = store.withdrawalDetails || {};
  const amount = store.lastWithdrawal || store.balance || TOTAL_VALUE;
  const account = details.account || '—';
  const holder = details.holder || store.name || '—';

  return `
    <div class="receipt-page animate-fade-in">
      <section class="receipt-card" aria-labelledby="receipt-title">
        <header class="receipt-header">
          <img class="receipt-logo" src="images/multicaixa-logo.webp" alt="Multicaixa" width="320" height="66" />
        </header>
        <h1 id="receipt-title" class="sr-only">Confirmar levantamento</h1>
        <dl class="receipt-fields">
          <div class="receipt-field">
            <dt class="receipt-field-label">Montante</dt>
            <dd class="receipt-field-value receipt-field-value--amount">${escapeReceipt(formatKz(amount))}</dd>
          </div>
          <div class="receipt-field">
            <dt class="receipt-field-label">Destinatário</dt>
            <dd class="receipt-field-value">${escapeReceipt(account)}</dd>
          </div>
          <div class="receipt-field">
            <dt class="receipt-field-label">Ordenante</dt>
            <dd class="receipt-field-value">${escapeReceipt(holder)}</dd>
          </div>
        </dl>
        <div class="receipt-summary">
          <div class="receipt-summary-row"><span>Custo</span><span>Isento</span></div>
          <div class="receipt-summary-row receipt-summary-row--total"><span>Total</span><span>${escapeReceipt(formatKz(amount))}</span></div>
        </div>
        <div class="receipt-actions">
          <button type="button" class="receipt-btn receipt-btn--cancel" id="btn-cancel-receipt">Cancelar</button>
          <button type="button" class="receipt-btn receipt-btn--confirm" id="btn-confirm-receipt">Confirmar</button>
        </div>
      </section>
    </div>
  `;
}

function escapeReceipt(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function closeReceiptModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.add('hidden');
  overlay.style.display = '';
  overlay.innerHTML = '';
}

function openReceiptModal(content) {
  const overlay = document.getElementById('modal-overlay');
  overlay.innerHTML = `<div class="receipt-modal-bg" id="receipt-modal-bg"><div class="receipt-modal" role="dialog" aria-modal="true" aria-labelledby="receipt-modal-title">${content}</div></div>`;
  overlay.classList.remove('hidden');
  overlay.style.display = 'block';
}

function bindLevantamento() {
  document.getElementById('btn-cancel-receipt')?.addEventListener('click', () => {
    openReceiptModal(`
      <h2 id="receipt-modal-title" class="receipt-modal-title">Cancelar operação?</h2>
      <p class="receipt-modal-text">Deseja realmente cancelar esta operação?</p>
      <div class="receipt-actions receipt-actions--modal">
        <button type="button" class="receipt-btn receipt-btn--cancel" id="receipt-modal-no">Não</button>
        <button type="button" class="receipt-btn receipt-btn--confirm" id="receipt-modal-yes">Sim</button>
      </div>
    `);
    document.getElementById('receipt-modal-no')?.focus();
    document.getElementById('receipt-modal-no')?.addEventListener('click', closeReceiptModal);
    document.getElementById('receipt-modal-yes')?.addEventListener('click', () => {
      closeReceiptModal();
      navigate('/saque');
    });
    document.getElementById('receipt-modal-bg')?.addEventListener('click', (e) => {
      if (e.target.id === 'receipt-modal-bg') closeReceiptModal();
    });
  });

  document.getElementById('btn-confirm-receipt')?.addEventListener('click', () => {
    openReceiptModal(`
      <div class="receipt-spinner" aria-hidden="true"></div>
      <h2 id="receipt-modal-title" class="receipt-modal-title" role="status">A processar...</h2>
      <p class="receipt-modal-text">Aguarde enquanto processamos a sua operação.</p>
    `);
    setTimeout(() => {
      closeReceiptModal();
      navigate('/vsl');
    }, 2500);
  });
}

// --- Saque Sucesso (NEW PAGE) ---
function renderSaqueSucesso() {
  const amount = store.lastWithdrawal || store.balance || TOTAL_VALUE;

  return `
    <div class="sucesso-page animate-fade-in">
      <div class="sucesso-check">
        ${Icons.check}
      </div>
      <h1 class="sucesso-title">Parabéns!</h1>
      <p class="sucesso-text">
        Seu cadastro foi realizado!<br>
        Você acaba de ganhar
        <strong>${formatKz(amount)}!</strong>
      </p>
      <p class="sucesso-subtext">
        Assista um curto vídeo com um passo a passo explicativo para você aprender a realizar o seu primeiro <strong>SAQUE</strong>.
      </p>
      <div class="sucesso-video-note">
        O vídeo com as instruções aparecerá no próximo passo.
      </div>
    </div>
  `;
}

function bindSaqueSucesso() {
  // Avança automaticamente para o Vturb após a confirmação do saque.
  setTimeout(() => navigate('/vsl'), 1800);
}

// --- VSL / Facebook Live Page ---
const VTURB_PLAYER_SRC = 'vturb-player.js?v=20261225b';
const KWIK_WHATSAPP_NUMBER = '244900000000'; // Substitua pelo número oficial do WhatsApp se desejar

let vslTimers = [];
let vslTimeouts = [];

function clearVslTimers() {
  vslTimers.forEach((id) => clearInterval(id));
  vslTimers = [];
  vslTimeouts.forEach((id) => clearTimeout(id));
  vslTimeouts = [];
}

const FbIcons = {
  search: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
  verified: `<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path d="m7.5 12.3 3 3 6-6.3" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`,
  like: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M7 10v11H3V10h4zm0 0 4-7c1.7 0 2.8 1.3 2.4 3L13 9h6a2 2 0 0 1 2 2.3l-1.3 7.8A2 2 0 0 1 17.7 21H7"/></svg>`,
  comment: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.1A8.5 8.5 0 1 1 21 12z"/></svg>`,
  share: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M14 5V2l8 7-8 7v-3.5C8 12.5 4.5 15 2 20c.5-7 4.5-12.5 12-15z"/></svg>`,
  send: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 20.85 12.92a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.7-1.45 1.34-2.01 1.42-.51.08-1.16.11-1.87-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.91 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.65-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.08.12.08.72-.17 1.42z"/></svg>`,
  reactLike: `<span class="fb-react fb-react--like" aria-hidden="true"><svg viewBox="0 0 24 24" width="10" height="10" fill="#fff"><path d="M2 10h4v11H2zM8 21V10l4.5-8c1.7 0 2.8 1.4 2.4 3.2L14 9h6a2 2 0 0 1 2 2.3l-1.3 7.8A2 2 0 0 1 18.7 21z"/></svg></span>`,
  reactLove: `<span class="fb-react fb-react--love" aria-hidden="true"><svg viewBox="0 0 24 24" width="10" height="10" fill="#fff"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg></span>`,
  badgeLike: `<span class="fb-svg-badge fb-svg-badge--like" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="#fff"><path d="M2 10h4v11H2zM8 21V10l4.5-8c1.7 0 2.8 1.4 2.4 3.2L14 9h6a2 2 0 0 1 2 2.3l-1.3 7.8A2 2 0 0 1 18.7 21z"/></svg></span>`,
  badgeLove: `<span class="fb-svg-badge fb-svg-badge--love" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="#fff"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg></span>`,
  badgeCare: `<span class="fb-svg-badge fb-svg-badge--care" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="11" fill="#F7B125"/><circle cx="8.5" cy="9.5" r="1.4" fill="#202020"/><circle cx="15.5" cy="9.5" r="1.4" fill="#202020"/><path d="M9.5 13c1.2 1 3.8 1 5 0" stroke="#202020" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M12 20.2s-4.5-2.8-4.5-6a2.5 2.5 0 0 1 4.5-1.5 2.5 2.5 0 0 1 4.5 1.5c0 3.2-4.5 6-4.5 6z" fill="#E41E3F"/></svg></span>`,
  badgeWow: `<span class="fb-svg-badge fb-svg-badge--wow" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="11" fill="#F7B125"/><ellipse cx="8.5" cy="9.5" rx="1.4" ry="1.9" fill="#202020"/><ellipse cx="15.5" cy="9.5" rx="1.4" ry="1.9" fill="#202020"/><ellipse cx="12" cy="15.8" rx="2.6" ry="3.3" fill="#202020"/></svg></span>`,
};

function slugifyName(name) {
  return String(name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function avatarPathFor(comment) {
  if (comment.avatar) return comment.avatar;
  return `images/avatars/${slugifyName(comment.name)}.jpg`;
}

const LIVE_COMMENTS = [
  { id: 'c_01', timestamp: 0, name: 'Maria Cassule', avatar: 'images/avatars/maria-cassule.jpg', text: 'Acabei de receber os meus Kz no Multicaixa Express, funciona mesmo!', likes: 24 },
  { id: 'c_02', timestamp: 0, name: 'João Baptista', avatar: 'images/avatars/joao-baptista.jpg', text: 'Estou a assistir desde Luanda, o meu saldo já foi liberado na hora.', likes: 18 },
  { id: 'c_03', timestamp: 0, name: 'Ana Sebastião', avatar: 'images/avatars/ana-sebastiao.jpg', text: 'Fiz tudo como no vídeo e caiu na hora. Obrigada KWIK!', likes: 31 },
  {
    id: 'c_04',
    timestamp: 8,
    name: 'Paulo Kiala',
    avatar: 'images/avatars/paulo-kiala.jpg',
    text: 'Pessoal, já fiz a minha verificação agora mesmo! Podem confirmar o envio do meu saque?',
    likes: 14,
    threadReplies: [
      {
        isAssistant: true,
        delayAfterPrev: 5200,
        typingDuration: 3600,
        htmlText: '<strong>@Paulo Kiala</strong>, verificação confirmada no sistema! A sua transferência IBAN de <strong>119.300,00 Kz</strong> foi realizada com sucesso. Segue abaixo o seu comprovativo oficial:',
        image: 'images/comprovativos/comprovativo-119300.jpg',
        likes: 19
      },
      {
        name: 'Paulo Kiala',
        avatar: 'images/avatars/paulo-kiala.jpg',
        delayAfterPrev: 6800,
        text: 'Acabou de cair aqui! Já recebi o comprovativo e o dinheiro já está disponível na minha conta, muito obrigado KWIK!',
        likes: 26
      },
      {
        name: 'Esperança Lukamba',
        avatar: 'images/avatars/esperanca-lukamba.jpg',
        delayAfterPrev: 7500,
        htmlText: '<strong>@Paulo Kiala</strong> desculpa perguntar, demorou muito tempo depois que fizeste a verificação?',
        likes: 8
      },
      {
        name: 'Paulo Kiala',
        avatar: 'images/avatars/paulo-kiala.jpg',
        delayAfterPrev: 6800,
        htmlText: '<strong>@Esperança Lukamba</strong> nem 3 minutos! Fiz a verificação pelo botão aqui em baixo e o comprovativo saiu logo a seguir.',
        likes: 17
      }
    ]
  },
  { id: 'c_05', timestamp: 44, name: 'Domingos Neto', avatar: 'images/avatars/domingos-neto.jpg', text: 'Alguém de Benguela a assistir? Aqui na minha equipa já 3 pessoas receberam hoje.', likes: 15 },
  {
    id: 'c_06',
    timestamp: 54,
    name: 'Teresa Manuel',
    avatar: 'images/avatars/teresa-manuel.jpg',
    text: 'Acabei de concluir! Já fiz a minha verificação aqui na página, aguardo a liberação.',
    likes: 19,
    threadReplies: [
      {
        isAssistant: true,
        delayAfterPrev: 5400,
        typingDuration: 3700,
        htmlText: '<strong>@Teresa Manuel</strong>, localizámos a sua verificação! Transferência IBAN de <strong>107.820,00 Kz</strong> emitida com sucesso. Confira o seu comprovativo:',
        image: 'images/comprovativos/comprovativo-107820.jpg',
        likes: 22
      },
      {
        name: 'Teresa Manuel',
        avatar: 'images/avatars/teresa-manuel.jpg',
        delayAfterPrev: 7000,
        text: 'Meu Deus, funciona mesmo! Já recebi o comprovativo e o dinheiro já está na conta, já vou pagar as propinas do meu filho!',
        likes: 38
      },
      {
        name: 'Joana Mbala',
        avatar: 'images/avatars/joana-mbala.jpg',
        delayAfterPrev: 7800,
        htmlText: '<strong>@Teresa Manuel</strong> a sério? Eu estava com receio de tentar porque hoje em dia há muita burla na internet...',
        likes: 11
      },
      {
        name: 'Teresa Manuel',
        avatar: 'images/avatars/teresa-manuel.jpg',
        delayAfterPrev: 6900,
        htmlText: '<strong>@Joana Mbala</strong> eu também tinha medo no início, mas o comprovativo veio direitinho e o saldo caiu no meu Multicaixa Express sem problema nenhum!',
        likes: 24
      }
    ]
  },
  {
    id: 'c_07',
    timestamp: 94,
    name: 'Benedito António Pedro',
    avatar: 'images/avatars/benedito-antonio-pedro.jpg',
    text: 'Boa noite equipa KWIK, já fiz a minha verificação completa. Podem liberar o meu levantamento por favor?',
    likes: 16,
    threadReplies: [
      {
        isAssistant: true,
        delayAfterPrev: 5000,
        typingDuration: 3800,
        htmlText: '<strong>@Benedito António Pedro</strong>, verificação validada com sucesso! Acabámos de transferir <strong>281.250,00 Kz</strong> diretamente para o seu IBAN. Segue o comprovativo oficial:',
        image: 'images/comprovativos/comprovativo-281250.jpg',
        likes: 31
      },
      {
        name: 'Benedito António Pedro',
        avatar: 'images/avatars/benedito-antonio-pedro.jpg',
        delayAfterPrev: 6800,
        text: 'Confirmado! Já recebi o comprovativo aqui e o dinheiro já está na minha conta. Parabéns pela seriedade!',
        likes: 29
      },
      {
        name: 'Victor Cardoso',
        avatar: 'images/avatars/victor-cardoso.jpg',
        delayAfterPrev: 7600,
        htmlText: '<strong>@Benedito António Pedro</strong> a tua conta é BAI ou BFA? Quero saber se aceita qualquer banco em Angola.',
        likes: 9
      },
      {
        name: 'Benedito António Pedro',
        avatar: 'images/avatars/benedito-antonio-pedro.jpg',
        delayAfterPrev: 6700,
        htmlText: '<strong>@Victor Cardoso</strong> a minha é BAI, caiu direitinho por IBAN e sem custo de transferência como aparece ali no comprovativo (Custo: Isento).',
        likes: 21
      }
    ]
  },
  {
    id: 'c_08',
    timestamp: 134,
    name: 'Adilson Fernandes',
    avatar: 'images/avatars/adilson-fernandes.jpg',
    text: 'Já fiz a minha verificação também! Como sei se já foi transferido para a minha conta?',
    likes: 13,
    threadReplies: [
      {
        isAssistant: true,
        delayAfterPrev: 5200,
        typingDuration: 3600,
        htmlText: '<strong>@Adilson Fernandes</strong>, já foi processado! A sua transferência IBAN de <strong>103.078,64 Kz</strong> foi concluída após a sua verificação. Veja o seu comprovativo:',
        image: 'images/comprovativos/comprovativo-103078.jpg',
        likes: 18
      },
      {
        name: 'Adilson Fernandes',
        avatar: 'images/avatars/adilson-fernandes.jpg',
        delayAfterPrev: 6600,
        text: 'Verdade mesmo, acabou de notificar no Multicaixa Express! Comprovativo recebido e dinheiro na conta!',
        likes: 23
      },
      {
        name: 'Luzia António',
        avatar: 'images/avatars/luzia-antonio.jpg',
        delayAfterPrev: 7400,
        htmlText: '<strong>@Adilson Fernandes</strong> foi difícil fazer a verificação? Dá para fazer tudo só pelo telemóvel?',
        likes: 7
      },
      {
        name: 'Adilson Fernandes',
        avatar: 'images/avatars/adilson-fernandes.jpg',
        delayAfterPrev: 6500,
        htmlText: '<strong>@Luzia António</strong> super simples! Fiz tudo aqui pelo meu telemóvel em menos de 2 minutos, é só seguir o passo final do vídeo.',
        likes: 16
      }
    ]
  },
  {
    id: 'c_09',
    timestamp: 174,
    name: 'Celestina Pedro',
    avatar: 'images/avatars/celestina-pedro.jpg',
    text: 'Segui o vídeo todo e já fiz a minha verificação agora mesmo. Podem verificar o meu saque?',
    likes: 15,
    threadReplies: [
      {
        isAssistant: true,
        delayAfterPrev: 5300,
        typingDuration: 3600,
        htmlText: '<strong>@Celestina Pedro</strong>, tudo certo com a sua verificação! O seu levantamento de <strong>140.000,00 Kz</strong> já foi enviado sem custos. Segue o comprovativo:',
        image: 'images/comprovativos/comprovativo-140000.jpg',
        likes: 21
      },
      {
        name: 'Celestina Pedro',
        avatar: 'images/avatars/celestina-pedro.jpg',
        delayAfterPrev: 6800,
        text: 'Muito obrigada! Já recebi o comprovativo e os 140.000 Kz já estão disponíveis na minha conta!',
        likes: 27
      },
      {
        name: 'Manuel Tchipilica',
        avatar: 'images/avatars/manuel-tchipilica.jpg',
        delayAfterPrev: 7600,
        htmlText: '<strong>@Celestina Pedro</strong> compensa mesmo fazer a verificação? Depois não pedem mais nada?',
        likes: 10
      },
      {
        name: 'Celestina Pedro',
        avatar: 'images/avatars/celestina-pedro.jpg',
        delayAfterPrev: 6800,
        htmlText: '<strong>@Manuel Tchipilica</strong> compensa muito! Não pedem mais nada, assim que confirmas a verificação o valor total cai livre na conta.',
        likes: 19
      }
    ]
  },
  {
    id: 'c_10',
    timestamp: 214,
    name: 'Hélder Quintas',
    avatar: 'images/avatars/helder-quintas.jpg',
    text: 'Já fiz a minha verificação aqui no Lubango! A aguardar a confirmação do meu levantamento.',
    likes: 18,
    threadReplies: [
      {
        isAssistant: true,
        delayAfterPrev: 5100,
        typingDuration: 3500,
        htmlText: '<strong>@Hélder Quintas</strong>, verificação aprovada de imediato! Transferência IBAN de <strong>148.000,00 Kz</strong> realizada com sucesso. Aqui está o comprovativo:',
        image: 'images/comprovativos/comprovativo-148000.jpg',
        likes: 24
      },
      {
        name: 'Hélder Quintas',
        avatar: 'images/avatars/helder-quintas.jpg',
        delayAfterPrev: 6700,
        text: 'Primeira vez que vejo algo assim em Angola! Já recebi o comprovativo e o dinheiro já está na conta!',
        likes: 33
      },
      {
        name: 'Bruno Kapenda',
        avatar: 'images/avatars/bruno-kapenda.jpg',
        delayAfterPrev: 7500,
        htmlText: '<strong>@Hélder Quintas</strong> funciona em qualquer província? Estou em Cabinda e queria saber se cai igual.',
        likes: 8
      },
      {
        name: 'Hélder Quintas',
        avatar: 'images/avatars/helder-quintas.jpg',
        delayAfterPrev: 6600,
        htmlText: '<strong>@Bruno Kapenda</strong> sim mano, como é por IBAN ou Multicaixa Express funciona em toda Angola na hora!',
        likes: 20
      }
    ]
  },
  {
    id: 'c_11',
    timestamp: 254,
    name: 'Graça Domingos',
    avatar: 'images/avatars/graca-domingos.jpg',
    text: 'Moderador, já fiz a minha verificação! Pode confirmar se a transferência já saiu?',
    likes: 20,
    threadReplies: [
      {
        isAssistant: true,
        delayAfterPrev: 5200,
        typingDuration: 3600,
        htmlText: '<strong>@Graça Domingos</strong>, saiu agora mesmo! Transferência IBAN de <strong>200.000,00 Kz</strong> efetuada com sucesso após a sua verificação. Segue o comprovativo:',
        image: 'images/comprovativos/comprovativo-200000.jpg',
        likes: 29
      },
      {
        name: 'Graça Domingos',
        avatar: 'images/avatars/graca-domingos.jpg',
        delayAfterPrev: 6800,
        text: 'Meu marido nem acreditou quando viu! Já recebi o comprovativo e os 200.000 Kz já estão na conta!',
        likes: 36
      },
      {
        name: 'Isabel Chilombo',
        avatar: 'images/avatars/isabel-chilombo.jpg',
        delayAfterPrev: 7500,
        htmlText: '<strong>@Graça Domingos</strong> parabéns! E o dinheiro já dá para levantar logo no ATM ou usar no Express?',
        likes: 9
      },
      {
        name: 'Graça Domingos',
        avatar: 'images/avatars/graca-domingos.jpg',
        delayAfterPrev: 6600,
        htmlText: '<strong>@Isabel Chilombo</strong> sim! Já transferi parte para pagar compras no Express, cai como saldo normal na tua conta.',
        likes: 22
      }
    ]
  },
  {
    id: 'c_12',
    timestamp: 294,
    name: 'Fátima Ngola',
    avatar: 'images/avatars/fatima-ngola.jpg',
    text: 'Acabei de fazer! Já fiz a minha verificação passo a passo como explicaram no vídeo.',
    likes: 17,
    threadReplies: [
      {
        isAssistant: true,
        delayAfterPrev: 5200,
        typingDuration: 3500,
        htmlText: '<strong>@Fátima Ngola</strong>, verificação concluída com sucesso! O seu saque de <strong>183.200,00 Kz</strong> já foi transferido para o seu IBAN. Confira o comprovativo:',
        image: 'images/comprovativos/comprovativo-183200.jpg',
        likes: 25
      },
      {
        name: 'Fátima Ngola',
        avatar: 'images/avatars/fatima-ngola.jpg',
        delayAfterPrev: 6800,
        text: 'Obrigada de coração! Já recebi o comprovativo e o dinheiro já caiu certinho na minha conta!',
        likes: 31
      },
      {
        name: 'Nelson Sapalo',
        avatar: 'images/avatars/nelson-sapalo.jpg',
        delayAfterPrev: 7400,
        htmlText: '<strong>@Fátima Ngola</strong> ainda está a liberar hoje ou dá para deixar para amanhã?',
        likes: 8
      },
      {
        name: 'Fátima Ngola',
        avatar: 'images/avatars/fatima-ngola.jpg',
        delayAfterPrev: 6600,
        htmlText: '<strong>@Nelson Sapalo</strong> faz agora enquanto a campanha está aberta, no vídeo avisam que as vagas do dia encerram rápido!',
        likes: 19
      }
    ]
  },
];

const AVATAR_COLORS = ['#1877F2', '#E4405F', '#F5A623', '#2EA44F', '#8B5CF6', '#0EA5E9', '#EF4444', '#14B8A6'];

function colorForName(name) {
  let hash = 0;
  const str = String(name || 'KWIK');
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function initials(name) {
  const clean = String(name || 'Você').trim();
  if (!clean) return 'VC';
  return clean.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase();
}

function formatCount(value) {
  return value.toLocaleString('pt-PT');
}

function getLoggedLeadName() {
  const raw = (store.name || store.withdrawalDetails?.holder || '').trim();
  return raw || 'Visitante';
}

function getLoggedLeadFirstName() {
  const full = getLoggedLeadName();
  return full.split(/\s+/)[0] || 'Visitante';
}

function renderAvatarNode(comment, color, isSmall = false) {
  const wrapClass = isSmall ? 'fb-comment__avatar-wrap fb-comment__avatar-wrap--sm' : 'fb-comment__avatar-wrap';
  const imgClass = isSmall ? 'fb-comment__avatar-img fb-comment__avatar-img--sm' : 'fb-comment__avatar-img';
  const initClass = isSmall ? 'fb-comment__avatar fb-comment__avatar--sm' : 'fb-comment__avatar';

  if (comment.isAssistant) {
    return `
      <span class="${wrapClass}" aria-hidden="true">
        <img class="${imgClass}" src="images/kwik-page-avatar.webp" alt="" decoding="async" />
        <span class="fb-comment__bot-dot${isSmall ? ' fb-comment__bot-dot--sm' : ''}" title="Moderador Oficial"></span>
      </span>
    `;
  }
  if (comment.isLead) {
    return `<span class="${initClass}" style="background:${color}" aria-hidden="true">${escapeReceipt(initials(comment.name))}</span>`;
  }
  const imgSrc = escapeReceipt(avatarPathFor(comment));
  const init = escapeReceipt(initials(comment.name));
  return `
    <span class="${wrapClass}" aria-hidden="true">
      <img
        class="${imgClass}"
        src="${imgSrc}"
        alt=""
        loading="lazy"
        decoding="async"
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
      />
      <span class="${initClass}" style="background:${color};display:none;">${init}</span>
    </span>
  `;
}

function isVerificationDoneComment(text) {
  const norm = String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  return /(ja fiz|fiz a minha|conclui|acabei de fazer).*verificacao/.test(norm);
}

function renderCommentBubbleInner(comment, index = 0) {
  const likes = typeof comment.likes === 'number' ? comment.likes : (3 + ((index * 7) % 24));
  const displayName = comment.isAssistant ? 'Assistente Kwik Kwanza' : comment.name;
  const badgeHtml = comment.isAssistant
    ? `${FbIcons.verified}<span class="fb-comment__badge">MODERADOR</span>`
    : comment.isLead
      ? `<span class="fb-comment__badge fb-comment__badge--you">VOCÊ</span>`
      : '';

  const receiptImageHtml = comment.image
    ? `
      <button type="button" class="fb-comment__receipt-card" data-receipt-src="${escapeReceipt(comment.image)}" aria-label="Ampliar comprovativo de transferência">
        <img class="fb-comment__receipt-img" src="${escapeReceipt(comment.image)}" alt="Comprovativo de Transferência IBAN" loading="lazy" decoding="async" />
        <span class="fb-comment__receipt-caption">✅ Comprovativo IBAN emitido · Toque para ampliar</span>
      </button>
    `
    : '';

  const whatsappCtaHtml = comment.whatsappUrl
    ? `
      <a href="${escapeReceipt(comment.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="fb-whatsapp-btn">
        ${FbIcons.whatsapp}
        <span>Falar com Suporte Humano no WhatsApp</span>
      </a>
    `
    : '';

  return `
    <div class="fb-comment__bubble">
      <p class="fb-comment__name">
        <span>${escapeReceipt(displayName)}</span>
        ${badgeHtml}
      </p>
      <p class="fb-comment__text">${comment.htmlText || escapeReceipt(comment.text)}</p>
      ${receiptImageHtml}
      ${whatsappCtaHtml}
      ${likes > 0 ? `<span class="fb-comment__likes">${FbIcons.reactLike}${likes}</span>` : ''}
    </div>
  `;
}

function renderReplyItem(reply, parentId, index = 0) {
  const displayName = reply.isAssistant ? 'Assistente Kwik Kwanza' : reply.name;
  const color = colorForName(displayName || index);
  return `
    <li class="fb-reply fb-comment--new${reply.isAssistant ? ' fb-reply--assistant' : ''}">
      <span class="fb-reply__branch" aria-hidden="true"></span>
      ${renderAvatarNode({ ...reply, name: displayName }, color, true)}
      <div class="fb-reply__body">
        ${renderCommentBubbleInner(reply, index)}
        <div class="fb-comment__meta fb-comment__meta--sm">
          <span>agora</span>
          <button type="button" class="fb-comment__like-btn">Gosto</button>
          <button type="button" class="fb-comment__reply-btn" data-reply-parent="${escapeReceipt(parentId)}" data-reply-name="${escapeReceipt(displayName)}">Responder</button>
        </div>
      </div>
    </li>
  `;
}

function renderInlineTypingItem(typingId) {
  return `
    <li class="fb-reply fb-reply--typing" id="${escapeReceipt(typingId)}">
      <span class="fb-reply__branch" aria-hidden="true"></span>
      ${renderAvatarNode({ isAssistant: true }, '#1877F2', true)}
      <div class="fb-typing__bubble">
        <span class="fb-typing__text">Assistente Kwik Kwanza está a responder</span>
        <span class="fb-typing__dots"><span></span><span></span><span></span></span>
      </div>
    </li>
  `;
}

function renderLiveComment(comment, index = 0, isNew = false) {
  const commentId = comment.id || `c_dyn_${Date.now()}_${index}`;
  const color = colorForName(comment.name || index);
  return `
    <li class="fb-comment${isNew ? ' fb-comment--new' : ''}${comment.isAssistant ? ' fb-comment--assistant' : ''}" data-comment-id="${escapeReceipt(commentId)}">
      <div class="fb-comment__left">
        ${renderAvatarNode(comment, color, false)}
        <span class="fb-comment__thread-line" aria-hidden="true"></span>
      </div>
      <div class="fb-comment__body">
        ${renderCommentBubbleInner(comment, index)}
        <div class="fb-comment__meta">
          <span>agora</span>
          <button type="button" class="fb-comment__like-btn">Gosto</button>
          <button type="button" class="fb-comment__reply-btn" data-reply-parent="${escapeReceipt(commentId)}" data-reply-name="${escapeReceipt(comment.name)}">Responder</button>
        </div>
        <ul class="fb-replies" data-replies-for="${escapeReceipt(commentId)}" aria-label="Respostas"></ul>
      </div>
    </li>
  `;
}

const RECEIPT_IMAGES = [
  'images/comprovativos/comprovativo-119300.jpg',
  'images/comprovativos/comprovativo-107820.jpg',
  'images/comprovativos/comprovativo-103078.jpg',
  'images/comprovativos/comprovativo-140000.jpg',
  'images/comprovativos/comprovativo-148000.jpg',
  'images/comprovativos/comprovativo-200000.jpg',
  'images/comprovativos/comprovativo-183200.jpg',
  'images/comprovativos/comprovativo-281250.jpg',
];

function buildAssistantReply(userText, firstName) {
  const normalized = String(userText || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  const tag = `<strong>@${escapeReceipt(firstName)}</strong>`;

  // 0. Caso comentem "já fiz a minha verificação" -> confirma e anexa comprovativo
  if (isVerificationDoneComment(userText)) {
    return `${tag}, verificação confirmada no sistema! A sua transferência IBAN já foi processada com sucesso. Segue abaixo o comprovativo oficial da operação:`;
  }

  // 1. Preço / Taxa / Valor
  if (/(preco|valor|quanto|custa|taxa|caro|barato|desconto|kwanza|kz|125)/.test(normalized)) {
    return `${tag}, a condição especial para desbloquear o seu saldo de <strong>${escapeReceipt(formatKz(store.lastWithdrawal || store.balance || TOTAL_VALUE))}</strong> é explicada passo a passo neste vídeo. Assista até ao final para liberar com prioridade.`;
  }

  // 2. Funcionamento / Como sacar
  if (/(funciona|como|saque|levantar|levantamento|demora|cai|tempo|desbloquear|liberar|passo|onde|botao)/.test(normalized)) {
    return `${tag}, o processo é automático: assim que concluir a verificação mostrada no vídeo, emitimos o comprovativo aqui e a transferência cai diretamente no seu Multicaixa Express ou IBAN.`;
  }

  // 3. Segurança / Garantia
  if (/(seguro|confiavel|verdade|burla|golpe|medo|garantia|real|mentira|protegido|certeza)/.test(normalized)) {
    return `${tag}, pode ficar 100% tranquilo(a). O sistema KWIK Kwanza possui verificação oficial e proteção bancária — veja os comprovativos reais que estamos a enviar aqui nas respostas ao vivo.`;
  }

  // 4. Pagamento / Multicaixa / IBAN
  if (/(pagamento|pagar|multicaixa|express|iban|banco|bai|bfa|unitel|conta|referencia|transferencia)/.test(normalized)) {
    return `${tag}, trabalhamos com confirmação imediata via Multicaixa Express e IBAN (BAI, BFA, Sol, Atlântico e outros). Assim que o botão aparecer abaixo do vídeo, basta confirmar para receber na hora.`;
  }

  // 5. Fallback positivo, acolhedor e aleatório usando o nome do usuário
  const fallbacks = [
    `Excelente ter você aqui connosco, ${tag}! Continue a acompanhar com atenção, o botão de verificação do seu saque já vai aparecer abaixo do vídeo.`,
    `Seja muito bem-vindo(a), ${tag}! O seu registo já está ativo nesta transmissão. Assista até ao fim para concluir o seu levantamento de hoje.`,
    `Obrigado por participar, ${tag}! Fique atento(a) aos próximos instantes da explicação para destravar o seu saldo na conta.`,
    `Tudo certo por aqui, ${tag}! Acompanhe o passo a passo até ao finalzinho para liberar a sua transferência com sucesso.`
  ];
  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

function renderVsl() {
  const leadName = getLoggedLeadName();
  const leadFirstName = getLoggedLeadFirstName();
  const leadColor = colorForName(leadName);
  const leadAmount = formatKz(store.lastWithdrawal || store.balance || TOTAL_VALUE);
  const isReprise = window.location.search.includes('mode=reprise') || window.location.hash.includes('reprise');
  const badgeLabel = isReprise ? 'REPRISE' : 'EM DIRETO';

  const initialComments = LIVE_COMMENTS.slice(0, 3)
    .map((comment, index) => renderLiveComment(comment, index))
    .join('');

  const pinnedBannerHtml = (store.name || store.withdrawalDetails?.holder)
    ? `
      <div class="fb-pinned">
        <div class="fb-pinned__label">📌 Comentário fixado</div>
        <div class="fb-pinned__row">
          ${renderAvatarNode({ isAssistant: true }, '#1877F2', true)}
          <div class="fb-pinned__content">
            <p class="fb-comment__name">
              <span>Assistente Kwik Kwanza</span>
              ${FbIcons.verified}<span class="fb-comment__badge">MODERADOR</span>
            </p>
            <p class="fb-pinned__text">Bem-vindo(a), <strong>@${escapeReceipt(leadFirstName)}</strong>! O seu saque de <strong>${escapeReceipt(leadAmount)}</strong> está pré-aprovado. Assista até ao fim e conclua a sua verificação para receber o comprovativo.</p>
          </div>
        </div>
      </div>
    `
    : '';

  return `
    <div class="fb-page">
      <header class="fb-topbar">
        <span class="fb-wordmark">facebook</span>
        <div class="fb-topbar__actions">
          <span class="fb-user-pill" title="Conectado automaticamente pelo funil">
            <span class="fb-user-pill__dot"></span>
            <span>${escapeReceipt(leadFirstName)}</span>
          </span>
          <span class="fb-circle-btn" aria-hidden="true">${FbIcons.search}</span>
          <span class="fb-circle-btn" aria-hidden="true">${FbIcons.menu}</span>
        </div>
      </header>

      <main class="fb-post">
        <div class="fb-author">
          <div class="fb-author__avatar-ring">
            <img class="fb-author__avatar" src="images/kwik-page-avatar.webp" width="40" height="40" alt="KWIK Kwanza Instantâneo" decoding="async" />
          </div>
          <div class="fb-author__info">
            <p class="fb-author__name">KWIK Kwanza Instantâneo ${FbIcons.verified} <span class="fb-author__live-verb">está em direto</span></p>
            <p class="fb-author__time">Agora mesmo · ${FbIcons.globe}</p>
          </div>
        </div>

        <p class="fb-caption">Veja como liberar o seu saque de <strong>${escapeReceipt(leadAmount)}</strong> hoje. Assista até ao fim.</p>

        <div class="fb-video" id="fb-video-container">
          <div class="fb-live-badges">
            <span class="fb-live-badge"><span class="fb-live-badge__dot"></span>${badgeLabel}</span>
            <span class="fb-viewers">${FbIcons.eye}<span id="fb-viewers">1.584</span></span>
          </div>
          <div id="fb-floating-reactions" class="fb-floating-reactions" aria-hidden="true"></div>
          <vturb-smartplayer id="vid-6b2dc8906583dab73b6e869d" style="display: block; margin: 0 auto; width: 100%; max-width: 400px;"><div class="vturb-player-placeholder" style="position: relative; width: 100%; padding: 180% 0 0; z-index: 0; background-color: black;"></div></vturb-smartplayer>
        </div>

        <div class="fb-stats">
          <span class="fb-stats__reactions">${FbIcons.reactLike}${FbIcons.reactLove}<span id="fb-reactions">1.248</span></span>
          <span><span id="fb-comment-count">386</span> comentários · <span id="fb-share-count">94</span> partilhas</span>
        </div>

        <div class="fb-actions-wrap">
          <div id="fb-reaction-tray" class="fb-reaction-tray hidden" role="toolbar" aria-label="Escolher reação">
            <button type="button" class="fb-tray-btn" data-react="like" aria-label="Gosto">${FbIcons.badgeLike}</button>
            <button type="button" class="fb-tray-btn" data-react="love" aria-label="Adoro">${FbIcons.badgeLove}</button>
            <button type="button" class="fb-tray-btn" data-react="care" aria-label="Força">${FbIcons.badgeCare}</button>
            <button type="button" class="fb-tray-btn" data-react="wow" aria-label="Uau">${FbIcons.badgeWow}</button>
          </div>
          <div class="fb-actions">
            <button type="button" class="fb-action" id="fb-btn-like">
              <span id="fb-btn-like-icon" class="fb-action__icon">${FbIcons.like}</span>
              <span id="fb-btn-like-label">Gosto</span>
            </button>
            <button type="button" class="fb-action" id="fb-btn-comment">
              ${FbIcons.comment}
              <span>Comentar</span>
            </button>
            <button type="button" class="fb-action" id="fb-btn-share">
              ${FbIcons.share}
              <span id="fb-btn-share-label">Partilhar</span>
            </button>
          </div>
        </div>

        <section class="fb-comments" aria-label="Comentários da transmissão">
          <div class="fb-comments__header">
            <p class="fb-comments__title">Comentários em direto</p>
            <span class="fb-comments__live-indicator">● Chat ativo</span>
          </div>

          ${pinnedBannerHtml}

          <ul id="fb-comment-list" class="fb-comment-list" aria-live="polite">${initialComments}</ul>
        </section>
      </main>

      <div class="fb-composer-wrap">
        <div id="fb-replying-bar" class="fb-replying-bar hidden">
          <span>A responder a <strong id="fb-replying-name"></strong></span>
          <button type="button" id="fb-replying-cancel" class="fb-replying-cancel">Cancelar</button>
        </div>
        <form id="fb-composer-form" class="fb-composer" autocomplete="off">
          <span class="fb-composer__avatar" style="background:${leadColor}" aria-hidden="true">${escapeReceipt(initials(leadName))}</span>
          <div class="fb-composer__pill">
            <label class="sr-only" for="fb-composer-input">Escreva um comentário</label>
            <input
              id="fb-composer-input"
              class="fb-composer__input"
              type="text"
              maxlength="240"
              placeholder="Comentar como ${escapeReceipt(leadFirstName)}…"
            />
            <button type="submit" class="fb-composer__send" id="fb-composer-send" aria-label="Enviar comentário">
              ${FbIcons.send}
            </button>
          </div>
          <button type="button" class="fb-composer__react-svg" id="fb-quick-like" aria-label="Reagir com Gosto">
            ${FbIcons.badgeLike}
          </button>
          <button type="button" class="fb-composer__react-svg" id="fb-quick-love" aria-label="Reagir com Adoro">
            ${FbIcons.badgeLove}
          </button>
        </form>
      </div>
    </div>
  `;
}

function mountVturbPlayer() {
  document.querySelectorAll('script[data-vturb-player], script[src*="converteai.net"]').forEach((node) => node.remove());
  const script = document.createElement('script');
  script.type = 'text/javascript';
  script.dataset.vturbPlayer = 'true';
  script.src = VTURB_PLAYER_SRC;
  script.async = true;
  document.head.appendChild(script);
}

function spawnFloatingReaction(type = 'love') {
  const container = document.getElementById('fb-floating-reactions');
  if (!container) return;
  const el = document.createElement('span');
  el.className = 'fb-float-badge';
  const badgeMap = {
    like: FbIcons.badgeLike,
    love: FbIcons.badgeLove,
    care: FbIcons.badgeCare,
    wow: FbIcons.badgeWow,
  };
  el.innerHTML = badgeMap[type] || FbIcons.badgeLove;
  const offsetRight = 10 + Math.floor(Math.random() * 26);
  el.style.right = `${offsetRight}px`;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2400);
}

function getVturbCurrentTime(fallbackElapsedSeconds) {
  try {
    const instanceVideo = window.smartplayer?.instances?.[0]?.video;
    if (instanceVideo && typeof instanceVideo.currentTime === 'number' && instanceVideo.currentTime > 0) {
      return instanceVideo.currentTime;
    }
    const domVideo = document.querySelector('#fb-video-container video');
    if (domVideo && typeof domVideo.currentTime === 'number' && domVideo.currentTime > 0) {
      return domVideo.currentTime;
    }
  } catch (_) {
    // fallback to elapsed timer
  }
  return fallbackElapsedSeconds;
}

function bindVsl() {
  mountVturbPlayer();

  const viewersEl = document.getElementById('fb-viewers');
  const reactionsEl = document.getElementById('fb-reactions');
  const countEl = document.getElementById('fb-comment-count');
  const shareCountEl = document.getElementById('fb-share-count');
  const listEl = document.getElementById('fb-comment-list');
  const composerForm = document.getElementById('fb-composer-form');
  const composerInput = document.getElementById('fb-composer-input');
  const replyingBar = document.getElementById('fb-replying-bar');
  const replyingNameEl = document.getElementById('fb-replying-name');
  const replyingCancelBtn = document.getElementById('fb-replying-cancel');
  const reactionTray = document.getElementById('fb-reaction-tray');
  const likeBtn = document.getElementById('fb-btn-like');
  const likeBtnIcon = document.getElementById('fb-btn-like-icon');
  const likeBtnLabel = document.getElementById('fb-btn-like-label');

  const leadName = getLoggedLeadName();
  const leadFirstName = getLoggedLeadFirstName();
  const leadAmount = formatKz(store.lastWithdrawal || store.balance || TOTAL_VALUE);

  let viewers = 1584; // Oscila estritamente entre 1.500 e 1.700
  let reactions = 1248;
  let commentCount = 386;
  let shareCount = 94;
  let leadInteractionCount = 0;
  let elapsedSeconds = 0;
  let activeReplyParentId = null;
  let activeReplyTargetName = '';
  let commentsSchedule = [...LIVE_COMMENTS];
  const renderedIds = new Set(LIVE_COMMENTS.slice(0, 3).map((c) => c.id));

  fetch('comments.json')
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (Array.isArray(data) && data.length > 0) {
        commentsSchedule = data;
      }
    })
    .catch(() => {});

  function incrementCommentCount() {
    commentCount += 1;
    if (countEl) countEl.textContent = formatCount(commentCount);
  }

  function prependComment(commentObj, indexSeed = Date.now()) {
    if (!listEl) return null;
    const commentId = commentObj.id || `c_dyn_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const payload = { ...commentObj, id: commentId };
    listEl.insertAdjacentHTML('afterbegin', renderLiveComment(payload, indexSeed, true));
    while (listEl.children.length > 16) {
      listEl.lastElementChild.remove();
    }
    incrementCommentCount();
    return commentId;
  }

  function getRepliesContainer(parentId) {
    if (!listEl || !parentId) return null;
    return listEl.querySelector(`.fb-replies[data-replies-for="${CSS.escape(parentId)}"]`);
  }

  function appendReplyToComment(parentId, replyObj, indexSeed = Date.now()) {
    const repliesEl = getRepliesContainer(parentId);
    if (!repliesEl) return false;
    const parentLi = repliesEl.closest('.fb-comment');
    parentLi?.classList.add('fb-comment--has-replies');
    repliesEl.insertAdjacentHTML('beforeend', renderReplyItem(replyObj, parentId, indexSeed));
    incrementCommentCount();
    return true;
  }

  function appendAssistantReplyWithTyping(parentId, replyObj, delayRead = 4800, delayTyping = 3500, onComplete = null) {
    const typingId = `typing_${parentId}_${Date.now()}`;

    const tRead = setTimeout(() => {
      const repliesEl = getRepliesContainer(parentId);
      if (!repliesEl) return;
      const parentLi = repliesEl.closest('.fb-comment');
      parentLi?.classList.add('fb-comment--has-replies');
      repliesEl.insertAdjacentHTML('beforeend', renderInlineTypingItem(typingId));
    }, delayRead);

    const tType = setTimeout(() => {
      const typingNode = document.getElementById(typingId);
      if (typingNode) typingNode.remove();

      appendReplyToComment(parentId, { ...replyObj, isAssistant: true }, Date.now());
      vibrate(20);
      if (typeof onComplete === 'function') onComplete();
    }, delayRead + delayTyping);

    vslTimeouts.push(tRead, tType);
  }

  // Reproduz de forma calma e sequencial toda a conversa aninhada dentro do comentário principal
  function runNestedThread(parentId, parentText, replies, stepIndex = 0) {
    if (!Array.isArray(replies) || stepIndex >= replies.length) return;
    const step = replies[stepIndex];
    const nextStep = () => runNestedThread(parentId, parentText, replies, stepIndex + 1);

    if (step.isAssistant) {
      const replyPayload = { ...step };
      // Regra estrita: o comprovativo só é enviado se o comentário principal diz que já fez a verificação
      if (replyPayload.image && !isVerificationDoneComment(parentText)) {
        delete replyPayload.image;
      }
      const readMs = step.delayAfterPrev || 5200;
      const typeMs = step.typingDuration || 3600;
      appendAssistantReplyWithTyping(parentId, replyPayload, readMs, typeMs, nextStep);
    } else {
      const waitMs = step.delayAfterPrev || 6800;
      const tStep = setTimeout(() => {
        const added = appendReplyToComment(parentId, step, stepIndex + 10);
        if (added) {
          spawnFloatingReaction(stepIndex === 1 ? 'love' : 'like');
          nextStep();
        }
      }, waitMs);
      vslTimeouts.push(tStep);
    }
  }

  function clearReplyingState() {
    activeReplyParentId = null;
    activeReplyTargetName = '';
    replyingBar?.classList.add('hidden');
    if (composerInput) {
      composerInput.placeholder = `Comentar como ${leadFirstName}…`;
    }
  }

  replyingCancelBtn?.addEventListener('click', clearReplyingState);

  // 1. Dinâmica de Views: oscilação realista entre 1.500 e 1.700 pessoas (ritmo calmo)
  vslTimers.push(setInterval(() => {
    const delta = Math.floor(Math.random() * 21) - 10;
    viewers = Math.min(1700, Math.max(1500, viewers + delta));
    if (viewers >= 1690) viewers -= Math.floor(Math.random() * 12) + 3;
    if (viewers <= 1510) viewers += Math.floor(Math.random() * 12) + 3;

    reactions += Math.floor(Math.random() * 3) + 1;
    if (viewersEl) viewersEl.textContent = formatCount(viewers);
    if (reactionsEl) reactionsEl.textContent = formatCount(reactions);

    const badgeTypes = ['like', 'love', 'love', 'like', 'care'];
    spawnFloatingReaction(badgeTypes[Math.floor(Math.random() * badgeTypes.length)]);
  }, 3400));

  // 2. Sincronização Calma de Comentários + Threads Aninhadas com Comprovativos e Quebra de Objeções
  vslTimers.push(setInterval(() => {
    elapsedSeconds += 1;
    const currentVideoSecond = getVturbCurrentTime(elapsedSeconds);

    for (let i = 0; i < commentsSchedule.length; i++) {
      const item = commentsSchedule[i];
      const id = item.id || `c_${i}`;
      const targetSec = typeof item.timestamp === 'number' ? item.timestamp : i * 35;

      if (!renderedIds.has(id) && targetSec <= currentVideoSecond) {
        renderedIds.add(id);
        const insertedId = prependComment(item, i);

        // Inicia a conversa aninhada (Assistente com comprovativo + confirmação + perguntas/quebra de objeções)
        if (insertedId && Array.isArray(item.threadReplies) && item.threadReplies.length > 0) {
          runNestedThread(insertedId, item.text, item.threadReplies, 0);
        }
        break;
      }
    }
  }, 1000));

  // 3. Interação Real do Lead (Comentário Principal ou Resposta Aninhada) + Assistente Dentro da Mesma Thread
  composerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = (composerInput?.value || '').trim();
    if (!text) return;

    composerInput.value = '';
    leadInteractionCount += 1;

    let targetThreadId;
    if (activeReplyParentId && getRepliesContainer(activeReplyParentId)) {
      targetThreadId = activeReplyParentId;
      const mentionPrefix = activeReplyTargetName ? `<strong>@${escapeReceipt(activeReplyTargetName)}</strong> ` : '';
      appendReplyToComment(targetThreadId, {
        name: leadName,
        htmlText: `${mentionPrefix}${escapeReceipt(text)}`,
        text,
        likes: 1,
        isLead: true,
      });
      clearReplyingState();
    } else {
      targetThreadId = prependComment({
        name: leadName,
        text,
        likes: 1,
        isLead: true,
      });
    }
    spawnFloatingReaction('like');

    if (!targetThreadId) return;

    // Atraso humano realista: 4.5s a 5.8s para ler + 3.4s a 4.4s digitando DENTRO do comentário do lead
    const humanReadDelay = 4500 + Math.floor(Math.random() * 1300);
    const humanTypingDuration = 3400 + Math.floor(Math.random() * 1000);

    const replyHtml = buildAssistantReply(text, leadFirstName);
    const replyPayload = { htmlText: replyHtml, likes: 2 };

    // Só anexa foto de comprovativo se a pessoa comentou que já fez a verificação
    if (isVerificationDoneComment(text)) {
      replyPayload.image = RECEIPT_IMAGES[leadInteractionCount % RECEIPT_IMAGES.length];
    }

    const onAfterFirstReply = () => {
      // Gatilho de Suporte Humano na 2ª interação do lead (também aninhado na resposta do próprio lead!)
      if (leadInteractionCount === 2) {
        const waText = encodeURIComponent(
          `Olá! Meu nome é ${leadName}, estou na Live do Kwik Kwanza para liberar o meu saque de ${leadAmount} e gostaria de tirar uma dúvida.`
        );
        const whatsappUrl = `https://wa.me/${KWIK_WHATSAPP_NUMBER}?text=${waText}`;

        appendAssistantReplyWithTyping(
          targetThreadId,
          {
            htmlText: `<strong>@${escapeReceipt(leadFirstName)}</strong>, se preferir tirar alguma dúvida diretamente com um especialista humano da nossa equipa, toque abaixo para falar no WhatsApp Oficial:`,
            whatsappUrl,
            likes: 3,
          },
          5200,
          3400
        );
      }
    };

    appendAssistantReplyWithTyping(
      targetThreadId,
      replyPayload,
      humanReadDelay,
      humanTypingDuration,
      onAfterFirstReply
    );
  });

  // Bandeja de Reações Oficial do Facebook (Gosto, Adoro, Força, Uau)
  function applyUserReaction(type) {
    const config = {
      like: { label: 'Gosto', className: 'fb-action--liked', icon: FbIcons.badgeLike },
      love: { label: 'Adoro', className: 'fb-action--loved', icon: FbIcons.badgeLove },
      care: { label: 'Força', className: 'fb-action--cared', icon: FbIcons.badgeCare },
      wow:  { label: 'Uau',   className: 'fb-action--cared', icon: FbIcons.badgeWow },
    }[type] || { label: 'Gosto', className: 'fb-action--liked', icon: FbIcons.badgeLike };

    if (likeBtn) {
      likeBtn.className = `fb-action ${config.className}`;
      likeBtn.dataset.activeReaction = type;
    }
    if (likeBtnIcon) likeBtnIcon.innerHTML = config.icon;
    if (likeBtnLabel) likeBtnLabel.textContent = config.label;
    reactionTray?.classList.add('hidden');

    reactions += 1;
    if (reactionsEl) reactionsEl.textContent = formatCount(reactions);
    spawnFloatingReaction(type);
  }

  likeBtn?.addEventListener('click', () => {
    if (likeBtn.dataset.activeReaction) {
      reactionTray?.classList.toggle('hidden');
    } else {
      applyUserReaction('like');
    }
  });

  likeBtn?.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    reactionTray?.classList.remove('hidden');
  });

  reactionTray?.addEventListener('click', (e) => {
    const btn = e.target.closest('.fb-tray-btn');
    if (!btn) return;
    applyUserReaction(btn.dataset.react || 'like');
  });

  document.getElementById('fb-quick-like')?.addEventListener('click', () => {
    reactions += 1;
    if (reactionsEl) reactionsEl.textContent = formatCount(reactions);
    spawnFloatingReaction('like');
  });

  document.getElementById('fb-quick-love')?.addEventListener('click', () => {
    reactions += 1;
    if (reactionsEl) reactionsEl.textContent = formatCount(reactions);
    spawnFloatingReaction('love');
  });

  document.getElementById('fb-btn-comment')?.addEventListener('click', () => {
    clearReplyingState();
    composerInput?.focus();
  });

  document.getElementById('fb-btn-share')?.addEventListener('click', () => {
    shareCount += 1;
    if (shareCountEl) shareCountEl.textContent = formatCount(shareCount);
    const shareLabel = document.getElementById('fb-btn-share-label');
    if (shareLabel) {
      shareLabel.textContent = 'Partilhado!';
      setTimeout(() => { shareLabel.textContent = 'Partilhar'; }, 2000);
    }
    if (navigator.share) {
      navigator.share({ title: 'KWIK — Kwanza Instantâneo', url: window.location.href }).catch(() => {});
    }
  });

  listEl?.addEventListener('click', (e) => {
    // 1. Ampliar comprovativo IBAN em Lightbox
    const receiptCard = e.target.closest('.fb-comment__receipt-card');
    if (receiptCard) {
      const src = receiptCard.dataset.receiptSrc;
      if (src) {
        const overlay = document.getElementById('modal-overlay');
        if (overlay) {
          overlay.innerHTML = `
            <div class="fb-lightbox" id="fb-lightbox-bg" role="dialog" aria-modal="true" aria-label="Comprovativo de Transferência">
              <button type="button" class="fb-lightbox__close" id="fb-lightbox-close" aria-label="Fechar">${Icons.x}</button>
              <img class="fb-lightbox__img" src="${escapeReceipt(src)}" alt="Comprovativo de Transferência IBAN" />
            </div>
          `;
          overlay.classList.remove('hidden');
          overlay.style.display = 'flex';
          const closeLightbox = () => {
            overlay.classList.add('hidden');
            overlay.style.display = '';
            overlay.innerHTML = '';
          };
          document.getElementById('fb-lightbox-close')?.addEventListener('click', closeLightbox);
          document.getElementById('fb-lightbox-bg')?.addEventListener('click', (ev) => {
            if (ev.target.id === 'fb-lightbox-bg') closeLightbox();
          });
        }
      }
      return;
    }

    // 2. Clicar em "Responder" em qualquer comentário para responder dentro da thread
    const replyBtn = e.target.closest('.fb-comment__reply-btn');
    if (replyBtn) {
      activeReplyParentId = replyBtn.dataset.replyParent || null;
      activeReplyTargetName = replyBtn.dataset.replyName || '';
      if (replyingNameEl) replyingNameEl.textContent = activeReplyTargetName;
      replyingBar?.classList.remove('hidden');
      if (composerInput) {
        composerInput.placeholder = `Responder a ${activeReplyTargetName}…`;
        composerInput.focus();
      }
      return;
    }

    // 3. Curtir comentário / resposta
    const commentLikeBtn = e.target.closest('.fb-comment__like-btn');
    if (!commentLikeBtn) return;
    commentLikeBtn.classList.toggle('fb-comment__like-btn--active');
    spawnFloatingReaction('like');
  });
}

// ===== Router & Rendering =====
function renderPage() {
  clearVslTimers();
  const route = getCurrentRoute();
  const app = document.getElementById('app');

  let html = '';
  let bind = null;

  switch (route) {
    case '/':
      html = renderHome();
      bind = bindHome;
      break;
    case '/cadastro':
      html = renderCadastro();
      bind = bindCadastro;
      break;
    case '/saque':
      html = renderSaque();
      bind = bindSaque;
      break;
    case '/app':
      html = renderApp();
      bind = bindApp;
      break;
    case '/levantamento':
      html = renderLevantamento();
      bind = bindLevantamento;
      break;
    case '/saque-sucesso':
      html = renderSaqueSucesso();
      bind = bindSaqueSucesso;
      break;
    case '/vsl':
      html = renderVsl();
      bind = bindVsl;
      break;
    default:
      html = renderHome();
      bind = bindHome;
      break;
  }

  app.innerHTML = html;
  if (bind) bind();
  window.scrollTo(0, 0);
}

// Listen for hash changes
window.addEventListener('hashchange', renderPage);

// Initial render
document.addEventListener('DOMContentLoaded', renderPage);

// Make navigate available globally for inline onclick handlers
window.navigate = navigate;
