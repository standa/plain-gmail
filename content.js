// Plain for Gmail — tags Gmail's own elements so content.css can restyle them.
// It never moves, removes or creates Gmail DOM nodes; it only sets data-pg-* attributes.
(() => {
  const root = document.documentElement;
  const DAY = 86400000;
  let scheduled = false;
  let watchedMenu = null;

  const visible = (el) => !!el && el.offsetParent !== null;

  function setAttr(el, name, value) {
    if (value == null) {
      if (el.hasAttribute(name)) el.removeAttribute(name);
    } else if (el.getAttribute(name) !== value) {
      el.setAttribute(name, value);
    }
  }

  // "Today" | "Yesterday" | "Older" for a message row, or null if unknown.
  function groupOf(row, todayStart) {
    const span = row.querySelector('td.xW span[title]');
    if (!span) return null;
    const time = Date.parse(span.getAttribute('title'));
    if (Number.isNaN(time)) {
      // Non-English date format: Gmail shows a clock time only for today's mail.
      return /\d{1,2}[:.]\d{2}/.test(span.textContent) ? 'Today' : 'Older';
    }
    if (time >= todayStart) return 'Today';
    if (time >= todayStart - DAY) return 'Yesterday';
    return 'Older';
  }

  function hue(text) {
    let h = 0;
    for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) % 360;
    return String(h);
  }

  function decorateRows() {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    for (const body of document.querySelectorAll('table.zt > tbody')) {
      let previous = null;
      for (const row of body.querySelectorAll(':scope > tr.zA')) {
        const group = groupOf(row, todayStart);
        setAttr(row, 'data-pg-group', group && group !== previous ? group : null);
        if (group) previous = group;

        const cell = row.querySelector('td.oZ-x3');
        const sender = row.querySelector('td.yX [email]');
        if (cell && sender) {
          const name = (sender.getAttribute('name') || sender.textContent || '?').trim();
          const first = Array.from(name.replace(/^[^\p{L}\p{N}]+/u, ''))[0] || '?';
          setAttr(cell, 'data-pg-i', first.toUpperCase());
          const h = hue(sender.getAttribute('email') || name);
          if (cell.style.getPropertyValue('--pg-h') !== h) cell.style.setProperty('--pg-h', h);
        }
      }
    }
  }

  function decorateChrome() {
    const header = document.getElementById('gb');
    if (header) {
      const menu =
        header.querySelector('[aria-label="Main menu"]') ||
        header.querySelector('[role="button"][aria-expanded]');
      if (menu) {
        setAttr(menu, 'data-pg', 'menu');
        setAttr(root, 'data-pg-nav', menu.getAttribute('aria-expanded') === 'true' ? 'open' : 'closed');
        if (menu !== watchedMenu) {
          watchedMenu = menu;
          new MutationObserver(schedule).observe(menu, {
            attributes: true,
            attributeFilter: ['aria-expanded'],
          });
        }
      }
      const accounts = header.querySelectorAll('a[aria-label^="Google Account"], a[role="button"]');
      const account = accounts[accounts.length - 1];
      if (account) setAttr(account, 'data-pg', 'account');
    }

    // List view = the visible main pane holds a message table.
    const main = Array.from(document.querySelectorAll('[role="main"]')).find(visible);
    setAttr(root, 'data-pg-view', main && main.querySelector('table.zt') ? 'list' : 'other');

    // Reuse Gmail's own theme colour for the slide-out menu.
    if (document.body) {
      const bg = getComputedStyle(document.body).backgroundColor;
      if (root.style.getPropertyValue('--pg-bg') !== bg) root.style.setProperty('--pg-bg', bg);
    }
  }

  function run() {
    scheduled = false;
    try {
      decorateChrome();
      decorateRows();
    } catch (error) {
      console.warn('[Plain for Gmail]', error);
    }
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    setTimeout(() => requestAnimationFrame(run), 80);
  }

  // The folder menu is an overlay here: close it after picking a folder or clicking elsewhere.
  document.addEventListener(
    'click',
    (event) => {
      const menu = watchedMenu;
      if (!menu || !event.isTrusted || menu.getAttribute('aria-expanded') !== 'true') return;
      if (menu.contains(event.target)) return;
      const panel = event.target.closest('.aqn');
      if (panel && !event.target.closest('a[href]')) return;
      setTimeout(() => {
        if (menu.getAttribute('aria-expanded') === 'true') menu.click();
      }, 0);
    },
    true
  );

  new MutationObserver(schedule).observe(root, { childList: true, subtree: true });
  window.addEventListener('hashchange', schedule);
  // Regroup after midnight even if the tab sits untouched.
  setInterval(schedule, 10 * 60 * 1000);
  schedule();
})();
