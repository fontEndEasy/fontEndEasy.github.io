/* AI效率派 · 中英文切换（纯静态，无依赖）
   用法：页面文本写成 <span class="zh">中文</span><span class="en">English</span>，
   本脚本负责切换 html[data-lang]，并记住访客的选择。 */
(function () {
  var KEY = 'aieff-lang';
  var root = document.documentElement;

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'en' ? 'en' : 'zh-CN');
    try { localStorage.setItem(KEY, lang); } catch (e) { /* 隐私模式下忽略 */ }

    /* 切换 <title> 与 meta description（如果声明了 data-zh / data-en） */
    var t = document.querySelector('title');
    if (t && t.dataset && t.dataset[lang]) t.textContent = t.dataset[lang];
    var md = document.querySelector('meta[name="description"]');
    if (md && md.dataset && md.dataset[lang]) md.setAttribute('content', md.dataset[lang]);

    /* 按钮文字：中文态显示 EN，英文态显示 中文 */
    var btns = document.querySelectorAll('.lang-toggle');
    for (var i = 0; i < btns.length; i++) {
      btns[i].textContent = (lang === 'en') ? '中文' : 'EN';
      btns[i].setAttribute('aria-label', lang === 'en' ? '切换到中文' : 'Switch to English');
    }
  }

  /* 初始化：读本地记忆，默认中文 */
  var saved = 'zh';
  try { saved = localStorage.getItem(KEY) || 'zh'; } catch (e) {}
  apply(saved);

  /* 绑定按钮 */
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('.lang-toggle') : null;
    if (!b) return;
    apply(root.getAttribute('data-lang') === 'en' ? 'zh' : 'en');
  });
})();
