(() => {
  // Floating Pill Nav Mobile Sheet
  const openBtn = document.getElementById('sheet-open-btn');
  const sheet = document.getElementById('mobile-sheet');

  if (openBtn && sheet) {
    const setOpen = (open) => {
      sheet.hidden = !open;
      openBtn.setAttribute('aria-expanded', String(open));
      openBtn.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    openBtn.addEventListener('click', () => setOpen(sheet.hidden));
    sheet.addEventListener('click', (e) => {
      if (e.target === sheet) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !sheet.hidden) {
        setOpen(false);
        openBtn.focus();
      }
    });
  }

  // Airport category filter
  const airportBar = document.getElementById('airport-filter-bar');
  const airportGrid = document.getElementById('airport-card-grid');
  if (airportBar && airportGrid) {
    airportBar.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      const val = btn.getAttribute('data-filter');
      airportBar.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
      airportGrid.querySelectorAll('[data-category]').forEach((card) => {
        card.hidden = val !== 'all' && card.getAttribute('data-category') !== val;
      });
    });
  }

  // Tutorial platform filter
  const tutorialBar = document.getElementById('tutorial-filter-bar');
  const tutorialGrid = document.getElementById('tutorial-grid');
  if (tutorialBar && tutorialGrid) {
    tutorialBar.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      const val = btn.getAttribute('data-filter');
      tutorialBar.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
      tutorialGrid.querySelectorAll('[data-platform]').forEach((item) => {
        item.hidden = val !== 'all' && item.getAttribute('data-platform') !== val;
      });
    });
  }

  // Ranking table multi-sort (rank / score / price / traffic)
  const rankingTable = document.getElementById('ranking-table');
  if (rankingTable) {
    const tbody = rankingTable.querySelector('tbody');
    const buttons = document.querySelectorAll('button[data-sort]');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-sort');
        buttons.forEach((b) => b.classList.toggle('active', b === btn));
        const rows = Array.from(tbody.querySelectorAll('tr'));
        rows.sort((a, b) => {
          if (mode === 'score') return Number(b.dataset.score) - Number(a.dataset.score);
          if (mode === 'price') return Number(a.dataset.price) - Number(b.dataset.price);
          if (mode === 'traffic') return Number(b.dataset.traffic) - Number(a.dataset.traffic);
          return Number(a.dataset.rank) - Number(b.dataset.rank);
        });
        rows.forEach((r) => tbody.appendChild(r));
      });
    });
  }
})();

(() => {
  // Reading progress bar (on article pages)
  const article = document.querySelector('.article-sheet');
  if (article) {
    const bar = document.createElement('div');
    bar.className = 'read-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.prepend(bar);

    const updateBar = () => {
      const rect = article.getBoundingClientRect();
      const total = Math.max(1, article.offsetHeight - window.innerHeight * 0.6);
      const passed = Math.min(total, Math.max(0, -rect.top));
      bar.style.width = `${Math.round((passed / total) * 100)}%`;
    };
    window.addEventListener('scroll', updateBar, { passive: true });
    updateBar();
  }

  // Back-to-top floating button (sitewide)
  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-top';
  topBtn.setAttribute('aria-label', '返回顶部');
  topBtn.title = '返回顶部';
  topBtn.textContent = '↑';
  document.body.appendChild(topBtn);

  const toggleTop = () => {
    topBtn.classList.toggle('visible', window.scrollY > 360);
  };
  window.addEventListener('scroll', toggleTop, { passive: true });
  toggleTop();

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

(() => {
  // Professional Contact Modal (Gmail + Telegram)
  const trigger = document.getElementById('contact-open-btn');
  if (!trigger) return;

  const GMAIL = 'xintangtang888@gmail.com';
  const TLG_HANDLE = '@xintangtang';
  const TLG_URL = 'https://t.me/xintangtang';
  const prefix = trigger.getAttribute('data-prefix') || '';

  const modal = document.createElement('div');
  modal.id = 'contact-modal';
  modal.className = 'contact-modal';
  modal.hidden = true;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'contact-modal-title');
  modal.innerHTML = `
    <div class="contact-modal-dialog">
      <button type="button" class="contact-modal-close" id="contact-close-btn" aria-label="关闭联络窗口">✕</button>
      <div class="contact-modal-eyebrow">Contact · ClashPro</div>
      <h2 id="contact-modal-title">联络我们</h2>
      <p class="contact-modal-sub">
        欢迎通过以下官方渠道联系 <strong>ClashPro 编辑部</strong>，处理品牌收录核验、套餐与价格勘误、商务合作或内容建议。通常于 24 小时内回复。
      </p>
      <div class="contact-cards">
        <div class="contact-card">
          <div class="contact-card-top">
            <span class="contact-ico gmail" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                <path d="m22 7-10 6L2 7"></path>
              </svg>
            </span>
            <div>
              <div class="contact-card-label">GMAIL 官方邮箱</div>
              <div class="contact-card-value mono">${GMAIL}</div>
            </div>
          </div>
          <div class="contact-card-actions">
            <a class="btn btn-primary" href="mailto:${GMAIL}?subject=${encodeURIComponent('clashpro.blog 联络咨询')}">发送邮件 ↗</a>
            <button type="button" class="btn btn-secondary" data-copy="${GMAIL}">复制邮箱</button>
          </div>
        </div>
        <div class="contact-card">
          <div class="contact-card-top">
            <span class="contact-ico tlg" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m22 2-7 20-4-9-9-4Z"></path>
                <path d="M22 2 11 13"></path>
              </svg>
            </span>
            <div>
              <div class="contact-card-label">TELEGRAM 在线联络</div>
              <div class="contact-card-value mono">${TLG_HANDLE}</div>
            </div>
          </div>
          <div class="contact-card-actions">
            <a class="btn btn-primary" href="${TLG_URL}" target="_blank" rel="noopener noreferrer">打开 Telegram ↗</a>
            <button type="button" class="btn btn-secondary" data-copy="${TLG_HANDLE}">复制账号</button>
          </div>
        </div>
      </div>
      <div class="contact-modal-note">
        <span>安全提示：请勿发送订阅链接、密码或支付凭证。</span>
        <a href="${prefix}contact.html">查看完整说明 →</a>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const closeBtn = modal.querySelector('#contact-close-btn');
  const setOpen = (open) => {
    modal.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && closeBtn) closeBtn.focus();
  };

  trigger.addEventListener('click', () => setOpen(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      setOpen(false);
      trigger.focus();
    }
  });

  // One-click copy with file:// fallback
  modal.addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-copy]');
    if (!btn) return;
    const text = btn.getAttribute('data-copy') || '';
    const original = btn.textContent;
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {}
    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand('copy'); } catch {}
      document.body.removeChild(ta);
    }
    btn.textContent = ok ? '已复制 ✓' : '请手动复制';
    setTimeout(() => { btn.textContent = original; }, 1800);
  });
})();

(() => {
  // Attach data-label to all .data-table cells for clean mobile card view (no horizontal scrollbars)
  document.querySelectorAll('table.data-table').forEach((table) => {
    const headers = Array.from(table.querySelectorAll('thead th')).map((th) => th.textContent.trim());
    if (!headers.length) return;
    table.querySelectorAll('tbody tr').forEach((row) => {
      Array.from(row.children).forEach((cell, i) => {
        if (!cell.hasAttribute('data-label') && headers[i]) {
          cell.setAttribute('data-label', headers[i]);
        }
      });
    });
  });
})();
