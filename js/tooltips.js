/* Viewport-clamped hover / focus / long-press tooltips for map rooms, stairs, and pins. */
(function (global) {
  function createTooltip(options) {
    const isPlayer = !!options.isPlayer;
    const getPayload = options.getPayload || function () { return null; };
    const tip = document.createElement('div');
    tip.id = 'mapTooltip';
    tip.className = 'map-tooltip hidden';
    tip.setAttribute('role', 'tooltip');
    tip.setAttribute('data-testid', 'map-tooltip');
    document.body.appendChild(tip);

    let hideTimer = 0;
    let pressTimer = 0;
    let pressTarget = null;
    let pressX = 0;
    let pressY = 0;
    let suppressClick = false;
    let activeEl = null;

    function hide() {
      tip.classList.add('hidden');
      tip.innerHTML = '';
      activeEl = null;
    }

    function hideIfOrphaned() {
      if (activeEl && !document.contains(activeEl)) hide();
    }

    function scheduleHide() {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hide, 80);
    }

    function clamp(left, top) {
      const pad = 10;
      const rect = tip.getBoundingClientRect();
      const maxL = Math.max(pad, window.innerWidth - rect.width - pad);
      const maxT = Math.max(pad, window.innerHeight - rect.height - pad);
      return {
        left: Math.min(Math.max(pad, left), maxL),
        top: Math.min(Math.max(pad, top), maxT),
      };
    }

    function place(clientX, clientY) {
      tip.style.left = '0px';
      tip.style.top = '0px';
      const rect = tip.getBoundingClientRect();
      let left = clientX + 16;
      let top = clientY + 16;
      if (left + rect.width + 10 > window.innerWidth) left = clientX - rect.width - 16;
      if (top + rect.height + 10 > window.innerHeight) top = clientY - rect.height - 16;
      const pos = clamp(left, top);
      tip.style.left = pos.left + 'px';
      tip.style.top = pos.top + 'px';
    }

    function addLine(parent, text, cls) {
      const p = document.createElement('p');
      if (cls) p.className = cls;
      p.textContent = text;
      parent.appendChild(p);
      return p;
    }

    function renderPayload(payload) {
      tip.innerHTML = '';
      if (!payload) return false;
      const title = document.createElement('strong');
      title.className = 'tooltip-title';
      title.textContent = payload.title || '';
      tip.appendChild(title);
      if (payload.kicker) addLine(tip, payload.kicker, 'tooltip-kicker');
      if (payload.badges && payload.badges.length) {
        const row = document.createElement('div');
        row.className = 'tooltip-badges';
        payload.badges.forEach((badge) => {
          const span = document.createElement('span');
          span.className = 'tooltip-badge';
          span.textContent = badge;
          row.appendChild(span);
        });
        tip.appendChild(row);
      }
      (payload.lines || []).forEach((line) => addLine(tip, line, 'tooltip-line'));
      if (payload.preview) addLine(tip, payload.preview, 'tooltip-preview');
      return true;
    }

    function showFor(el, clientX, clientY) {
      const payload = getPayload(el, isPlayer);
      if (!payload || !renderPayload(payload)) {
        hide();
        return;
      }
      clearTimeout(hideTimer);
      tip.classList.remove('hidden');
      activeEl = el;
      const point = (clientX == null || clientY == null)
        ? el.getBoundingClientRect()
        : null;
      if (point) place(point.left + point.width / 2, point.top);
      else place(clientX, clientY);
    }

    function targetFrom(ev) {
      const node = ev.target;
      if (!node || !node.closest) return null;
      return node.closest('[data-tooltip-kind]');
    }

    function bind(root) {
      root.addEventListener('pointerover', (ev) => {
        if (ev.pointerType === 'touch') return;
        const el = targetFrom(ev);
        if (!el) {
          hide();
          return;
        }
        showFor(el, ev.clientX, ev.clientY);
      });
      root.addEventListener('pointermove', (ev) => {
        if (ev.pointerType === 'touch') return;
        if (!activeEl) return;
        const el = targetFrom(ev);
        if (el !== activeEl) return;
        place(ev.clientX, ev.clientY);
      });
      root.addEventListener('pointerout', (ev) => {
        if (ev.pointerType === 'touch') return;
        const el = targetFrom(ev);
        if (!el) return;
        const next = ev.relatedTarget && ev.relatedTarget.closest
          ? ev.relatedTarget.closest('[data-tooltip-kind]')
          : null;
        if (next === el) return;
        scheduleHide();
      });
      root.addEventListener('focusin', (ev) => {
        const el = targetFrom(ev);
        if (!el) return;
        showFor(el);
      });
      root.addEventListener('focusout', (ev) => {
        const el = targetFrom(ev);
        if (!el) return;
        scheduleHide();
      });

      root.addEventListener('pointerdown', (ev) => {
        if (ev.pointerType !== 'touch') return;
        const el = targetFrom(ev);
        pressTarget = el;
        pressX = ev.clientX;
        pressY = ev.clientY;
        suppressClick = false;
        clearTimeout(pressTimer);
        if (!el) {
          hide();
          return;
        }
        pressTimer = setTimeout(() => {
          suppressClick = true;
          showFor(el, pressX, pressY);
        }, 420);
      });
      root.addEventListener('pointermove', (ev) => {
        if (ev.pointerType !== 'touch' || !pressTarget) return;
        if (Math.hypot(ev.clientX - pressX, ev.clientY - pressY) > 10) {
          clearTimeout(pressTimer);
          pressTarget = null;
        }
      });
      const endPress = (ev) => {
        if (ev.pointerType && ev.pointerType !== 'touch') return;
        clearTimeout(pressTimer);
        pressTarget = null;
      };
      root.addEventListener('pointerup', endPress);
      root.addEventListener('pointercancel', endPress);
      root.addEventListener('click', (ev) => {
        if (!suppressClick) return;
        ev.preventDefault();
        ev.stopPropagation();
        suppressClick = false;
      }, true);

      window.addEventListener('scroll', hideIfOrphaned, true);
      window.addEventListener('resize', hideIfOrphaned);
    }

    return {
      bind,
      hide,
      showFor,
      element: tip,
      consumeClick() {
        if (!suppressClick) return false;
        suppressClick = false;
        return true;
      },
    };
  }

  global.RavenTooltips = { createTooltip };
})(window);
