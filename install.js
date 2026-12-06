// Delipo "Get the app": install popup + permanent download space. Works with the site's own screens, no other file needed.
(function () {
  var cfg = window.DELIPO_CONFIG || {}, apk = cfg.apkUrl || '', dp = null;
  var ua = navigator.userAgent, ios = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var standalone = function () { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; };
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var css = document.createElement('style');
  css.textContent = '.dl-card{background:linear-gradient(120deg,#2340ff,#00b8ff 55%,#8b5cff);color:#fff;border-radius:16px;padding:16px;margin:0 0 14px;display:flex;gap:14px;align-items:center;box-shadow:0 6px 24px #2340ff33}.dl-card img{width:52px;height:52px;border-radius:12px;background:#fff;flex:none}.dl-card b{display:block;font-size:16px}.dl-card span{font-size:13px;opacity:.92}.dl-card .dl-b{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}.dl-btn{background:#fff;color:#2340ff;border:0;border-radius:10px;padding:9px 14px;font-weight:700;cursor:pointer;font-size:14px;text-decoration:none;display:inline-block}.dl-btn.g{background:#ffffff33;color:#fff}.dl-link{display:block;text-align:center;margin-top:12px;color:#2340ff;font-weight:600;font-size:13px;cursor:pointer;background:none;border:0;width:100%}.dl-pop{position:fixed;left:12px;right:12px;bottom:86px;max-width:460px;margin:auto;background:#fff;border:1px solid #e3e8fa;border-radius:16px;box-shadow:0 10px 40px #2340ff40;padding:14px;display:flex;gap:12px;align-items:center;z-index:90;animation:dlup .35s ease}@keyframes dlup{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}.dl-pop img{width:46px;height:46px;border-radius:11px;border:1px solid #e3e8fa;flex:none}.dl-pop b{display:block;color:#0f1535;font-size:15px}.dl-pop span{color:#6a7396;font-size:12.5px}.dl-pop .dl-b{margin-left:auto;display:flex;flex-direction:column;gap:6px}.dl-pop .dl-btn{background:linear-gradient(120deg,#2340ff,#00b8ff);color:#fff;padding:8px 14px}.dl-pop .dl-x{background:none;border:0;color:#6a7396;font-size:12px;cursor:pointer}.dl-md{position:fixed;inset:0;background:#0b0f2e99;z-index:100;display:grid;place-items:center;padding:16px}.dl-md div{background:#fff;color:#0f1535;border-radius:18px;max-width:380px;width:100%;padding:20px}.dl-md h3{margin-bottom:10px}.dl-md ol{padding-left:20px;line-height:1.8;color:#3b4366}';
  document.head.appendChild(css);

  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); dp = e; refresh(); popup(); });
  addEventListener('appinstalled', function () { dp = null; set('dl-done', '1'); document.querySelectorAll('.dl-pop,.dl-card').forEach(function (n) { n.remove(); }); });

  function modal(html) { var m = document.createElement('div'); m.className = 'dl-md'; m.innerHTML = '<div>' + html + '<button class="dl-btn" style="background:#2340ff;color:#fff;width:100%;margin-top:14px">Got it</button></div>'; m.onclick = function (e) { if (e.target === m || e.target.tagName === 'BUTTON') m.remove(); }; document.body.appendChild(m); }
  window.delipoInstall = function () {
    if (standalone()) return modal('<h3>Already installed</h3><p>You are using the Delipo app.</p>');
    if (dp) { dp.prompt(); dp.userChoice.finally(function () { dp = null; }); return; }
    if (ios) return modal('<h3>Add Delipo to your iPhone</h3><ol><li>Open this site in <b>Safari</b>.</li><li>Tap the <b>Share</b> button.</li><li>Choose <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li></ol>');
    modal('<h3>Install Delipo</h3><ol><li>Open this site in <b>Chrome</b> or <b>Edge</b>.</li><li>Open the browser menu (three dots).</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li></ol>');
  };

  function buttons() { return '<button class="dl-btn" onclick="delipoInstall()">Install app</button>' + (apk ? '<a class="dl-btn g" href="' + apk + '" download>Android APK</a>' : ''); }
  function card() { return '<div class="dl-card" id="dlcard"><img src="/icon-192.png" alt=""><div><b>Get the Delipo app</b><span>Shop faster from your home screen. Free, no app store needed.</span></div><div class="dl-b">' + buttons() + '</div></div>'; }
  function popup() {
    if (document.querySelector('.dl-pop') || standalone() || get('dl-done')) return;
    var t = +get('dl-x') || 0; if (Date.now() - t < 3 * 864e5) return;
    var p = document.createElement('div'); p.className = 'dl-pop'; p.setAttribute('role', 'dialog');
    p.innerHTML = '<img src="/icon-192.png" alt=""><div><b>Download the Delipo app</b><span>Install it on your phone in one tap.</span></div><div class="dl-b"><button class="dl-btn" id="dl-go">Install</button><button class="dl-x" id="dl-no">Not now</button></div>';
    document.body.appendChild(p);
    p.querySelector('#dl-go').onclick = function () { p.remove(); delipoInstall(); };
    p.querySelector('#dl-no').onclick = function () { set('dl-x', Date.now()); p.remove(); };
    setTimeout(function () { if (p.parentNode) p.remove(); }, 20000);
  }
  function refresh() {
    if (standalone()) return;
    var A = document.getElementById('app'); if (!A) return;
    var hero = A.querySelector('.hero');
    if (hero && !A.querySelector('#dlcard')) hero.insertAdjacentHTML('afterend', card());
    var au = A.querySelector('.auth .card');
    if (au && !au.querySelector('.dl-link')) au.insertAdjacentHTML('beforeend', '<button class="dl-link" onclick="delipoInstall()">⬇ Download the Delipo app</button>');
  }
  var busy = false;
  function boot() {
    var A = document.getElementById('app'); if (!A) return setTimeout(boot, 200);
    new MutationObserver(function () { if (busy) return; busy = true; setTimeout(function () { refresh(); busy = false; }, 50); }).observe(A, { childList: true });
    refresh();
    // iPhone and browsers that never fire the install event: still show the notification once the page is ready
    setTimeout(function () { if (!dp && (ios || cfg.demo) && !standalone()) popup(); }, 4000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
