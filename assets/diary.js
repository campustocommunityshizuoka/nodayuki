// 開発日誌の一覧：?tag=シミュレーション のようにタグでしぼりこむ。
// JavaScript が動かないときは、すべての日誌が表示されたまま。
(function () {
  var list = document.getElementById('entries');
  if (!list) return;
  var tag = new URLSearchParams(location.search).get('tag') || '';
  var shown = 0;
  list.querySelectorAll('.entry').forEach(function (li) {
    var tags = (li.getAttribute('data-tags') || '').split('|');
    var hit = !tag || tags.indexOf(tag) !== -1;
    li.hidden = !hit;
    if (hit) shown++;
  });
  document.querySelectorAll('.filter .chip').forEach(function (a) {
    if ((a.getAttribute('data-tag') || '') === tag) a.setAttribute('aria-current', 'true');
  });
  var none = document.getElementById('no-match');
  if (none) none.hidden = shown > 0;
})();
