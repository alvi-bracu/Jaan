// What the page shows before anyone uploads a picture.
//
// To show YOUR OWN picture to every visitor: add a file named photo.jpg next to
// index.html. A head-and-shoulders shot on a plain white background looks best.
// Then open your site, click "Set eyes", click both eyes and the chin, and paste
// the printed eyes/face lines into PHOTO_SETTINGS below.
window.PHOTO_SETTINGS = {
  eyes: [],
  face: { x: 0.5, y: 0.42, w: 0.18, h: 0.28 },
  wind: { x: 1, y: -0.2 }
};

// Settings for the built-in drawn portrait (used when there is no photo.jpg).
window.PORTRAIT_SETTINGS = {
  eyes: [
    { x: 0.43, y: 0.387, w: 0.085, h: 0.032 },
    { x: 0.57, y: 0.387, w: 0.085, h: 0.032 }
  ],
  face: { x: 0.5, y: 0.41, w: 0.175, h: 0.2 },
  wind: { x: 1, y: -0.2 },
  body: [[[0.08, 0.83], [0.4, 0.69], [0.6, 0.69], [0.92, 0.83], [1, 1], [0, 1]]]
};

window.DRAWN_PORTRAIT = (() => {
  const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const line = (d, color, width) => path(d, "none", `stroke="${color}" stroke-width="${width}" stroke-linecap="round"`);
  const eye = (x) =>
    path(`M${x - 25} 290Q${x} 272 ${x + 25} 290Q${x} 303 ${x - 25} 290Z`, "#f4e6df") +
    `<circle cx="${x}" cy="289" r="10" fill="#4a2618"/><circle cx="${x}" cy="289" r="5" fill="#120806"/>` +
    `<circle cx="${x + 4}" cy="285" r="3" fill="#fff"/>` +
    line(`M${x - 27} 289Q${x} 269 ${x + 27} 287`, "#1d0d09", 5) +
    line(`M${x - 29} 263Q${x} 249 ${x + 28} 260`, "#3a1f16", 7);
  let strands = "";
  for (let i = 0; i < 14; i++) {
    const l = 250 - i * 8, r = 350 + i * 8;
    strands += line(`M300 ${112 + i * 3}C${l - 40} ${150 + i * 6} ${190 - i * 5} 340 ${175 - i * 4 + (i % 3) * 14} ${600 - i * 7}`, "#8a5138", 3);
    strands += line(`M300 ${112 + i * 3}C${r + 40} ${150 + i * 6} ${420 + i * 6} 330 ${435 + i * 7 - (i % 3) * 14} ${600 - i * 9}`, "#8a5138", 3);
  }
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750">` +
    `<defs><radialGradient id="s" cx=".45" cy=".4" r=".65"><stop offset="0" stop-color="#ffd9bd"/>` +
    `<stop offset=".7" stop-color="#e5a882"/><stop offset="1" stop-color="#b06e52"/></radialGradient></defs>` +
    path("M300 90C180 90 150 200 155 310C160 430 90 500 110 620C170 660 230 610 250 520L360 520C390 620 470 660 545 590C480 520 450 440 448 300C445 170 400 90 300 90Z", "#4c2a20") +
    path("M260 370L255 500Q300 560 345 500L340 370Z", "#c88a68") +
    path("M45 750C60 620 150 575 255 525Q300 600 345 525C450 575 540 620 555 750Z", "#9c2746") +
    path("M300 140C225 140 192 210 195 290C198 380 250 448 300 450C350 448 402 380 405 290C408 210 375 140 300 140Z", "url(#s)") +
    eye(258) + eye(342) +
    line("M303 296Q298 330 288 345Q300 355 315 346", "#a5664b", 5) +
    path("M265 386Q285 372 300 382Q315 372 335 386Q300 394 265 386Z", "#a8394a") +
    path("M265 387Q300 395 335 387Q320 412 300 412Q280 412 265 387Z", "#cc5565") +
    path("M302 115C230 115 185 180 192 300C215 210 275 205 302 130C325 205 395 210 410 300C420 180 372 115 302 115Z", "#4c2a20") +
    strands + `</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
})();

window.PORTRAIT_SRC = window.DRAWN_PORTRAIT;   // my-portrait.js, if present, replaces this
