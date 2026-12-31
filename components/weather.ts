// Coordinates are in half-resolution room pixels. Keep the weather behind
// the curtains, monitors and desk lamp in both versions of the room.
const lights = [[184,137], [240,116], [257,113], [311,140], [371,130], [482,148], [593,150], [618,155], [742,137]];
export function weather(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const drops = Array.from({ length: 148 }, () => ({
    x: Math.random()*710+118, y: Math.random()*300, speed: 95+Math.random()*180,
  }));

  function train(x: number, day: boolean) {
    const y = 244;
    ctx.fillStyle = day ? "#666994" : "#343265";
    ctx.fillRect(134,y+8,542,2);
    for (let i=0;i<7;i++) {
      const left = x - i*39;
      ctx.fillStyle = day ? "#a5abc5" : "#8f8abd";
      ctx.fillRect(left,y,38,8);
      ctx.fillStyle = "#d76770";
      ctx.fillRect(left,y+6,38,1);
      ctx.fillStyle = day ? "#474870" : "#272048";
      ctx.fillRect(left+1,y+1,36,4);
      for (let w=0;w<7;w++) {
        ctx.fillStyle = day ? "#cbeaff" : w%3 ? "#ffedb1" : "#e19e75";
        ctx.fillRect(left+2+w*5,y+2,3,2);
      }
    }
    ctx.fillStyle = "#fff6be";
    ctx.fillRect(x+36,y+5,3,2);
  }

  return function paint(time: number, day: boolean) {
    ctx.clearRect(0,0,768,512);
    ctx.save();
    train(Math.floor(time*104%1900)-90,day);
    if (!day) {
      ctx.fillStyle = "#f44489";
      for (const [x,y] of lights) {
        ctx.globalAlpha = .55 + .44*Math.sin(time*2+x);
        ctx.fillRect(x,y,2,2);
      }
      // A short trail fades behind the shooting star.
      const flight = time % 13;
      if (flight < 1.3) {
        ctx.fillStyle = "#fff9ee";
        for (let k=0;k<22;k++) {
          ctx.globalAlpha = (1-k/22)*Math.sin(flight/1.3*Math.PI);
          ctx.fillRect(Math.floor(539-flight*191)+k*2,Math.floor(12+flight*74-k*.8),2,1);
        }
      }
      ctx.fillStyle = "#cce5ff";
      for (const drop of drops) {
        const y = Math.floor((drop.y + time*drop.speed)%300);
        const x = Math.floor(drop.x - y*.14);
        ctx.globalAlpha = drop.speed/1100;
        ctx.fillRect(x,y,1,Math.floor(drop.speed/44));
      }
    } else {
      // Small stepped clouds and birds cross the daytime skyline.
      for (let i=0;i<5;i++) {
        const x = Math.floor((time*5+165*i)%830)-70, y = 26+(i*37)%76;
        ctx.fillStyle = "#fffdf182";
        ctx.fillRect(x,y,65,3);
        ctx.fillRect(x+10,y-3,45,3);
        ctx.fillRect(x+22,y-6,14,3);
      }
      for (let i=0;i<4;i++) {
        const x = Math.floor((time*21)%790)-18*i, y = 95 + Math.floor(Math.sin(time+i)*5) + (i%3)*9;
        const flap = Math.round(Math.sin(time*5+i)*2);
        ctx.fillStyle = "#565486";
        ctx.fillRect(x,y,3,1);
        ctx.fillRect(x-2,y-flap/2,2,1);
        ctx.fillRect(x+3,y-flap/2,2,1);
        ctx.fillRect(x-4,y-flap,2,1);
        ctx.fillRect(x+5,y-flap,2,1);
      }
    }
    ctx.restore();
  };
}
