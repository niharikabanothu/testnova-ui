// Adds a floating "All screens" button that returns to screens.html (the classic screen list) (skipped inside iframes such as the Phone/Laptop frames).
(function () {
  if (window.top !== window.self) return;
  function add() {
    if (document.getElementById('tn-home-link')) return;
    var s = document.createElement('style');
    s.textContent = '#tn-home-link{position:fixed;right:16px;bottom:72px;z-index:2147483000;display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:999px;background:linear-gradient(135deg,#3443C9,#5B4FE0);color:#fff!important;font:600 13px Inter,system-ui,sans-serif;text-decoration:none!important;box-shadow:0 8px 24px rgba(52,67,201,.35);transition:transform .15s}#tn-home-link:hover{transform:translateY(-2px)}#tn-home-link:focus-visible{outline:2px solid #fff;outline-offset:2px}@media print{#tn-home-link{display:none}}';
    document.head.appendChild(s);
    var a = document.createElement('a');
    a.id = 'tn-home-link'; a.href = 'screens.html';
    a.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>All screens';
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
