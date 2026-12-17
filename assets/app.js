/* ============================================================
   UT box — 描画スクリプト
   data.js の内容を各ページに流し込みます。
   通常このファイルを編集する必要はありません。
   ============================================================ */
(function () {
  "use strict";

  var DATA = window.UTBOX_DATA || {};

  /* HTML エスケープ（データ内の < > & を安全に表示） */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* URL からドメイン名だけ取り出す */
  function host(url) {
    try { return new URL(url).hostname.replace(/^www\./, ""); }
    catch (e) { return ""; }
  }

  /* 件数表示 */
  function setCount(el, n) {
    if (el) el.textContent = String(n).padStart(2, "0") + " 件";
  }

  /* ---------- 1. サイト分析レポート ---------- */
  function renderReports() {
    var mount = document.getElementById("reports");
    if (!mount) return;
    var list = DATA.reports || [];

    if (!list.length) {
      mount.innerHTML =
        '<p class="note">まだレポートが登録されていません。' +
        '<code>assets/data.js</code> の reports に追加してください。</p>';
      return;
    }

    mount.innerHTML = list.map(function (r) {
      return '' +
        '<a class="rep" href="' + esc(r.file) + '">' +
          '<span class="rep__id">REPORT ' + esc(r.id) + '</span>' +
          '<span class="rep__title">' + esc(r.title) + '</span>' +
          '<p class="rep__note">' + esc(r.note) + '</p>' +
          '<span class="rep__foot">' +
            '<span>' + esc(r.date) + '</span>' +
            '<span class="rep__open">開く →</span>' +
          '</span>' +
        '</a>';
    }).join("");

    setCount(document.getElementById("reports-count"), list.length);
  }

  /* ---------- 2. ギャラリー（Web / デザイン共通） ---------- */
  function renderGallery(key) {
    var mount = document.getElementById("gallery");
    if (!mount) return;
    var groups = DATA[key] || [];
    var total = 0;

    mount.innerHTML = groups.map(function (g) {
      var items = g.items || [];
      total += items.length;

      var rows = items.map(function (it) {
        var h = host(it.url);
        return '' +
          '<li>' +
            '<a class="link" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">' +
              '<span class="link__name"><i class="link__dot"></i>' + esc(it.name) + '</span>' +
              '<span class="link__note">' + esc(it.note) + '</span>' +
              '<span class="link__host">' + esc(h) + ' ↗</span>' +
            '</a>' +
          '</li>';
      }).join("");

      return '' +
        '<section class="cat">' +
          '<div class="cat__head">' +
            '<h2>' + esc(g.category) + '</h2>' +
            '<span class="count">' + String(items.length).padStart(2, "0") + ' 件</span>' +
          '</div>' +
          '<ul class="links">' + rows + '</ul>' +
        '</section>';
    }).join("");

    setCount(document.getElementById("gallery-count"), total);
  }

  /* ---------- 起動 ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    if (page === "top")    renderReports();
    if (page === "web")    renderGallery("web");
    if (page === "design") renderGallery("design");
  });
})();
