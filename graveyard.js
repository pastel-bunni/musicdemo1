(function () {
  function back(x) { return 610 + 22 * Math.sin(x / 170); }
  function front(x) { return 705 + 16 * Math.sin(x / 230 + 2); }
  function hill(f, fill) {
    var d = "M0 800";
    for (var x = 0; x <= 1200; x += 20) d += "L" + x + " " + f(x).toFixed(1);
    return '<path fill="' + fill + '" d="' + d + 'L1200 800Z"/>';
  }
  var SHAPES = [
    "M-20 12V-40C-20 -66 20 -66 20 -40V12Z",
    "M-6 12V-44H-22V-56H-6V-74H6V-56H22V-44H6V12Z",
    "M-18 12V2H-11L-7 -70L0 -84L7 -70L11 2H18V12Z"
  ];
  function stones(f, scale, fill, edge, list) {
    return list.map(function (s) {
      return '<path fill="' + fill + '" stroke="' + edge + '" stroke-width="1.5" transform="translate(' + s[0] + ' ' + f(s[0]).toFixed(1) +
        ') rotate(' + s[2] + ') scale(' + scale + ')" d="' + SHAPES[s[1]] + '"/>';
    }).join("");
  }
  var mausoleum =
    '<g fill="#1a0b10" stroke="#6a2a3a" stroke-width="1.5">' +
    '<path d="M-92 12V0H-84V-10H84V0H92V12Z"/>' +
    '<path d="M-74 -10V-112H74V-10Z"/>' +
    '<path d="M-90 -112V-122H90V-112Z"/>' +
    '<path d="M-84 -122L0 -168L84 -122Z"/>' +
    '<path d="M-4 -166V-184H-14V-192H-4V-204H4V-192H14V-184H4V-166Z"/>' +
    '<path d="M-64 -10V-108H-50V-10ZM50 -10V-108H64V-10Z"/>' +
    '<circle cx="0" cy="-138" r="9"/>' +
    '<path fill="#050203" d="M-28 -10V-68C-28 -100 28 -100 28 -68V-10Z"/>' +
    '<path fill="none" d="M0 -92V-10M-14 -86V-10M14 -86V-10M-28 -48H28"/></g>';
  var angel =
    '<g fill="#2b1a20" stroke="#8a5563" stroke-width="1.5" stroke-linejoin="round">' +
    '<path d="M-44 12V-2H-36V-44H-42V-54H42V-44H36V-2H44V12Z"/>' +

    '<path d="M-8 -128C-30 -178 -62 -166 -58 -120C-56 -94 -50 -76 -40 -58L-34 -78L-28 -66L-24 -92L-14 -90Z"/>' +
    '<path d="M8 -128C30 -178 62 -166 58 -120C56 -94 50 -76 40 -58L34 -78L28 -66L24 -92L14 -90Z"/>' +

    '<path d="M-30 -54C-20 -76 -20 -104 -14 -126C-8 -138 8 -138 14 -126C20 -104 20 -76 30 -54Z"/>' +
    '<circle cx="0" cy="-138" r="13"/>' +
    '<path d="M-16 -118L-22 -100L-4 -126L0 -140L-7 -142L-9 -130ZM16 -118L22 -100L4 -126L0 -140L7 -142L9 -130Z"/>' +
    '<path fill="none" d="M-10 -98L-16 -54M2 -108L0 -54M12 -96L17 -54"/></g>';
  var fence = "";
  for (var x = 0; x <= 1200; x += 34) if (x < 500 || x > 700) fence += "M" + x + " 800V735l3-10 3 10V800Z";

  var bars = "";
  for (var b = 1; b < 10; b++) {
    var bx = 510 + b * 18, top = 735 - 60 * Math.sin(Math.PI * b / 10);
    bars += "M" + bx + " 800V" + (top - 12).toFixed(1);
  }
  var arch = "M510 735C540 690 570 675 600 675C630 675 660 690 690 735";
  var gates =
    '<g fill="none" stroke-linecap="round">' +
    ['stroke="#6a2a3a" stroke-width="7"', 'stroke="#000" stroke-width="4"'].map(function (look) {
      return '<path ' + look + ' d="' + bars + arch + 'M510 750H690M510 785H690M600 675V800"/>';
    }).join("") + '</g>' +
    '<path fill="#000" stroke="#6a2a3a" stroke-width="1.5" d="M492 800V715H488V705H514V715H510V800ZM690 800V715H686V705H712V715H708V800Z"/>' +
    '<g fill="#000" stroke="#6a2a3a" stroke-width="1.5"><circle cx="501" cy="697" r="8"/><circle cx="699" cy="697" r="8"/></g>';
  document.body.insertAdjacentHTML("afterbegin",
    '<svg id="yard" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
    '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050307"/><stop offset=".75" stop-color="#2a0710"/></linearGradient></defs>' +
    '<rect width="1200" height="800" fill="url(#sky)"/>' +
    stones(back, .7, "#1c0a10", "#4a1c28", [[40, 1, 4], [130, 0, -5], [350, 2, 2], [420, 0, -3], [520, 1, 6], [690, 0, 4], [760, 0, -2], [1090, 1, -6], [1165, 0, 3]]) +
    hill(back, "#1c0a10") +
    stones(front, 1, "#14070c", "#55212e", [[60, 2, -2], [140, 0, 6], [400, 1, -7], [470, 0, 3], [730, 0, -5], [1080, 0, 2], [1150, 1, 7]]) +
    '<path id="tree" stroke="#000" stroke-width="7" stroke-linecap="round" fill="none" d="M0 0Q12 -115 -2 -175M4 -105Q45 -130 55 -170M2 -135Q-35 -150 -45 -200"/>' +
    '<g id="angel">' + angel + '</g><g id="mausoleum">' + mausoleum + '</g>' +
    hill(front, "#0d0508") +
    '<path fill="#000" stroke="#6a2a3a" stroke-width="3" paint-order="stroke" d="' + fence + 'M0 750h500v5H0ZM700 750h500v5H700Z"/>' + gates + '</svg>' +
    '<div id="moon" aria-hidden="true"></div>');

  function place() {
    document.getElementById("tree").style.display = innerWidth <= 600 ? "none" : ""; 
    var half = Math.min(600, 400 * innerWidth / innerHeight);
    var scale = Math.max(.55, Math.min(1.15, half / 480));
    [["tree", -.88], ["angel", -.62], ["mausoleum", .62]].forEach(function (m) {
      var x = 600 + m[1] * half;
      document.getElementById(m[0]).setAttribute("transform", "translate(" + x + " " + front(x).toFixed(1) + ") scale(" + scale + ")");
    });
  }
  place();
  addEventListener("resize", place);
})();
