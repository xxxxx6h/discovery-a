// 贴纸插画与封面共用一套轮廓、配色和几何图形。
const art = (() => {
  const ink = '#261e40', white = '#fffef9', lemon = '#ffdf56', violet = '#8858ff', pink = '#ff789c';
  const svg = (body, box = '0 0 160 100', width = 3.4) =>
    `<svg aria-hidden="true" focusable="false" viewBox="${box}" fill="${ink}" stroke="${ink}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
  const p = (d, color = 'none', stroke = ink, w = '') =>
    `<path d="${d}" fill="${color}" stroke="${stroke}" ${w ? 'stroke-width="'+w+'"' : ''}/>`;
  const oval = (x,y,rx,ry,c=ink,s='none') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}"/>`;
  const rect = (x,y,w,h,r,c,s=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const at = (x,y,r,z,body) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${z})">${body}</g>`;
  const shine = (x,y,z=1,c=white,r=0) => at(x,y,r,z,p('M0 -12 Q1 -2 10 0Q1 2 0 12Q-2 2 -10 0Q-1 -2 0 -12',c,ink,2.5));
  const star = (x,y,z,c=lemon,r=-12) => at(x,y,r,z,p('M-3 -14Q0 -21 3 -14L7 -7L15 -6Q22 -5 16 1L10 6L11 14Q12 21 5 17L0 14L-7 17Q-14 20 -12 12L-11 6L-17 0Q-22 -6 -14 -6L-7 -7Z', c));
  const face = (x,y,z=1) => at(x,y,0,z,
    oval(-19,5,6,3.8,'#ff8290')+oval(19,5,6,3.8,'#ff8290')+
    oval(-12,-1,3.2,5.3)+oval(12,-1,3.2,5.3)+p('M-5 3Q0 11 5 3'));
  const flower = at(0,0,0,1,p('M-6 -6C-6 -17 7 -16 6 -6C17 -9 18 4 9 5C15 14 3 19 0 10C-5 19 -15 12 -9 4C-19 1 -15 -10 -6 -6Z',white,ink,2.6)+oval(0,1,4.6,4.6,lemon,ink));
  const slime = at(78,55,-8,1,
    p('M-41 14C-41 3 -33 1 -31 -10C-24 -43 22 -44 31 -11C35 2 45 2 43 16C41 30 23 30 16 27Q0 33 -16 27C-30 32 -42 25 -41 14Z','#ffad26')+
    p('M-39 12C-39 4 -31 2 -29 -10C-22 -40 20 -41 29 -10C31 -2 38 3 39 8C36 21 20 20 14 18Q-2 25 -16 18Q-35 23 -39 12','#ffdc42','none')+
    p('M-20 -13Q-17 -19 -10 -21','none',white,5)+oval(-24,-5,2.6,2.6,white)+face(1,3)+at(23,-26,17,1,flower));
  const cube = at(80,51,10,1,
    p('M0 -42L39 -21V21L0 42L-39 21V-21Z','#62debd')+
    p('M0 0L39 -21V21L0 42Z','#5c9fee')+p('M0 0L39 -21L0 -42L-39 -21Z','#fbffec')+
    p('M0 0L-19.5 -10.5L0 -21L19.5 -10.5Z',lemon)+
    p('M-39 -21L-19.5 -10.5V10.5L-39 0Z','#9c7fff')+
    p('M19.5 -10.5L39 -21V0L19.5 10.5Z','#ff8c79')+
    p('M0 21L19.5 10.5V31.5L0 42Z','#ffd64b')+
    p('M-19.5 -31.5L19.5 -10.5V31.5M19.5 -31.5L-19.5 -10.5V31.5M-39 0L0 21L39 0M-39 -21L0 0L39 -21M0 0V42')+
    p('M-32 -12V-6M-32 9V16L-26 19','none',white,3));
  const blade = at(78,51,41,1,
    rect(-7,15,14,35,3,'#8f61f9')+p('M-6 37L6 31M-6 28L6 22')+rect(-10,44,20,10,4,lemon)+
    p('M-13 18V-36L0 -57L13 -36V18Z',white)+p('M0 -54L11 -35V17H0Z','#83ceff','none')+
    p('M0 -53V13','none',ink,2.4)+p('M-25 6L-12 11H12L25 6L30 15L18 22H-18L-30 15Z','#ffb525')+
    p('M-24 10L-12 15H11L24 10','none',lemon,4)+p('M0 3L12 15L0 27L-12 15Z',lemon)+oval(0,15,5,5,'#ff6383',ink));
  const shop = at(80,55,-6,1,
    rect(-35,-16,70,50,5,'#fff0bd')+rect(-25,5,24,18,2,'#99dfec')+p('M-20 16L-14 10M-13 18L-7 12','none',white,2.8)+
    rect(8,3,18,31,3,'#b288ff')+oval(20,20,1.9,1.9)+rect(-39,30,78,7,3,'#ff9d72')+
    rect(-30,-34,60,11,4,'#ff6f8c')+p('M-40 -10L-29 -26H29L40 -10Z','#ff738b')+
    p('M-24 -10L-17 -26H-6L-8 -10ZM8 -10L6 -26H17L24 -10Z',white,'none')+
    Array.from({length:5},(_,i)=>at(-40+i*16,-10,0,1,p('M0 0V3A8 8 0 0 0 16 3V0',i%2?white:'#ff738b',ink,2.6))).join('')+
    p('M0 -26C-27 -40 -6 -55 0 -43C10 -55 24 -38 0 -26Z','#ff7295'));
  const note = (x,y,z=1,r=0,c=ink) => at(x,y,r,z,p('M-9 4V-12L11 -15V1H7V-8L-5 -6V4Z',c,c,2)+oval(-11,5,6,5,c)+oval(5,2,6,5,c));
  const headphones = at(80,53,-12,1,
    p('M-38 0V-6A38 38 0 0 1 38 -6V0L29 1V-7A29 29 0 0 0 -29 -7V1Z','#9966ff')+
    p('M-27 -28Q-18 -38 -5 -39','none',white,3)+
    [-1,1].map(k=>`<g transform="scale(${k} 1) rotate(-9 30 14)">`+rect(25,-3,20,29,9,'#8252e8')+
      rect(17,-8,15,40,7,'#a982ff')+p('M23 1V11','none',white,3)+p('M38 6V12','none','#d1b2ff',2.5)+'</g>').join('')+
    note(0,6,.8,1));
  const pencil = at(87,45,40,1,
    rect(-13,-44,26,27,6,pink)+p('M-13 -23H13V26L0 48L-13 26Z',lemon)+p('M3 -23H11V27H3Z','#ff992d','none')+
    p('M-13 26L-6 23L0 26L6 23L13 26L0 48Z','#ffebc9')+p('M-5 39H5L0 48Z',ink)+
    p('M-6 -15V16','none',white,4)+rect(-14,-30,28,9,2,'#c2bafa')+p('M-6 -39H-3','none',white,3));
  const objects = [
    shine(30,36,.75)+p('M36 55L30 52M40 48L36 42')+slime+shine(127,62,.86)+oval(118,79,2.4,2.4),
    shine(30,53,.96,lemon)+cube+shine(122,30,.66)+p('M122 64L130 66M120 71L126 76'),
    star(48,29,.67)+shine(32,53,.5)+blade+shine(112,64,1,lemon)+shine(128,50,.57)+p('M89 84L116 75','none',white,2.5),
    shine(30,49,.75,lemon)+shop+shine(126,28,.82)+oval(129,46,2.3,2.3),
    headphones+note(126,38,.51,17)+shine(35,27,.76,lemon)+shine(125,75,.6),
    p('M59 83C31 89 29 59 49 61C72 63 94 98 119 74C126 65 116 55 105 62','none','#7050eb',5)+pencil+star(47,33,.73,lemon)+shine(129,55,.72)
  ];
  const mascot = at(81,56,10,1,
    p('M-10 -29L-18 -46')+oval(-19,-48,6.5,6.5,lemon,ink)+
    p('M-44 3Q-68 -1 -57 17Q-45 30 -35 17M34 4Q61 -23 57 -4Q52 15 36 16',violet)+
    p('M-25 21Q-50 40 -31 41Q-11 42 -7 25M12 26Q26 46 32 35Q34 25 25 18',violet)+
    rect(-43,-32,86,63,23,'#6740d8')+rect(-43,-34,81,59,22,'#976fff')+
    p('M-33 -20Q-29 -27 -19 -27','none','#d6bcff',4)+
    rect(-33,-20,61,36,15,ink)+
    p('M-19 -5V1M11 -5V1','none',white,5)+p('M-10 0Q-5 9 1 0','none',white,3)+
    oval(-23,5,4.6,2.3,pink)+oval(16,5,4.6,2.3,pink));
  const logo = at(19,19,-11,1,
    p('M-6 -15Q-6 -17 -4 -17H4Q6 -17 6 -15V-6H15Q17 -6 17 -4V4Q17 6 15 6H6V15Q6 17 4 17H-4Q-6 17 -6 15V6H-15Q-17 6 -17 4V-4Q-17 -6 -15 -6H-6Z',violet,ink,2.7)+
    oval(-3,0,1.55,3,white)+oval(3,0,1.55,3,white))+oval(36,5,3.7,3.7,lemon,ink);
  const buddy = mascot+shine(22,22,.84,lemon)+star(135,20,.72,lemon,13)+p('M23 73L10 76M31 82L23 86')+shine(135,80,.57,violet);
  const sticker = i => svg(objects[i]);


  const cloud = (x,y,z) => at(x,y,0,z,p('M-60 0Q-68 -22 -42 -21C-42 -51 -2 -55 4 -32Q36 -40 36 -16Q68 -16 57 0Z', white,'none'));
  const rays = (c) => Array.from({length:14},(_,i)=>at(160,100,i*360/14,1,p('M0 0L-24 -240H24Z',c,'none'))).join('');
  const hills = cloud(38,99,1.2)+cloud(285,79,.85)+cloud(113,47,.5)+
    p('M-10 202V120Q50 67 126 156Q216 102 240 115Q274 81 337 102V210Z','#66d39c','none')+
    p('M-10 202V149Q47 108 128 163Q258 201 340 115V202Z','#b9ed62','none')+
    oval(155,169,100,13,'#6bc881')+at(277,154,14,1.4,flower)+at(23,171,-10,1.1,flower);
  const cat = p('M-60 -12L-59 -58Q-58 -74 -43 -65L-17 -48Q0 -54 20 -48L46 -66Q60 -74 59 -55L60 -12C87 63 -83 63 -60 -12Z','#fff4d7')+
    p('M-50 -34L-50 -55L-32 -43ZM49 -34L49 -55L31 -43Z','#ff9d99','none')+face(0,-10,1.65)+
    p('M-44 -6L-70 -10M-44 4L-67 10M45 -6L70 -10M45 4L67 9');
  const bun = at(0,0,-9,1,p('M-51 8C-56 -36 55 -46 50 6Q49 27 0 27Q-51 27 -51 8Z','#ffbc53')+p('M-21 -23L-29 -10M0 -27L-8 -13M23 -24L16 -11','none','#b76435',6));
  const stairs = (x,y,n,c) => Array.from({length:n},(_,i)=>at(x+i*46,y-i*19,0,1,
    p('M-46 0L0 -22L46 0V200H-46Z',c,ink,2.5)+p('M0 22L46 0V200H0Z','#7965cd','none')+p('M-46 0L0 -22L46 0L0 22Z','#fffade',ink,2.5))).join('');
  const planet = at(274,59,20,1,oval(0,0,31,31,'#ff7bbb',ink)+p('M-31 -5C-100 8 106 15 31 -5','none','#ffc871',6));
  const helmet = p('M-52 10Q-54 -53 0 -53Q56 -53 53 10L0 40Z','#e7f4ff')+
    p('M-44 2Q-16 -12 37 -4L36 14L-4 30L-43 15Z',ink)+p('M-18 4V11M8 4V11','none',lemon,6)+
    p('M-15 -54L-6 -15L8 -15L16 -54L0 -66Z',lemon)+p('M-43 23L-105 24L-84 41L-102 59Q-67 61 -27 43Q13 64 49 28L38 22Q-3 48 -43 23Z','#f75272');
  const record = oval(0,0,60,60,ink)+oval(0,0,45,45,'#39305f','#62568d')+oval(0,0,31,31,lemon)+face(0,0,1.15);
  const covers = [
    hills+at(9,15,-5,1.76,slime)+at(52,145,10,.61,p('M-40 13C-40 -41 40 -41 40 13Q0 35 -40 13Z',pink)+face(0,0))+
      shine(83,81,1.3)+shine(225,44,1.2,lemon)+shine(245,119,.9),
    rays('#dac8ff')+stairs(-18,115,2,'#a49aff')+stairs(226,88,3,'#9181f6')+stairs(67,196,3,'#aa95f7')+
      at(39,8,-5,1.48,cube)+star(255,147,1.2)+shine(66,77,1.4)+shine(194,27,.95)+shine(89,154,.83,lemon),
    planet+star(56,84,.8)+shine(104,38,1,white)+shine(217,39,1)+shine(289,124,.72)+
      p('M-10 137Q95 207 333 105V209H-10Z','#7666ed','none')+p('M-10 178Q130 126 330 171V210H-10Z','#a893ff','none')+
      at(132,115,-9,1.25,helmet)+at(123,39,7,1.42,blade)+shine(241,74,1.45)+shine(50,132,.68,lemon),
    rect(20,5,280,185,2,'#c67159')+rect(34,10,252,180,4,'#ffcd85')+at(160,121,0,1.19,cat)+
      Array.from({length:8},(_,i)=>rect(i*42-8,-30,42,75,18,i%2?white:'#ff6a81')).join('')+
      rect(-10,155,340,50,4,'#ffe3b9')+at(70,160,4,.9,bun)+at(156,165,15,.86,bun)+at(245,160,1,.88,bun)+
      shine(58,106,1.25,lemon)+shine(258,85,1.45),
    rays('#ff957f')+Array.from({length:18},(_,i)=>rect(i*19-7,134+32*Math.sin(i*1.6),12,115,6,lemon,'none')).join('')+
      at(158,106,-7,1,record)+at(7,31,-8,1.72,headphones.replace(note(0,6,.8,1),''))+
      note(265,62,1.25,18,white)+note(47,128,1.17,-13)+shine(249,129,1.24)+shine(73,62,1.07,lemon),
    rays('#9fdfff')+at(154,104,-9,1,rect(-109,-65,218,130,5,white)+
      rect(-98,-54,116,108,2,'#bca6ff','none')+oval(-66,-23,17,17,lemon)+
      p('M-98 12Q-70 -19 -44 6Q-13 -15 18 -12V54H-98Z','#4cbe98','none')+
      p('M-98 21Q-50 -5 18 34V54H-98Z','#b0eb64','none')+rect(64,-51,30,34,3,'#ff94a0')+p('M39 6H92M39 25H92M39 43H68'))+
      at(83,33,-4,1.55,pencil)+star(48,133,1.34)+shine(132,30,1.05)+shine(278,86,1.18)
  ];
  const bg = ['#84deff','#c6b3fc','#403482','#ff96a0','#ff849c','#83cfff'];
  const cover = i => svg(rect(0,0,320,192,0,bg[i],'none')+covers[i],'0 0 320 192',4.2);
  const party = star(20,51,.74,lemon)+shine(45,19,.59,violet)+shine(123,78,.68,pink)+star(137,30,.68,pink,16)+
    p('M16 88L27 79M75 10L78 1M132 55L146 60','none',violet,4);
  return {sticker, cover, mascot:svg(buddy,'0 -8 160 112'), logo:svg(logo,'-1 -2 43 41',2.3),
    party:svg(party), star:svg(star(20,20,.97),'0 0 40 41'), spark:svg(shine(16,16,1.17,violet),'0 0 32 32')};
})();
