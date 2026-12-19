/* Port Alder is drawn from authored geometry in world units. */
window.PortAlder = (() => {
  const W = 420, H = 420;
  const depth = (p) => p[0] * .47 + p[1] * .87;
  const project = ([x, y, z = 0]) => [125 + .82 * x - .50 * y, 27 + .30 * x + .69 * y - z];
  const rgba = (c, n) => 'rgb(' + c.match(/\w\w/g).map((v) => Math.min(255, Math.round(parseInt(v, 16) * n))).join(',') + ')';
  const surfaces = [], objects = [];
  const rect = (x, y, w, h, z = 0) => [[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]];
  function poly(ctx, points, fill, stroke) {
    ctx.beginPath();
    for (const [i, [x, y]] of points.entries()) i ? ctx.lineTo(x,y) : ctx.moveTo(x,y);
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = .7; ctx.stroke(); }
  }
  const worldPoly = (ctx, points, fill, stroke) => poly(ctx, points.map(project), fill, stroke);
  function line(ctx, points, color, width = 1, dash = []) {
    ctx.beginPath();
    for (const [i, p] of points.entries()) {
      const [x,y] = project(p);
      i ? ctx.lineTo(x,y) : ctx.moveTo(x,y);
    }
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]);
  }
  const surface = (x,y,w,h,color,z = 0) => surfaces.push((ctx) => worldPoly(ctx,rect(x,y,w,h,z),color));
  const add = (x,y,draw) => objects.push({ x,y,draw });
  function prism(ctx, x,y,z,w,d,h,color, angle = 0, shape = null) {
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const local = ([a,b]) => [x + cos*a - sin*b,y + sin*a + cos*b];
    const corners = shape || [[0,0],[w,0],[w,d],[0,d]];
    const low = corners.map((p) => [...local(p),z]);
    const high = low.map(([a,b]) => [a,b,z+h]);
    const sides = [];
    for (let i=0; i<low.length; i++) {
      const j = (i+1)%low.length;
      const pts = [low[i],low[j],high[j],high[i]];
      const face = pts.map(project);
      if (face[1][0] < face[0][0]) sides.push({ pts, color: rgba(color, .76 + .12 * (j%2)) });
    }
    for (const side of sides) worldPoly(ctx, side.pts, side.color);
    worldPoly(ctx, high, '#' + color);
  }
  function shadow(ctx,x,y,rx,ry) {
    const [a,b] = project([x,y]);
    ctx.fillStyle = '#192c2b35';
    ctx.beginPath(); ctx.ellipse(a+2,b+1,rx,ry,.13,0,Math.PI*2); ctx.fill();
  }
  function label(ctx,text,p,fill='#fff5d1',size=8) {
    const [x,y] = project(p);
    ctx.save(); ctx.translate(x,y); ctx.rotate(.35);
    ctx.font = `800 ${size}px Arial`; ctx.textAlign = 'center'; ctx.fillStyle = fill;
    ctx.fillText(text,0,0); ctx.restore();
  }

  surface(83,-200,450,526,'#c8c3a5');
  surface(86,-190,444,513,'#dad3ac');
  surface(87,-185,24,510,'#ece3c2');
  surface(104,213,45,110,'#b4b39a');
  surface(45,216,64,56,'#a47654');
  for (let y=219; y<272; y+=4) surface(45,y,67,1,'#d49b6e');
  surface(35,270,78,12,'#a47654');
  surface(87,285,60,38,'#c0b49b');
  surface(174,248,114,67,'#b8bc8d');
  surface(321,112,119,68,'#aeba8c');
  surface(173,99,106,76,'#c4bb9a');
  surface(179,212,58,28,'#c9c69e');
  surface(200,17,76,65,'#b8bc8d');
  surface(131,-190,50,512,'#f2dec0');
  surface(143,-190,26,512,'#5d6663');
  surface(130,176,405,30,'#eee0bc');
  surface(142,180,393,21,'#5d6663');
  surface(284,93,30,100,'#e2d1ad');
  surface(290,96,18,102,'#68706a');
  surface(318,187,19,116,'#657069');
  surface(146,294,186,17,'#657069');
  surface(110,233,49,12,'#7d8376');
  surface(103,295,52,23,'#858777');
  for (const y of [275,289,303,317]) {
    surfaces.push((ctx) => line(ctx, [[109,y],[136,y]], '#e8db9a',1));
  }
  surfaces.push((ctx) => {
    line(ctx,[[156,-100],[156,171]],'#e2c99a',1,[6,6]);
    line(ctx,[[156,200],[156,289]],'#e2c99a',1,[6,6]);
    line(ctx,[[168,190],[528,190]],'#eed798',1,[6,6]);
    line(ctx,[[299,96],[299,173]],'#d7c893',.9,[5,4]);
    line(ctx,[[173,302],[316,302]],'#d7c893',.8,[5,5]);
    for (const x of [136,140,144,148,152,156,160,164,168,172]) {
      line(ctx,[[x,210],[x,214]], '#eee2bb',1.7);
      line(ctx,[[x,168],[x,172]], '#eee2bb',1.7);
    }
    for (let y=215;y<316;y+=8) line(ctx, [[91,y],[104,y]], '#bfb695',.5);
  });

  function building(x,y,w,d,h,wall,roof,sign) {
    add(x+w/2,y+d*.83,(ctx) => {
      shadow(ctx,x+w*.64,y+d*.8,w*.46,d*.31);
      prism(ctx,x,y,0,w,d,h,wall);
      const glass = '#344f50';
      for (let a=6;a<=w-7;a+=12) {
        for (let z=9;z<h-5;z+=12) {
          worldPoly(ctx,[[x+a,y+d+.1,z],[x+a+6,y+d+.1,z],[x+a+6,y+d+.1,z+6],[x+a,y+d+.1,z+6]],glass);
          line(ctx,[[x+a,y+d+.2,z],[x+a+6,y+d+.2,z]],'#d7ba8d',.75);
        }
      }
      for (let b=6;b<=d-7;b+=11) {
        for (let z=9;z<h-5;z+=12)
          worldPoly(ctx,[[x+w+.1,y+b,z],[x+w+.1,y+b+5,z],[x+w+.1,y+b+5,z+6],[x+w+.1,y+b,z+6]],glass);
      }
      prism(ctx,x-2,y-2,h,w+4,d+4,4,roof);
      worldPoly(ctx,rect(x+3,y+3,w-6,d-6,h+4.1),rgba(roof, .92));
      prism(ctx,x+w*.27,y+5,h+4,10,8,4,'a8a58c');
      if (sign) {
        prism(ctx,x+2,y+d,h*.37,w-4,3,10,'244945');
        label(ctx,sign,[x+w/2,y+d+4,h*.37+3]);
      }
    });
  }
  building(107,19,27,39,38,'b78161','934e38');
  building(107,110,26,43,24,'e1b774','b3704b');
  building(182,33,61,37,50,'e6c184','a96d58','ALDER HOTEL');
  building(249,19,28,53,32,'c3886b','9a604d');
  building(287,38,52,43,54,'b2937a','635a50');
  building(347,25,61,51,62,'d3b88e','90836d');
  building(416,67,60,49,56,'bd8a6b','716354');
  building(202,109,49,62,31,'d39672','af674c');
  building(260,117,23,51,47,'cab585','79826c');
  building(319,102,46,39,38,'e2bf8e','96684d');
  building(366,105,43,45,60,'ca9c7d','a36850');
  building(384,157,52,22,24,'a9ae88','617b66');
  building(245,222,54,25,24,'deb98a','b36746','BAY MARKET');
  building(343,218,55,62,34,'c39e76','808576','HARBOR WORKS');
  building(406,220,93,70,29,'a6aa8d','6f8070');
  building(74,222,27,28,20,'e9b878','a7583b','FERRY');
  function tree(x,y,scale=1) {
    add(x,y,(ctx) => {
      shadow(ctx,x,y,9*scale,5*scale);
      prism(ctx,x-1.5,y-1.5,0,3,3,12*scale,'80694d');
      const p = project([x,y,15*scale]);
      const g=ctx.createRadialGradient(p[0]-3*scale,p[1]-6*scale,1,p[0]+1,p[1]+1,11*scale);
      g.addColorStop(0,'#a8bc77'); g.addColorStop(.55,'#779460'); g.addColorStop(1,'#4b6d51');
      ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(p[0],p[1],8*scale,11*scale,.15,0,Math.PI*2); ctx.fill();
    });
  }
  for (const [x,y,s] of [[100,170,1],[111,202,.8],[183,151,.9],[188,92,1.2],[258,96,.9],
    [333,153,1],[348,153,1.05],[365,171,.8],[410,185,.7],[178,228,.8],[211,222,.85],
    [193,270,1.14],[220,285,1.25],[259,271,1],[275,281,1.2],[277,316,.9],[183,319,.7],
    [102,284,.7],[87,304,.93],[135,324,.74],[343,308,1],[366,315,1.15],[403,318,1.1]]) tree(x,y,s);
  function lamp(x,y) {
    add(x,y,(ctx) => {
      line(ctx,[[x,y,0],[x,y,20],[x+4,y,20]],'#465453',1.2);
      prism(ctx,x+2,y-2,17,5,3,3,'f3d687');
    });
  }
  for (const [x,y] of [[138,112],[173,144],[136,226],[174,215],[235,205],[317,171],[347,205],[105,289],[174,311]]) lamp(x,y);
  add(31,257,(ctx) => {
    const hull = [[4,0],[25,0],[32,10],[32,78],[25,89],[5,89],[0,82],[0,9]];
    prism(ctx,36,198,-5,32,89,8,'b74d35',0,hull);
    prism(ctx,36,198,3,32,89,4,'e5ded0',0,hull);
    prism(ctx,40,211,7,23,58,7,'f6e7cb');
    prism(ctx,41,225,14,20,37,8,'394f4f');
    prism(ctx,39,222,22,24,42,3,'e0dfc8');
    prism(ctx,47,251,25,7,6,13,'9e523d');
    prism(ctx,46,250,38,9,8,2,'213b3c');
    label(ctx,'PA',[51,242,25.5],'#6e4c38',9);
  });

  function person(ctx,x,y,shirt,skin,walk=0) {
    shadow(ctx,x,y,4,2.5);
    prism(ctx,x-2.7,y-1,0,2,2,5+walk,'424a55');
    prism(ctx,x+.6,y-.2,0,2,2,5-walk,'424a55');
    prism(ctx,x-3.2,y-2.3,5,6,4,6,shirt);
    prism(ctx,x-4,y-.7,4.5,1.3,2,5,shirt);
    prism(ctx,x+2.4,y-.7,4.5,1.3,2,5,shirt);
    prism(ctx,x-2.1,y-1.7,11,4,3.5,3.8,skin);
    prism(ctx,x-2.2,y-1.8,14,4.3,3.7,1.4,'44332e');
    prism(ctx,x+3.6,y-.7,2.5,2,2.5,4.8,'a46f4e');
  }
  for (const [x,y,shirt,skin] of [[102,227,'d0a03a','986749'],[90,261,'376359','e6ae7c'],
    [177,164,'b34d37','c39363'],[214,208,'427e77','b77954'],[317,123,'9b623f','d8a66f'],
    [140,122,'77506d','ebbd89'],[258,257,'cf8347','86533f'],[179,277,'41676a','e3ab73']])
    add(x,y,(ctx) => person(ctx,x,y,shirt,skin));

  function taxi(ctx,x,y,angle,color) {
    const size=1.14;
    const cos=Math.cos(angle),sin=Math.sin(angle);
    const p=(a,b,z)=>[x+size*(a*cos-b*sin),y+size*(a*sin+b*cos),z*size];
    const part=(a,b,z,w,d,h,c,shape) => {
      const [a1,b1,z1]=p(a,b,z);
      prism(ctx,a1,b1,z1,w*size,d*size,h*size,c,angle,shape?.map(([x1,y1])=>[x1*size,y1*size]));
    };
    shadow(ctx,x,y,15,7);
    for (const a of [-6,5]) for (const b of [-5.5,4]) part(a,b,0,4.3,2,5,'243136');
    part(-10.6,-5.3,3,21.2,10.6,4.3,color,[[1,0],[19.5,0],[21.2,1.6],[21.2,9],[19.5,10.6],[1,10.6],[0,9],[0,1.6]]);
    const base=[p(-6,-4.45,7),p(6,-4.45,7),p(6,4.45,7),p(-6,4.45,7)];
    const roof=[p(-4.1,-3.8,12),p(3.6,-3.8,12),p(3.6,3.8,12),p(-4.1,3.8,12)];
    for(let i=0;i<4;i++) worldPoly(ctx,[base[i],base[(i+1)%4],roof[(i+1)%4],roof[i]], i%2 ? '#567982' : '#34535a');
    worldPoly(ctx,roof,'#'+color);
    part(-2,-2.7,12,4.5,5.4,2,'fff2ba');
    part(9.9,-4,4.4,1,2,1.4,'ffefc0');
    part(9.9,2,4.4,1,2,1.4,'ffefc0');
    part(-10.8,2.5,4.4,1,2,1.4,'b64131');
    line(ctx,[p(6.6,-3.3,7.32),p(9.2,-3.3,7.32)],'rgba(255,255,255,.64)',.9);
    for(let i=0;i<4;i++) {
      const a=-3+i*1.65;
      const b=Math.cos(angle+.8)>0 ? 5.38 : -5.38;
      worldPoly(ctx,[p(a,b,4),p(a+1.65,b,4),p(a+1.65,b,5.5),p(a,b,5.5)], i%2 ? '#ffe7a4' : '#57442c');
    }
  }

  function stand(ctx,state) {
    const covered=state.owned.includes('shelter');
    const bays=state.cabs.length;
    worldPoly(ctx,rect(98,280,50,42),'#737b6d');
    const slots=[302,316,287];
    for(let i=0;i<bays;i++) {
      const y=slots[i];
      worldPoly(ctx,rect(103,y-5.8,43,11.6),['#a19268','#65917d','#a47d60'][i]);
      line(ctx,[[104,y-6],[145,y-6]],'#f4e4aa',1.3);
      line(ctx,[[104,y+6],[145,y+6]],'#f4e4aa',1.3);
    }
    prism(ctx,91,285,0,11,36,2,'b7af8f');
    for (const y of [286,318]) prism(ctx,92,y,2,2.5,2.5,covered?19:13,'2d574b');
    if (covered) {
      for (const y of [286,318]) prism(ctx,107,y,2,2.5,2.5,19,'3a6653');
      prism(ctx,89,283,20,21,39,3.6,'357b64');
      for (const y of [288,295,302,309,316]) line(ctx,[[90,y,23.7],[109,y,23.7]],'#8cc6a6',.8);
      prism(ctx,92,289,3,4,25,7,'c6a77c');
    } else {
      prism(ctx,90,285,15,10,35,3,'b47c4c');
      prism(ctx,91,291,2,5,24,5,'cbb58e');
    }
    prism(ctx,92,316,covered?22:17,12,3.5,7,'244638');
    label(ctx,'TAXI',[98,320,covered?25:20],'#ffe2a1',5.7);
    if(state.owned.includes('radio')) {
      line(ctx,[[94,318,25],[94,318,36]],'#e8dfb5',1.5);
      line(ctx,[[89,318,33],[101,318,33]],'#d0c096',1.2);
    }
  }

  const crowds={
    market:[[234,218],[223,225],[240,250],[247,255],[258,250]],
    afternoon:[[88,257],[102,256],[107,230],[93,269],[132,223]],
    evening:[[278,173],[312,156],[319,146],[233,215],[110,219],[129,247],[175,130]]
  };

  const background = document.createElement('canvas');
  background.width=W*2; background.height=H*2;
  const back=background.getContext('2d'); back.scale(2,2);
  const water=back.createLinearGradient(0,0,320,400);
  water.addColorStop(0,'#8cbaa9'); water.addColorStop(.45,'#568b84'); water.addColorStop(1,'#286364');
  back.fillStyle=water; back.fillRect(0,0,W,H);
  let seed = 863;
  const random = () => { seed=(seed*16807)%2147483647; return seed/2147483647; };
  for (let i=0;i<730;i++) {
    const x=random()*W,y=random()*H,w=2+random()*16;
    back.strokeStyle=i%3===0?'#d2dfb94a':'#aed2bc25';
    back.beginPath(); back.moveTo(x,y); back.lineTo(x+w,y+w*.16); back.stroke();
  }
  surfaces.forEach((paint)=>paint(back));
  line(back,[[83,-180],[83,326],[530,326]],'#837966',4);
  line(back,[[83,-180],[83,325],[530,325]],'#e8d6ab',1);
  surfaces.length=0;
  const staticOrder=objects.sort((a,b)=>depth([a.x,a.y])-depth([b.x,b.y]));
  const staticCity = document.createElement('canvas');
  staticCity.width=W*2; staticCity.height=H*2;
  const city=staticCity.getContext('2d'); city.scale(2,2);
  staticOrder.forEach((item)=>item.draw(city));

  function paint(canvas,state) {
    const box = canvas.getBoundingClientRect();
    const ratio = Math.min(2, devicePixelRatio || 1);
    const w=Math.round(box.width*ratio),h=Math.round(box.height*ratio);
    if (!w || !h) return;
    if (canvas.width!==w || canvas.height!==h) { canvas.width=w; canvas.height=h; }
    const ctx=canvas.getContext('2d');
    ctx.setTransform(w/W,0,0,h/H,0,0);
    ctx.drawImage(background,0,0,W,H);
    ctx.lineJoin='round'; ctx.lineCap='round';
    const tone=Dispatch.shiftInfo(state.number).tone;
    for (const cab of state.cabs) {
      if (!cab.leg) continue;
      const { path, kind }=cab.leg;
      const rgb=kind==='empty'?'#ffd1ae':kind==='ride'?'#b8ebbf':'#ffe6a0';
      line(ctx,path,'#2d4b477d',5);
      line(ctx,path,rgb,2.7,kind==='ride'?[]:[5,4]);
      if(cab.queued!==null) {
        const next=state.calls[cab.queued];
        line(ctx,Dispatch.route(next.from,next.to,cab.id),'#50cf92',4,[4,9]);
      }
    }
    ctx.drawImage(staticCity,0,0,W,H);
    const tint={morning:'#ffd38a12',market:'#fff6bb0b',afternoon:'#fac48f27',evening:'#4c427c45'}[tone];
    ctx.fillStyle=tint; ctx.fillRect(0,0,W,H);
    stand(ctx,state);
    const moving = state.cabs.map((cab) => {
      const pos=Dispatch.pose(state,cab,state.motion ? cab.leg?.start ?? state.elapsed : state.elapsed);
      return { ...pos, draw:()=>taxi(ctx,pos.x,pos.y,pos.direction,['fac548','7dd7b4','ef9b69'][cab.id]) };
    });
    for(const [i,[x,y]] of (crowds[tone]||[]).entries()){
      moving.push({x,y,draw:()=>person(ctx,x,y,['a35443','5e6283','528a77','dbab55'][i%4],['d8a66f','95654b'][i%2])});
    }
    for (const call of state.calls) {
      const approaching = call.status==='reserved' && state.cabs.some((cab) =>
        cab.queued===call.id || (cab.leg?.id===call.id && cab.leg.kind==='pickup'));
      if (!Dispatch.activeCall(state,call) && !approaching) continue;
      const stop=Dispatch.stops[call.from], x=stop.x-6+(call.id%3)*3, y=stop.y+8;
      moving.push({x,y,draw:()=>person(ctx,x,y,call.id%2?'b64d47':'366962','be8a65')});
    }
    moving.sort((a,b)=>depth([a.x,a.y])-depth([b.x,b.y])).forEach((item)=>item.draw());
    if (tone==='evening') {
      for(const [x,y] of [[138,112],[173,144],[136,226],[174,215],[235,205],[317,171],[347,205]]) {
        const [cx,cy]=project([x+4,y,20]);
        const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,8);
        glow.addColorStop(0,'#ffe4a1a8'); glow.addColorStop(1,'#ffe4a100');
        ctx.fillStyle=glow; ctx.fillRect(cx-8,cy-8,16,16);
      }
    }
  }
  return { paint, marker: (id) => {
    const s=Dispatch.stops[id];
    const [x,y]=project([s.x,s.y,16]);
    return [x/W*100,y/H*100];
  }};
})();
