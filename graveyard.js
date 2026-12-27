(function () {
  function back(x) { return 610 + 22 * Math.sin(x / 170); }
  function front(x) { return 705 + 16 * Math.sin(x / 230 + 2); }
  function hill(f, fill) {
    var d = "M0 800";
    for (var x = 0; x <= 1200; x += 20) d += "L" + x + " " + f(x).toFixed(1);
    return '<path fill="' + fill + '" d="' + d + 'L1200 800Z"/>';
  }
  function stones(f, scale, fill, edge, xs) {
    return xs.map(function (x, i) {
      var d = i % 3 === 1
        ? "M-6 12V-44H-22V-56H-6V-74H6V-56H22V-44H6V12Z"
        : "M-20 12V-40C-20 -66 20 -66 20 -40V12Z";
      return '<path fill="' + fill + '" stroke="' + edge + '" stroke-width="1.5" transform="translate(' + x + ' ' + f(x).toFixed(1) +
        ') rotate(' + [-3, 0, 3][i % 3] + ') scale(' + scale + ')" d="' + d + '"/>';
    }).join("");
  }
  var fence = "";
  for (var x = 0; x <= 1200; x += 34) fence += "M" + x + " 800V735l3-10 3 10V800Z";
  document.body.insertAdjacentHTML("afterbegin",
    '<svg id="yard" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
    '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050307"/><stop offset=".75" stop-color="#2a0710"/></linearGradient></defs>' +
    '<rect width="1200" height="800" fill="url(#sky)"/>' +
    stones(back, .7, "#1c0a10", "#4a1c28", [90, 170, 300, 430, 790, 900, 1040, 1130]) +
    hill(back, "#1c0a10") +
    stones(front, 1, "#14070c", "#55212e", [60, 240, 350, 870, 990, 1140]) +
    hill(front, "#0d0508") +
    '<path stroke="#000" stroke-width="7" stroke-linecap="round" fill="none" d="M180 715Q192 620 178 545M184 625Q225 595 232 560M182 590Q145 570 138 530"/>' +
    '<path fill="#000" d="' + fence + 'M0 750h1200v5H0Z"/></svg>' +
    '<div id="moon" aria-hidden="true"></div>' +
    '<canvas id="rain" aria-hidden="true"></canvas>');

  var c = document.getElementById("rain"), g = c.getContext("2d"), drops = [];
  function size() {
    c.width = innerWidth; c.height = innerHeight;
    drops = [];
    for (var i = 0; i < innerWidth / 14; i++) drops.push({ x: Math.random() * c.width, y: Math.random() * c.height, r: 1 + Math.random() * 2.5, v: .5 + Math.random() * .8, s: Math.random() * 6.28 });
  }
  var last = 0;
  function draw(now) {
    requestAnimationFrame(draw);
    if (now - last < 32) return; // about 30 frames a second
    last = now || 0;
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = "rgba(255,255,255,.75)";
    g.beginPath();
    drops.forEach(function (d) {
      g.moveTo(d.x + d.r, d.y); g.arc(d.x, d.y, d.r, 0, 6.29);
      d.s += .02; d.y += d.v; d.x += Math.sin(d.s) * .4; // gentle sway
      if (d.y > c.height + 4) { d.y = -4; d.x = Math.random() * c.width; }
    });
    g.fill();
  }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    size(); addEventListener("resize", size); draw();
  }
})();
