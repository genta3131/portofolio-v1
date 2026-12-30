import { OrthographicCamera, Vector3 } from "three";

// Orthographic projection lets each face use a flat, high-resolution texture.
// The faces stay sharp without a GPU or a WebGL context.
type Point = [number, number];
type Brush = CanvasRenderingContext2D;
export const view = { width: 720, height: 640, initialAngle: 35 };

function polygon(c: Brush, points: Point[], fill?: string | CanvasGradient, stroke?: string, width = 1) {
  c.beginPath();
  for (const p of points) c.lineTo(...p);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
}

function line(c: Brush, points: Point[], color: string, width = 1) {
  c.beginPath();
  for (const p of points) c.lineTo(...p);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}

function gradient(c: Brush, x: number, y: number, colors: string[]) {
  const g = c.createLinearGradient(0, 0, x, y);
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}

function glow(c: Brush, x: number, y: number, radius: number, color: string) {
  const g = c.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color);
  g.addColorStop(1, "transparent");
  c.fillStyle = g;
  c.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
}

function plate(inset: number, cut = 12): Point[] {
  const a = inset, b = 320 - inset;
  return [[a + cut,a],[b - cut,a],[b,a + cut],[b,b - cut],[b - cut,b],[a + cut,b],[a,b - cut],[a,a + cut]];
}

function texture(w: number, h: number, draw: (c: Brush) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w * 3;
  canvas.height = h * 3;
  const c = canvas.getContext("2d")!;
  c.scale(3,3);
  draw(c);
  return canvas;
}

function board(c: Brush, cpu: boolean) {
  polygon(c, plate(0), gradient(c, 220, 300, ["#185597","#103a76","#0a214c","#102e5a","#051530"]), "#a5eeff", 2);
  polygon(c, plate(5), undefined, "#419fe6", 1);
  polygon(c, plate(12), "#03255280", "#3276b7");
  for (let i = 16; i <= 304; i += 8) {
    line(c, [[i,16],[i,304]], "#58dfff22", .65);
    line(c, [[16,i],[304,i]], "#58dfff22", .65);
  }
  glow(c,160,160,205, cpu ? "#0398fa66" : "#00cbff");
  for (let side = 0; side < 4; side++) {
    c.translate(320, 0);
    c.rotate(Math.PI/2);
    for (let i = -8; i <= 8; i++) {
      const x = 160 + i * 7;
      const y = 36 + Math.abs(i) * 4;
      const end = x + i * 3;
      const stop = i % 3 === 0 ? 13 : 19 + (i + 8) % 4 * 6;
      line(c, [[x,106],[x,y],[end,y - Math.abs(i)*3],[end,stop]], i%3 === 0 ? "#72faff" : "#2995d3", i%3 === 0 ? 1.7 : 1);
      c.fillStyle = i%3 === 0 ? "#eaffff" : "#549ada";
      c.beginPath(); c.arc(end,stop,2.2,0,Math.PI*2); c.fill();
      c.fillStyle = "#84eaff";
      c.fillRect(x-1.4,88,2.8,11);
    }
    for (const radius of [6,3]) {
      c.fillStyle = radius === 6 ? "#062047" : "#72bbef";
      c.beginPath(); c.arc(22,22,radius,0,Math.PI*2); c.fill();
    }
    for (let i=0; i<8; i++) {
      c.fillStyle = i%3 ? "#236bbc" : "#3397d5";
      c.fillRect(34+i*4,20,2,10);
    }
    line(c, [[40,63],[40,45],[62,45],[96,79],[96,90]], "#47d7ff");
    line(c, [[35,63],[35,40],[68,40],[110,82]], "#46bdfc99");
  }
  if (!cpu) return;
  glow(c,160,160,120,"#00caff");
  polygon(c,plate(94,6),"#020c20","#ace9ff",2);
  polygon(c,plate(99,4),"#154b96","#50a8d6",2);
  polygon(c,plate(104,3),gradient(c,230,220,["#81fbff","#0084df","#012c69"]),"#7cffff",2);
  polygon(c,plate(110,2),"#041630","#56eaff",2);
  glow(c,160,160,70,"#00acff88");
  c.lineJoin = "round";
  c.lineCap = "round";
  line(c,[[145,142],[125,160],[145,178]],"#baffff",6);
  line(c,[[175,142],[195,160],[175,178]],"#baffff",6);
  line(c,[[166,134],[154,186]],"#baffff",6);
}

function rack(c: Brush, panel: boolean) {
  c.fillStyle = gradient(c,0,66, ["#19437d","#061b3f","#071831","#020a1b","#16417a"]);
  c.fillRect(0,0,320,66);
  for (const y of [3, 58]) {
    c.fillStyle = "#308df9";
    c.fillRect(0,y,320,4);
    c.fillStyle = "#80f4ff";
    c.fillRect(0,y,320,1.5);
  }
  c.strokeStyle = "#3d77ac"; c.lineWidth = 1;
  c.strokeRect(17,11,286,42);
  c.fillStyle = "#020e24"; c.fillRect(21,14,278,36);
  if (panel) {
    for (let i=0; i<6; i++) {
      c.strokeStyle = "#225b96";
      c.strokeRect(26+i*32,17,28,29);
      c.fillStyle = "#123961";
      c.fillRect(29+i*32,20,22,15);
      c.fillStyle = "#5291b3";
      c.fillRect(32+i*32,25,16,2);
      c.fillStyle = i===4 ? "#ffb559" : "#18e5ff";
      c.fillRect(30+i*32,39,5,3);
    }
    for (let i=0; i<8; i++) {
      c.fillStyle = i<5 ? "#43edff" : "#196197";
      c.fillRect(230+i*5,33,3,7);
    }
    c.fillStyle = "#7eeeff";
    c.fillRect(230,24,40,3);
    c.beginPath(); c.arc(286,32,4,0,Math.PI*2); c.fill();
    glow(c,286,32,15,"#1ceaff99");
  } else {
    for (let i=0; i<44; i++) {
      c.fillStyle = i%11===0 ? "#48b3ee" : "#215991";
      c.fillRect(26+i*5,20,2,24);
    }
    for (let i=0; i<3; i++) {
      c.fillStyle = i===0 ? "#54f6ff" : "#2584ce";
      c.fillRect(256+i*12,24,6,16);
    }
  }
  glow(c,140,0,150,"#0c73e53b");
}

export function createModel(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const camera = new OrthographicCamera(-360,360,320,-320,1,3000);
  const v = new Vector3();
  function project(x: number, y: number, z: number): Point {
    v.set(x-160,y,z-160).project(camera);
    return [360+360*v.x,320-320*v.y];
  }

  const top = texture(320,320, c => board(c,true));
  const lower = texture(320,320, c => board(c,false));
  const front = texture(320,66,c => rack(c,true));
  const side = texture(320,66,c => rack(c,false));
  const corners = plate(0);

  function mapped(image: HTMLCanvasElement, a: Point, b: Point, d: Point) {
    const w = image.width, h = image.height;
    ctx.save();
    ctx.transform((b[0]-a[0])/w, (b[1]-a[1])/w, (d[0]-a[0])/h, (d[1]-a[1])/h, ...a);
    ctx.drawImage(image,0,0);
    ctx.restore();
  }

  function layer(height: number, index: number, selected: boolean) {
    const ring = (y: number) => corners.map(([x,z]) => project(x,y,z));
    const upper = ring(height), bottom = ring(height-66);
    polygon(ctx,bottom,"#02163d");
    for (let i=0; i<8; i++) {
      const j=(i+1)%8;
      const a=upper[i], b=upper[j], d=bottom[i];
      if (a[0]<=b[0]) continue;
      const face=[b,a,d,bottom[j]];
      polygon(ctx,face,"#0a3876");
      if (i%2===0) mapped(i%4===0 ? front : side, b,a,bottom[j]);
      polygon(ctx,face,undefined,"#47b5ff",.95);
      if (i%2===0) {
        const [u,z] = corners[i], [x,w] = corners[j];
        const points = [project(u,height-61,z),project(x,height-61,w)];
        line(ctx,points,"#007aff80",10);
        line(ctx,points,"#0ccaff",4);
        line(ctx,points,"#bcffff",1.6);
      }
    }
    mapped(index===0 ? top : lower,project(0,height,0),project(320,height,0),project(0,height,320));
    polygon(ctx,upper,undefined,selected?"#efffff":"#79dfff",selected?3.2:1.4);
    if (selected) {
      ctx.save();
      ctx.shadowColor = "#06eaff"; ctx.shadowBlur = 18;
      polygon(ctx,upper,"#2ae7ff33","#a6ffff",2.5);
      ctx.restore();
    }
  }

  return function render(angle: number, spread: number, active: number) {
    const scale = Math.min(2.25, Math.max(1, (canvas.clientWidth * window.devicePixelRatio)/720));
    if (canvas.width !== Math.round(720*scale)) {
      canvas.width=Math.round(720*scale);
      canvas.height=Math.round(640*scale);
    }
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.clearRect(0,0,720,640);
    const yaw = angle*Math.PI/180;
    camera.position.set(1000*Math.sin(yaw),540,1000*Math.cos(yaw));
    camera.lookAt(0,0,0);
    camera.updateMatrixWorld();
    const levels = [45+spread,45,45-spread];
    ctx.save();
    ctx.setLineDash([4,5]);
    for (const x of [12,308]) for (const z of [12,308]) {
      line(ctx,[project(x,levels[0]+50,z),project(x,levels[2]-105,z)],"#48cfff88");
    }
    ctx.restore();
    for (let i=2; i>=0; i--) {
      const h = levels[i];
      layer(h, i, active===i);
      if (i>0) {
        const [x,y]=project(160,h,160);
        ctx.save();
        ctx.translate(x,y);
        ctx.scale(1,.48);
        glow(ctx,0,0,205,"#00d9ffbb");
        ctx.restore();
      }
    }
  };
}
