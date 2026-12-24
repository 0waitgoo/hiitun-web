(() => {
  const isEn = document.documentElement.lang.toLowerCase().startsWith('en');
  const t = isEn
    ? {
        rangeErr: 'Please enter an amount between $0.50 and $1,000.00 (up to 2 decimals).',
        emailErr: 'Please enter a valid email address to record your thanks & future bonus points.',
        opening: 'Opening Waffo checkout…',
        submit: (amt) => `Support $${amt} via Waffo`,
        fallback: 'Checkout did not open automatically?',
        fallbackLink: 'Click here to complete payment',
        fail: 'Unable to open checkout right now. Please try again in a moment.',
        themeLight: 'Light',
        themeDark: 'Dark'
      }
    : {
        rangeErr: '请输入 $0.50 – $1,000.00 之间的金额（最多两位小数）。',
        emailErr: '请填写有效邮箱（用于记录感谢及后续注册获赠积分）。',
        opening: '正在跳转 Waffo 安全收银台…',
        submit: (amt) => `支持 $${amt} · 前往 Waffo 付款`,
        fallback: '没有自动跳转到收银台？',
        fallbackLink: '点击这里继续完成付款',
        fail: '暂时无法打开收银台，请稍后再试。',
        themeLight: '浅色',
        themeDark: '深色'
      };

  const amountInput = document.getElementById('sponsor-amount');
  const emailInput = document.getElementById('sponsor-email');
  const form = document.getElementById('sponsor-form');
  const submitBtn = document.getElementById('sponsor-submit');
  const errorBox = document.getElementById('sponsor-error');
  const fallbackBox = document.getElementById('sponsor-fallback');
  const fallbackLink = document.getElementById('sponsor-fallback-link');
  const paidBanner = document.getElementById('sponsor-paid');
  const tiers = Array.from(document.querySelectorAll('.sponsor-tier'));
  const themeBtn = document.getElementById('sponsor-theme-toggle');

  if (new URLSearchParams(location.search).get('paid') === '1' && paidBanner) {
    paidBanner.classList.remove('hidden');
  }

  function syncThemeLabel() {
    if (!themeBtn) return;
    const isDark = document.documentElement.dataset.theme === 'dark';
    themeBtn.textContent = isDark ? `☀ ${t.themeLight}` : `🌙 ${t.themeDark}`;
  }
  syncThemeLabel();
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#070b16' : '#f8fbff');
      document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', next);
      try { localStorage.setItem('hiitun-site-theme', next); } catch {}
      syncThemeLabel();
    });
  }

  function getAmountCents() {
    const val = Number(amountInput?.value);
    if (!Number.isFinite(val)) return 0;
    return Math.round(val * 100);
  }

  function formatAmount(cents) {
    if (cents <= 0) return '0';
    return cents % 100 === 0 ? String(cents / 100) : (cents / 100).toFixed(2);
  }

  function showError(msg) {
    if (!errorBox) return;
    if (!msg) {
      errorBox.classList.add('hidden');
      errorBox.textContent = '';
      return;
    }
    errorBox.textContent = msg;
    errorBox.classList.remove('hidden');
  }

  function updateUI() {
    const cents = getAmountCents();
    tiers.forEach((btn) => {
      const tierCents = Math.round(Number(btn.dataset.amount) * 100);
      const active = tierCents === cents;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (submitBtn && !submitBtn.dataset.loading) {
      submitBtn.textContent = t.submit(formatAmount(cents > 0 ? cents : 500));
    }
  }

  tiers.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (amountInput) amountInput.value = btn.dataset.amount || '5';
      showError('');
      fallbackBox?.classList.add('hidden');
      updateUI();
    });
  });

  if (amountInput) {
    amountInput.addEventListener('input', () => {
      showError('');
      updateUI();
    });
  }

  updateUI();

  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!submitBtn || submitBtn.dataset.loading) return;
      showError('');
      fallbackBox?.classList.add('hidden');

      const amountCents = getAmountCents();
      if (!Number.isInteger(amountCents) || amountCents < 50 || amountCents > 100000) {
        showError(t.rangeErr);
        amountInput?.focus();
        return;
      }
      const email = (emailInput?.value || '').trim().toLowerCase();
      if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError(t.emailErr);
        emailInput?.focus();
        return;
      }

      submitBtn.dataset.loading = '1';
      submitBtn.disabled = true;
      submitBtn.textContent = t.opening;
      try {
        const res = await fetch('/api/waffo/tip/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amountCents, email })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.checkoutUrl) {
          throw new Error(data.message || t.fail);
        }
        if (fallbackLink && fallbackBox) {
          fallbackLink.href = data.checkoutUrl;
          fallbackBox.classList.remove('hidden');
          const prefix = fallbackBox.querySelector('span');
          if (prefix) prefix.textContent = t.fallback + ' ';
          fallbackLink.textContent = t.fallbackLink;
        }
        location.assign(data.checkoutUrl);
      } catch (err) {
        showError(err instanceof Error && err.message ? err.message : t.fail);
      } finally {
        delete submitBtn.dataset.loading;
        submitBtn.disabled = false;
        updateUI();
      }
    });
  }
})();
