// 共有ボタン：使えるときだけ出す（スマホは共有シート、PCはURLをコピー）
(function () {
  var btn = document.getElementById('share');
  var toast = document.getElementById('toast');
  var url = 'https://noda.omusubi-machi.com/card/';
  if (!btn || !(navigator.share || (navigator.clipboard && window.isSecureContext))) return;
  btn.hidden = false;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(function () { toast.classList.remove('show'); }, 1800);
  }
  btn.addEventListener('click', function () {
    if (navigator.share) {
      navigator.share({ title: '野田 悠生 | デジタル名刺', url: url }).catch(function () {});
    } else {
      navigator.clipboard.writeText(url).then(function () { say('URLをコピーしました'); }, function () { say('コピーできませんでした'); });
    }
  });
})();
