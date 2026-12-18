import * as THREE from "three";

export interface VillaTextures {
  travertine: THREE.CanvasTexture;
  travertineBump: THREE.CanvasTexture;
  marble: THREE.CanvasTexture;
  walnut: THREE.CanvasTexture;
  walnutBump: THREE.CanvasTexture;
  oak: THREE.CanvasTexture;
  boucle: THREE.CanvasTexture;
  tileGrid: THREE.CanvasTexture;
  hallTile: THREE.CanvasTexture;
  bathTile: THREE.CanvasTexture;
  linenWeave: THREE.CanvasTexture;
}

function makeCanvas(w = 512, h = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  return [canvas, ctx];
}

export function createVillaTextures(): VillaTextures {
  // 1. Honed Roman Travertine (#D4C6B2) + Bump Map
  const [travCanvas, travCtx] = makeCanvas(512, 512);
  const [travBumpCanvas, travBumpCtx] = makeCanvas(512, 512);
  travCtx.fillStyle = "#D4C6B2";
  travCtx.fillRect(0, 0, 512, 512);
  travBumpCtx.fillStyle = "#888888";
  travBumpCtx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 2) {
    const shade = 200 + Math.sin(y * 0.08) * 10 + (Math.random() - 0.5) * 10;
    travCtx.fillStyle = `rgba(${shade}, ${shade - 12}, ${shade - 28}, 0.35)`;
    travCtx.fillRect(0, y, 512, 2);
  }
  for (let i = 0; i < 500; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const len = 8 + Math.random() * 34;
    travCtx.fillStyle = i % 2 === 0 ? "rgba(135,116,94,0.22)" : "rgba(245,238,226,0.22)";
    travCtx.fillRect(x, y, len, 1.5);
    travBumpCtx.fillStyle = i % 2 === 0 ? "rgba(65,65,65,0.45)" : "rgba(190,190,190,0.3)";
    travBumpCtx.fillRect(x, y, len, 1.5);
  }
  travCtx.strokeStyle = "rgba(95,82,68,0.2)";
  travCtx.lineWidth = 1.5;
  travBumpCtx.strokeStyle = "#333333";
  travBumpCtx.lineWidth = 2;
  for (let y = 0; y < 512; y += 128) {
    travCtx.beginPath();
    travCtx.moveTo(0, y);
    travCtx.lineTo(512, y);
    travCtx.stroke();
    travBumpCtx.beginPath();
    travBumpCtx.moveTo(0, y);
    travBumpCtx.lineTo(512, y);
    travBumpCtx.stroke();
  }
  const travertine = new THREE.CanvasTexture(travCanvas);
  travertine.colorSpace = THREE.SRGBColorSpace;
  travertine.wrapS = travertine.wrapT = THREE.RepeatWrapping;
  travertine.repeat.set(3, 3);

  const travertineBump = new THREE.CanvasTexture(travBumpCanvas);
  travertineBump.wrapS = travertineBump.wrapT = THREE.RepeatWrapping;
  travertineBump.repeat.set(3, 3);

  // 2. Calacatta Marble (#F6F2EB)
  const [marbCanvas, marbCtx] = makeCanvas(512, 512);
  marbCtx.fillStyle = "#F6F2EB";
  marbCtx.fillRect(0, 0, 512, 512);
  for (let v = 0; v < 16; v++) {
    marbCtx.beginPath();
    let x = Math.random() * 512;
    let y = 0;
    marbCtx.moveTo(x, y);
    while (y < 512) {
      y += 16;
      x += (Math.random() - 0.45) * 28;
      marbCtx.lineTo(x, y);
    }
    marbCtx.strokeStyle =
      v % 3 === 0 ? "rgba(180,154,120,0.3)" : "rgba(145,136,125,0.22)";
    marbCtx.lineWidth = 1 + Math.random() * 2.5;
    marbCtx.stroke();
  }
  marbCtx.strokeStyle = "rgba(190,180,165,0.26)";
  marbCtx.lineWidth = 1;
  for (let g = 0; g < 512; g += 128) {
    marbCtx.strokeRect(g, 0, 128, 512);
    marbCtx.strokeRect(0, g, 512, 128);
  }
  const marble = new THREE.CanvasTexture(marbCanvas);
  marble.colorSpace = THREE.SRGBColorSpace;
  marble.wrapS = marble.wrapT = THREE.RepeatWrapping;
  marble.repeat.set(3, 3);

  // 3. Oiled American Walnut (#49382D) + Grain Bump
  const [walCanvas, walCtx] = makeCanvas(512, 512);
  const [walBumpCanvas, walBumpCtx] = makeCanvas(512, 512);
  walCtx.fillStyle = "#4B382C";
  walCtx.fillRect(0, 0, 512, 512);
  walBumpCtx.fillStyle = "#808080";
  walBumpCtx.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 3) {
    const wave = Math.sin(x * 0.12) * 10;
    walCtx.fillStyle =
      x % 6 === 0
        ? `rgba(42, 29, 21, ${0.22 + (wave + 10) * 0.01})`
        : "rgba(105, 78, 59, 0.18)";
    walCtx.fillRect(x, 0, 2, 512);
    walBumpCtx.fillStyle = x % 6 === 0 ? "rgba(50,50,50,0.35)" : "rgba(170,170,170,0.2)";
    walBumpCtx.fillRect(x, 0, 1.5, 512);
  }
  const walnut = new THREE.CanvasTexture(walCanvas);
  walnut.colorSpace = THREE.SRGBColorSpace;
  walnut.wrapS = walnut.wrapT = THREE.RepeatWrapping;
  walnut.repeat.set(2, 2);

  const walnutBump = new THREE.CanvasTexture(walBumpCanvas);
  walnutBump.wrapS = walnutBump.wrapT = THREE.RepeatWrapping;
  walnutBump.repeat.set(2, 2);

  // 4. Warm Engineered Oak Plank
  const [oakCanvas, oakCtx] = makeCanvas(512, 512);
  oakCtx.fillStyle = "#B89B78";
  oakCtx.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 3) {
    oakCtx.fillStyle = x % 9 === 0 ? "rgba(130,98,64,0.2)" : "rgba(218,196,164,0.16)";
    oakCtx.fillRect(x, 0, 2, 512);
  }
  oakCtx.strokeStyle = "rgba(92,68,42,0.35)";
  oakCtx.lineWidth = 2;
  for (let x = 0; x < 512; x += 64) {
    oakCtx.beginPath();
    oakCtx.moveTo(x, 0);
    oakCtx.lineTo(x, 512);
    oakCtx.stroke();
  }
  const oak = new THREE.CanvasTexture(oakCanvas);
  oak.colorSpace = THREE.SRGBColorSpace;
  oak.wrapS = oak.wrapT = THREE.RepeatWrapping;
  oak.repeat.set(3, 3);

  // 5. Belgian Ivory Bouclé (#EDE5D8)
  const [bouCanvas, bouCtx] = makeCanvas(256, 256);
  bouCtx.fillStyle = "#EDE5D8";
  bouCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    bouCtx.fillStyle =
      i % 2 === 0 ? "rgba(255,252,246,0.45)" : "rgba(195,182,162,0.35)";
    bouCtx.fillRect(x, y, 2, 2);
  }
  const boucle = new THREE.CanvasTexture(bouCanvas);
  boucle.colorSpace = THREE.SRGBColorSpace;
  boucle.wrapS = boucle.wrapT = THREE.RepeatWrapping;
  boucle.repeat.set(4, 4);

  // 6. Cool Pearl-Slate & Pewter Anti-Skid Porcelain Tiles (Dry Baths / Utility / Terrace)
  const [tileCanvas, tileCtx] = makeCanvas(512, 512);
  tileCtx.fillStyle = "#AEB4BA";
  tileCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      tileCtx.fillStyle = (row + col) % 2 === 0 ? "#B8BFC5" : "#A2A9B0";
      tileCtx.fillRect(col * 128 + 2, row * 128 + 2, 124, 124);
    }
  }
  for (let i = 0; i < 1600; i++) {
    tileCtx.fillStyle =
      i % 2 === 0 ? "rgba(255,255,255,0.16)" : "rgba(65,72,78,0.14)";
    tileCtx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }
  tileCtx.strokeStyle = "rgba(55,60,65,0.52)";
  tileCtx.lineWidth = 3;
  for (let g = 0; g <= 512; g += 128) {
    tileCtx.beginPath();
    tileCtx.moveTo(g, 0);
    tileCtx.lineTo(g, 512);
    tileCtx.stroke();
    tileCtx.beginPath();
    tileCtx.moveTo(0, g);
    tileCtx.lineTo(512, g);
    tileCtx.stroke();
  }
  const tileGrid = new THREE.CanvasTexture(tileCanvas);
  tileGrid.colorSpace = THREE.SRGBColorSpace;
  tileGrid.wrapS = tileGrid.wrapT = THREE.RepeatWrapping;
  tileGrid.repeat.set(3, 3);

  // 7. Honeycomb Warm Terracotta-Sandstone & Brass Inlay Porcelain Tiles (Living / Dining / Kitchen)
  const [hallCanvas, hallCtx] = makeCanvas(512, 512);
  hallCtx.fillStyle = "#E7D6C1";
  hallCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const shade = (row + col) % 2 === 0 ? "#EFE3D2" : "#DBC4A9";
      hallCtx.fillStyle = shade;
      hallCtx.fillRect(col * 128 + 3, row * 128 + 3, 122, 122);
      hallCtx.strokeStyle = "rgba(180,154,120,0.45)";
      hallCtx.lineWidth = 2.5;
      hallCtx.strokeRect(col * 128 + 12, row * 128 + 12, 104, 104);
    }
  }
  hallCtx.strokeStyle = "rgba(73,56,45,0.44)";
  hallCtx.lineWidth = 3;
  for (let g = 0; g <= 512; g += 128) {
    hallCtx.beginPath();
    hallCtx.moveTo(g, 0);
    hallCtx.lineTo(g, 512);
    hallCtx.stroke();
    hallCtx.beginPath();
    hallCtx.moveTo(0, g);
    hallCtx.lineTo(512, g);
    hallCtx.stroke();
  }
  const hallTile = new THREE.CanvasTexture(hallCanvas);
  hallTile.colorSpace = THREE.SRGBColorSpace;
  hallTile.wrapS = hallTile.wrapT = THREE.RepeatWrapping;
  hallTile.repeat.set(4, 6);

  // 8. Bold Aegean-Teal & Bronze Mosaic Bathroom Feature Tile
  const [bathCanvas, bathCtx] = makeCanvas(512, 512);
  bathCtx.fillStyle = "#1E383E";
  bathCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const isAccent = (row + col) % 2 === 0;
      bathCtx.fillStyle = isAccent ? "#2B4D55" : "#1B3338";
      bathCtx.fillRect(col * 64 + 2, row * 64 + 2, 60, 60);
      bathCtx.strokeStyle = "rgba(212,180,131,0.34)";
      bathCtx.lineWidth = 1.5;
      bathCtx.strokeRect(col * 64 + 6, row * 64 + 6, 52, 52);
    }
  }
  const bathTile = new THREE.CanvasTexture(bathCanvas);
  bathTile.colorSpace = THREE.SRGBColorSpace;
  bathTile.wrapS = bathTile.wrapT = THREE.RepeatWrapping;
  bathTile.repeat.set(2, 2);

  // 9. Woven Waffle Linen / Blanket Weave Texture
  const [linenCanvas, linenCtx] = makeCanvas(256, 256);
  linenCtx.fillStyle = "#DFD4C4";
  linenCtx.fillRect(0, 0, 256, 256);
  linenCtx.strokeStyle = "rgba(110,92,74,0.18)";
  linenCtx.lineWidth = 2;
  for (let p = 0; p < 256; p += 16) {
    linenCtx.beginPath();
    linenCtx.moveTo(p, 0);
    linenCtx.lineTo(p, 256);
    linenCtx.stroke();
    linenCtx.beginPath();
    linenCtx.moveTo(0, p);
    linenCtx.lineTo(256, p);
    linenCtx.stroke();
  }
  const linenWeave = new THREE.CanvasTexture(linenCanvas);
  linenWeave.colorSpace = THREE.SRGBColorSpace;
  linenWeave.wrapS = linenWeave.wrapT = THREE.RepeatWrapping;
  linenWeave.repeat.set(5, 5);

  return {
    travertine,
    travertineBump,
    marble,
    walnut,
    walnutBump,
    oak,
    boucle,
    tileGrid,
    hallTile,
    bathTile,
    linenWeave,
  };
}
