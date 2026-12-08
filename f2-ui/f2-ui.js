/*! f2-ui.js 0.2.0 — hành vi tối thiểu cho F2 UI (theme, switch, tabs, dialog, tooltip). Không phụ thuộc thư viện.
 *  Dùng:  thẻ script nạp f2-ui.js → tự chạy F2UI.init() khi DOM sẵn sàng.
 *  React/Vue: không cần file này cho switch/tabs, hãy tự quản lý state và chỉ gán aria-* + class. */
(function (root) {
  'use strict';
  var KEY = 'f2-theme';
  var mq = root.matchMedia ? root.matchMedia('(prefers-color-scheme: dark)') : null;

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function resolve(mode) { return mode === 'dark' || (mode !== 'light' && mq && mq.matches) ? 'dark' : 'light'; }

  /** mode: 'light' | 'dark' | 'system'. Lưu lại và gắn class .dark / .light lên <html>. */
  function setTheme(mode) {
    var el = document.documentElement, r = resolve(mode);
    el.classList.toggle('dark', r === 'dark');
    el.classList.toggle('light', r === 'light');
    el.style.colorScheme = r;
    try { mode === 'system' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, mode); } catch (e) {}
    document.dispatchEvent(new CustomEvent('f2:theme', { detail: { mode: mode, resolved: r } }));
    return r;
  }
  function getTheme() { return stored() || 'system'; }
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { if (!stored()) setTheme('system'); });

  /** Switch: <button class="switch" role="switch" aria-checked="false"> — click/Space/Enter đổi trạng thái. */
  function initSwitch(el) {
    if (el.__f2) return; el.__f2 = 1;
    if (!el.hasAttribute('aria-checked')) el.setAttribute('aria-checked', 'false');
    el.addEventListener('click', function () {
      if (el.disabled) return;
      var on = el.getAttribute('aria-checked') !== 'true';
      el.setAttribute('aria-checked', String(on));
      el.dispatchEvent(new CustomEvent('f2:change', { bubbles: true, detail: { checked: on } }));
    });
  }

  /** Tabs: <div class="tabs" role="tablist"> các <button role="tab" aria-controls="id"> + <div role="tabpanel" id>. */
  function initTabs(list) {
    if (list.__f2) return; list.__f2 = 1;
    var tabs = [].slice.call(list.querySelectorAll('[role=tab]'));
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
      if (focus) t.focus();
      list.dispatchEvent(new CustomEvent('f2:change', { bubbles: true, detail: { tab: t.id || null } }));
    }
    var cur = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
    if (cur) select(cur, false);
    var vertical = list.getAttribute('aria-orientation') === 'vertical';
    list.addEventListener('click', function (e) { var t = e.target.closest('[role=tab]'); if (t && !t.disabled) select(t, false); });
    list.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(document.activeElement); if (i < 0) return;
      var prev = vertical ? 'ArrowUp' : 'ArrowLeft', next = vertical ? 'ArrowDown' : 'ArrowRight', n = tabs.length, j = -1;
      if (e.key === next) j = (i + 1) % n; else if (e.key === prev) j = (i - 1 + n) % n;
      else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = n - 1;
      if (j < 0) return;
      e.preventDefault();
      var k = j, guard = 0;
      while (tabs[k].disabled && guard++ < n) k = (k + (e.key === prev || e.key === 'End' ? -1 : 1) + n) % n;
      select(tabs[k], true);
    });
  }

  /** Dialog: <button data-f2-open="#id"> mở <dialog class="dialog" id>; <button data-f2-close> đóng. Esc do trình duyệt xử lý. */
  function initDialog(b) {
    if (b.__f2) return; b.__f2 = 1;
    b.addEventListener('click', function () {
      var d = document.querySelector(b.getAttribute('data-f2-open'));
      if (d && d.showModal && !d.open) d.showModal();
    });
  }
  function initClose(b) {
    if (b.__f2) return; b.__f2 = 1;
    b.addEventListener('click', function () { var d = b.closest('dialog'); if (d) d.close(b.getAttribute('data-f2-close') || ''); });
  }

  /** Tooltip: Esc ẩn tooltip đang hiện (WCAG 1.4.13). Gắn một lần cho cả trang. */
  var tipBound = false;
  function initTips() {
    if (tipBound) return; tipBound = true;
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var t = document.activeElement && document.activeElement.closest('[data-tip]');
      if (t) { t.setAttribute('data-tip-off', ''); var off = function () { t.removeAttribute('data-tip-off'); t.removeEventListener('blur', off); t.removeEventListener('mouseleave', off); }; t.addEventListener('blur', off); t.addEventListener('mouseleave', off); }
    });
  }

  /** Gắn hành vi cho mọi switch/tabs trong root (mặc định: cả trang). Gọi lại sau khi render thêm HTML. */
  function init(scope) {
    scope = scope || document;
    [].forEach.call(scope.querySelectorAll('.switch[role=switch]'), initSwitch);
    [].forEach.call(scope.querySelectorAll('.tabs[role=tablist]'), initTabs);
    [].forEach.call(scope.querySelectorAll('[data-f2-open]'), initDialog);
    [].forEach.call(scope.querySelectorAll('[data-f2-close]'), initClose);
    initTips();
    [].forEach.call(scope.querySelectorAll('[data-f2-theme]'), function (b) {
      if (b.__f2) return; b.__f2 = 1;
      b.addEventListener('click', function () { setTheme(b.getAttribute('data-f2-theme')); });
    });
  }

  root.F2UI = { init: init, setTheme: setTheme, getTheme: getTheme };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); });
  else init();
})(window);
