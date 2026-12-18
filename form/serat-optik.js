/* Hiasan serat optik di sisi kiri dan kanan halaman (hanya tampil di layar lebar).
   Pasang: <script src="serat-optik.js" data-lebar="720" defer></script> sebelum </body>
   data-lebar = lebar kolom isi halaman dalam piksel; hiasan mengisi ruang kosong di kiri-kanannya. */
(function () {
  if (document.getElementById('serat-css')) return;
  var tag = document.currentScript;
  var lebar = (tag && tag.getAttribute('data-lebar')) || 720;

  var css =
    ':root{--lebar-kolom:' + lebar + 'px}' +
    '.serat{display:none;position:fixed;top:0;bottom:0;z-index:0;pointer-events:none;overflow:hidden;' +
      'width:calc((100vw - var(--lebar-kolom)) / 2)}' +
    '@media (min-width:1000px){.serat{display:block}}' +
    '.serat.kiri{left:0;background:linear-gradient(90deg,#040a38 0%,rgba(10,74,134,.85) 65%,rgba(0,160,227,.0) 100%);' +
      '-webkit-mask-image:linear-gradient(90deg,#000 62%,transparent);mask-image:linear-gradient(90deg,#000 62%,transparent)}' +
    '.serat.kanan{right:0;background:linear-gradient(270deg,#040a38 0%,rgba(10,74,134,.85) 65%,rgba(0,160,227,.0) 100%);' +
      '-webkit-mask-image:linear-gradient(270deg,#000 62%,transparent);mask-image:linear-gradient(270deg,#000 62%,transparent)}' +
    '.serat svg{position:absolute;inset:0;width:100%;height:100%}' +
    '.serat.kanan svg{transform:scaleX(-1)}' +
    '.serat .s{fill:none;stroke-width:2.2;stroke-linecap:round;opacity:.38}' +
    '.serat .p{fill:none;stroke-width:3.4;stroke-linecap:round;stroke-dasharray:16 304;stroke-dashoffset:320;' +
      'filter:drop-shadow(0 0 5px currentColor) drop-shadow(0 0 12px currentColor);animation:serat-aliran var(--d) linear infinite;animation-delay:var(--w)}' +
    '@keyframes serat-aliran{to{stroke-dashoffset:0}}' +
    '.serat .cap{position:absolute;top:50%;left:22px;writing-mode:vertical-rl;transform:translateY(-50%) rotate(180deg);' +
      'color:#bfe3ff;font:800 13px/1 system-ui,sans-serif;letter-spacing:.55em;white-space:nowrap;opacity:.85}' +
    '.serat.kanan .cap{left:auto;right:22px;transform:translateY(-50%)}' +
    '.serat .titik{position:absolute;bottom:26px;left:22px;display:flex;gap:6px}' +
    '.serat.kanan .titik{left:auto;right:22px}' +
    '.serat .titik i{width:8px;height:8px;border-radius:50%;background:currentColor;box-shadow:0 0 8px currentColor}' +
    '@media (prefers-reduced-motion:reduce){.serat .p{animation:none;stroke-dashoffset:200}}';

  var st = document.createElement('style');
  st.id = 'serat-css';
  st.textContent = css;
  document.head.appendChild(st);

  // warna serat mengikuti kode warna kabel fiber optik
  var warna = ['#00b4ff', '#ff8a00', '#19d36b', '#ff3d81', '#a259ff', '#ffe14a', '#00e5d1', '#ff5a45'];
  function strand(i) {
    var x = 30 + i * 36;
    var a = 46 * Math.sin(i * 1.7), b = 62 * Math.cos(i * 1.1), c = 54 * Math.sin(i * 0.8 + 2);
    return 'M' + x + ' -20 C' + (x + a) + ' 160 ' + (x - b) + ' 330 ' + (x + c) + ' 520 ' +
           'S' + (x - a) + ' 820 ' + (x + b / 2) + ' 1020';
  }
  var garis = '';
  warna.forEach(function (w, i) {
    var d = strand(i);
    garis += '<path class="s" d="' + d + '" stroke="' + w + '"/>' +
             '<path class="p" d="' + d + '" stroke="' + w + '" style="color:' + w +
             ';--d:' + (5 + (i % 4) * 1.3).toFixed(1) + 's;--w:-' + (i * 0.9).toFixed(1) + 's"/>';
  });
  var titik = warna.slice(0, 5).map(function (w) { return '<i style="color:' + w + '"></i>'; }).join('');

  function panel(kelas) {
    return '<div class="serat ' + kelas + '" aria-hidden="true">' +
      '<svg viewBox="0 0 320 1000" preserveAspectRatio="xMidYMid slice">' + garis + '</svg>' +
      '<div class="cap">FIBER OPTIC</div><div class="titik">' + titik + '</div></div>';
  }
  document.body.insertAdjacentHTML('afterbegin', panel('kiri') + panel('kanan'));
})();
