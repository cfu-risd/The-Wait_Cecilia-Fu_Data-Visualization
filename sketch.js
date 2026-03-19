// Audio
let sounds = {}; //  
let lastSoundItem = null; 

function preload() {
  //  5 catagory=5 color+5 sound
  sounds['energy'] = loadSound('1.mp3');
  sounds['signal'] = loadSound('2.mp3');
  sounds['mechanism'] = loadSound('3.mp3');
  sounds['social'] = loadSound('4.mp3');
  sounds['motion'] = loadSound('5.mp3');
}

// 配置参数
let canvasW = 393; 
let canvasH = 800; 
let marginL = 60;  
let marginT = 180; 
let rowHeight = 80; 
let colWidth;

let startTime = 6;  
let endTime = 22;   
let totalSlots = (endTime - startTime) * 2;
let scrollY = 0;
let hoveredItem = null; 

//交互Hover逻辑 
let hoverStartTime = 0;
let lastHovered = null;
let isDetailLocked = false; 

let typeDescriptions = {
  energy: "Waiting for food, cooking, or refueling.",
  signal: "Waiting for message replies, emails, or ads.",
  mechanism: "Waiting for elevators, microwaves, or machines.",
  social: "Waiting for friends or social interactions to end.",
  motion: "Waiting for transport or finding a seat."
};

// 字体控制中心 
let typo = {
  classL: { font: 'Gulax', size: 38, style: "normal",   leading: 45 },
  classL2: { font: 'menlo', size: 36, style: "normal",   leading: 40 },
  classM: { font: 'Grotesk', size: 16, style: "normal", leading: 20 },
  classS: { font: 'Grotesk',   size: 11, style: "normal", leading: 15 },
  classXS: { font: 'Grotesk', size: 10, style: "normal", leading: 12 },
  classPrompt: { font: 'menlo', size: 10, style: "normal", leading: 14 }
};

let colors = {
  energy: [0, 200, 100],    
  signal: [0, 100, 255],    
  mechanism: [150, 150, 150], 
  social: [255, 150, 0],    
  motion: [150, 0, 255]     
};

let dateLabels = ["Feb 26", "Feb 27", "Feb 28", "Mar 01", "Mar 02"];

// 数据 
let myData = [
  { day: 0, hr: 9, min: 20, duration: 1500, type: 'energy' },
  { day: 0, hr: 10, min: 15, duration: 300, type: 'mechanism' },
  { day: 0, hr: 10, min: 25, duration: 1200, type: 'mechanism' },
  { day: 0, hr: 12, min: 0, duration: 7200, type: 'signal' },
  { day: 0, hr: 12, min: 15, duration: 2400, type: 'energy' },
  { day: 0, hr: 14, min: 25, duration: 3900, type: 'social' },
  { day: 0, hr: 15, min: 20, duration: 3000, type: 'signal' },
  { day: 0, hr: 17, min: 0, duration: 10800, type: 'social' },
  { day: 0, hr: 17, min: 0, duration: 300, type: 'signal' },
  { day: 0, hr: 17, hr: 40, duration: 2400, type: 'energy' },
  { day: 0, hr: 18, min: 10, duration: 3000, type: 'signal' },
  { day: 0, hr: 20, min: 0, duration: 300, type: 'signal' },
  { day: 0, hr: 20, min: 10, duration: 600, type: 'signal' },
  { day: 0, hr: 20, min: 25, duration: 300, type: 'signal' },
  { day: 0, hr: 21, min: 0, duration: 300, type: 'signal' },
  { day: 0, hr: 21, min: 40, duration: 300, type: 'signal' },
  { day: 1, hr: 6, min: 0, duration: 57600, type: 'signal' }, 
  { day: 1, hr: 9, min: 0, duration: 1500, type: 'energy' },
  { day: 1, hr: 9, min: 50, duration: 900, type: 'energy' },
  { day: 1, hr: 12, min: 20, duration: 900, type: 'energy' },
  { day: 1, hr: 12, min: 25, duration: 900, type: 'mechanism' },
  { day: 1, hr: 14, min: 20, duration: 300, type: 'mechanism' },
  { day: 1, hr: 14, min: 30, duration: 1800, type: 'energy' },
  { day: 1, hr: 14, hr: 40, duration: 1200, type: 'social' },
  { day: 1, hr: 14, hr: 50, duration: 1200, type: 'motion' },
  { day: 1, hr: 17, min: 20, duration: 2400, type: 'mechanism' },
  { day: 1, hr: 17, min: 50, duration: 1500, type: 'social' },
  { day: 1, hr: 19, min: 0, duration: 1500, type: 'energy' },
  { day: 1, hr: 19, min: 30, duration: 600, type: 'mechanism' },
  { day: 1, hr: 20, min: 15, duration: 300, type: 'mechanism' },
  { day: 2, hr: 6, min: 0, duration: 14400, type: 'signal' },
  { day: 2, hr: 8, min: 10, duration: 300, type: 'energy' },
  { day: 2, hr: 8, min: 20, duration: 1200, type: 'energy' },
  { day: 2, hr: 8, min: 50, duration: 600, type: 'mechanism' },
  { day: 2, hr: 10, min: 0, duration: 300, type: 'energy' },
  { day: 2, hr: 11, min: 0, duration: 1200, type: 'mechanism' },
  { day: 2, hr: 12, min: 0, duration: 600, type: 'motion' },
  { day: 2, hr: 13, min: 0, duration: 1800, type: 'energy' },
  { day: 2, hr: 13, min: 30, duration: 1800, type: 'social' },
  { day: 2, hr: 14, min: 30, duration: 600, type: 'energy' },
  { day: 2, hr: 14, min: 30, duration: 600, type: 'social' },
  { day: 2, hr: 15, min: 50, duration: 1500, type: 'motion' },
  { day: 2, hr: 15, min: 50, duration: 1500, type: 'signal' },
  { day: 2, hr: 18, min: 0, duration: 4500, type: 'energy' },
  { day: 2, hr: 18, min: 10, duration: 3600, type: 'social' },
  { day: 2, hr: 19, min: 50, duration: 900, type: 'mechanism' },
  { day: 3, hr: 10, min: 0, duration: 900, type: 'social' },
  { day: 3, hr: 11, min: 0, duration: 900, type: 'energy' },
  { day: 3, hr: 11, min: 50, duration: 600, type: 'mechanism' },
  { day: 3, hr: 12, min: 0, duration: 600, type: 'mechanism' },
  { day: 3, hr: 12, min: 20, duration: 1200, type: 'motion' },
  { day: 3, hr: 13, min: 5, duration: 3300, type: 'motion' },
  { day: 3, hr: 15, min: 30, duration: 900, type: 'motion' },
  { day: 3, hr: 16, min: 20, duration: 600, type: 'energy' },
  { day: 3, hr: 17, hr: 40, duration: 1500, type: 'mechanism' },
  { day: 3, hr: 19, min: 0, duration: 600, type: 'motion' },
  { day: 3, hr: 19, min: 50, duration: 2400, type: 'energy' },
  { day: 4, hr: 9, min: 5, duration: 300, type: 'mechanism' },
  { day: 4, hr: 11, min: 0, duration: 600, type: 'energy' },
  { day: 4, hr: 11, min: 0, duration: 1800, type: 'motion' },
  { day: 4, hr: 12, min: 5, duration: 900, type: 'mechanism' },
  { day: 4, hr: 12, min: 45, duration: 2100, type: 'social' },
  { day: 4, hr: 13, min: 0, duration: 600, type: 'motion' },
  { day: 4, hr: 13, min: 30, duration: 900, type: 'energy' },
  { day: 4, hr: 13, min: 50, duration: 900, type: 'social' },
  { day: 4, hr: 14, min: 45, duration: 600, type: 'social' },
  { day: 4, hr: 15, min: 0, duration: 900, type: 'mechanism' },
  { day: 4, hr: 16, min: 0, duration: 1800, type: 'mechanism' },
  { day: 4, hr: 16, min: 30, duration: 900, type: 'social' },
  { day: 4, hr: 17, min: 40, duration: 300, type: 'motion' },
  { day: 4, hr: 17, min: 55, duration: 1500, type: 'motion' },
  { day: 4, hr: 19, min: 0, duration: 1500, type: 'energy' },
  { day: 4, hr: 21, min: 0, duration: 1200, type: 'signal' }
];

function setup() {
  createCanvas(canvasW, canvasH);
  colWidth = (width - marginL) / 5;
  // 统一设置音量
  for(let k in sounds) sounds[k].setVolume(0.5);
}

function draw() {
  let dynamicBg = getDynamicColor();
  background(dynamicBg);

  if (hoveredItem === null && !isDetailLocked) {
    scrollY -= 0.6; 
    let totalHeight = totalSlots * rowHeight;
    if (scrollY < -totalHeight) scrollY = 0;
  }

  push();
  translate(marginL, marginT + scrollY);
  drawGrid(dynamicBg); 
  if (!isDetailLocked) {
    let currentHover = null;
    for (let data of myData) {
      if (drawHourglass(data)) currentHover = data;
    }
    hoveredItem = currentHover;
  } else {
    for (let data of myData) drawHourglass(data);
  }
  pop();

  // 多音频 Hover 逻辑  
  if (hoveredItem !== null) {
    if (hoveredItem !== lastSoundItem) {
       if (getAudioContext().state === 'suspended') {
          getAudioContext().resume();
       }
       // 根据当前 Hover 到的类型播放对应的 1-5 号声音
       let s = sounds[hoveredItem.type];
       if(s) s.play();
       
       lastSoundItem = hoveredItem;
    }
  } else {
    lastSoundItem = null;
  }

  drawTimeLabels(dynamicBg); 
  drawHeader(dynamicBg);     

  let noiseAlpha = brightness(dynamicBg) < 50 ? 30 : 15;
  for (let i = 0; i < 400; i++) {
    stroke(255 - red(dynamicBg), noiseAlpha);
    point(random(width), random(height));
  }

  if (hoveredItem) {
    drawDetailWindow(hoveredItem);
  } else {
    if (!isDetailLocked) lastHovered = null;
  }
}

function getCurrentTime() {
  let scanLineYInCanvas = marginT - 20; 
  let localY = scanLineYInCanvas - (marginT + scrollY);
  return startTime + (localY / (rowHeight * 2));
}

function getDynamicColor() {
  let currentHr = getCurrentTime();
  let cWhite = color(255);
  let cPaleBlue = color(220, 235, 255);
  let cSunset = color(255, 210, 170);
  let cDeepBlue = color(20, 25, 55);

  if (currentHr <= 7) return cWhite;
  if (currentHr > 7 && currentHr <= 8) {
    return lerpColor(cWhite, cPaleBlue, map(currentHr, 7, 8, 0, 1));
  }
  if (currentHr > 8 && currentHr <= 15) return cPaleBlue;
  if (currentHr > 15 && currentHr <= 18) {
    return lerpColor(cPaleBlue, cSunset, map(currentHr, 15, 18, 0, 1));
  }
  if (currentHr > 18 && currentHr <= 20) {
    return lerpColor(cSunset, cDeepBlue, map(currentHr, 18, 20, 0, 1));
  }
  if (currentHr > 20 && currentHr <= 21.7) return cDeepBlue;
  if (currentHr > 21.7) {
    return lerpColor(cDeepBlue, cWhite, map(currentHr, 21.7, 22, 0, 1));
  }
  return cWhite;
}

function keyPressed() {
  if (key === ' ') {
    isDetailLocked = false;
    hoveredItem = null;
    lastHovered = null;
  }
}

function drawGrid(bg) {
  let gridCol = brightness(bg) < 50 ? color(60, 70, 90) : color(245);
  stroke(gridCol); strokeWeight(1);
  for (let i = 0; i <= totalSlots; i++) line(0, i * rowHeight, width - marginL, i * rowHeight);
  for (let j = 0; j <= 5; j++) line(j * colWidth, 0, j * colWidth, totalSlots * rowHeight);
}

function drawHourglass(data) {
  let minutesSinceStart = (data.hr - startTime) * 60 + data.min;
  let posY = (minutesSinceStart / 30) * rowHeight;
  let dayStartX = data.day * colWidth;
  let laneWidth = colWidth / 5;
  let offsetX = 0;
  switch(data.type) {
    case 'energy':    offsetX = laneWidth * 0.5; break; 
    case 'signal':    offsetX = laneWidth * 1.5; break; 
    case 'mechanism': offsetX = laneWidth * 2.5; break; 
    case 'social':    offsetX = laneWidth * 3.5; break; 
    case 'motion':    offsetX = laneWidth * 4.5; break; 
  }
  let posX = dayStartX + offsetX;
  let h = (data.duration / 1800) * rowHeight;
  let c = colors[data.type];
  let mX = mouseX - marginL;
  let mY = mouseY - (marginT + scrollY);
  let isMouseOver = (mX > posX - 10 && mX < posX + 10 && mY > posY - 10 && mY < posY + h + 10);
  push();
  strokeJoin(ROUND); 
  let iconW = laneWidth * 0.7; 
  fill(c); stroke(c); strokeWeight(2); 
  triangle(posX - iconW/2, posY - 8, posX + iconW/2, posY - 8, posX, posY);
  noFill(); strokeWeight(1.2); 
  triangle(posX, posY, posX - iconW/2, posY + h, posX + iconW/2, posY + h);
  strokeWeight(1);
  for (let i = 0; i < 60; i++) {
    let randY = random(-8, h);
    let boundary = map(abs(randY), 0, h, iconW/2, 0); 
    let randX = random(-boundary, boundary);
    stroke(c[0], c[1], c[2], 150); 
    point(posX + randX, posY + randY);
  }
  pop();
  return isMouseOver;
}

function drawDetailWindow(data) {
  if (lastHovered !== data && !isDetailLocked) {
    hoverStartTime = millis();
    lastHovered = data;
  }
  //Loading Time for Hourglass
  let elapsedSec = (millis() - hoverStartTime) / 1000;
  let waitThreshold = (data.duration <= 300) ? 2 : 
                      (data.duration <= 1200) ? 5 : 
                      (data.duration <= 3600) ? 10 : 
                      (data.duration <= 7200) ? 15 : 20;
  if (elapsedSec >= waitThreshold) isDetailLocked = true;

  fill(10, 10, 15, 250);
  noStroke();
  rect(0, 0, width, height);
  let c = colors[data.type];

  if (elapsedSec < waitThreshold) {
    textAlign(CENTER, CENTER);
    applyStyle(typo.classM); 
    fill(255, 150);
    text("LOADING LATENCY...", width/2, height/2 - 20);
    let progressW = map(elapsedSec, 0, waitThreshold, 0, 180);
    stroke(255, 30); noFill();
    rect(width/2 - 90, height/2 + 20, 180, 2);
    noStroke(); fill(c);
    rect(width/2 - 90, height/2 + 20, progressW, 2);
    applyStyle(typo.classS); 
    fill(100);
    text(`Can You Wait me for: ${waitThreshold}s ?`, width/2, height/2 + 60);
  } else {
    let totalMin = Math.floor(data.duration / 60);
    let d = Math.floor(totalMin / (24 * 60));
    let h_rem = Math.floor((totalMin % (24 * 60)) / 60);
    let m_rem = totalMin % 60;
    let timeStr = `${d} day, ${h_rem} hr, ${m_rem} min`;
    
    let modelH = (data.duration <= 300) ? 60 : (data.duration <= 1200) ? 100 : (data.duration <= 3600) ? 140 : (data.duration <= 7200) ? 180 : 220;
    let scaleF = 1.2;
    let topW = 60 * scaleF; let topH = 40 * scaleF;
    let botH = modelH * scaleF; let botW = (topW + 20);
    let visualStartY = 150; 

    push();
    translate(width/2, visualStartY); 
    strokeJoin(ROUND); noFill(); stroke(255, 80); strokeWeight(2);
    triangle(-topW/2, -topH, topW/2, -topH, 0, 0);  
    triangle(0, 0, -botW/2, botH, botW/2, botH);   

    let phase = (frameCount % 60) / 60; stroke(c); strokeWeight(2);
    for(let i=0; i<8; i++) point(random(-1.5, 1.5), random(0, botH * phase));

    push();
    translate(0, botH);
    let pileH = botH * 0.4; let pileW = botW * 0.7;
    noStroke(); fill(c); 
    triangle(0, -pileH, -pileW/2, 0, pileW/2, 0); 
    
    for (let i = 0; i < 100; i++) {
        if (random(1) > 0.4) {
          let py = random(-pileH, 0);
          let bw = map(py, -pileH, 0, 0, pileW/2);
          stroke(255, 200); 
          strokeWeight(random(1, 2.5));
          point(random(-bw, bw), py);
        }
    }
    pop(); 
    pop();

    textAlign(CENTER, TOP);
    let textAnchorY = visualStartY + botH + 40; 
    
    applyStyle(typo.classS); 
    fill(255, 120); text(dateLabels[data.day].toUpperCase(), width/2, textAnchorY);
    
    applyStyle(typo.classL2); 
    fill(c); text(data.type.toUpperCase(), width/2, textAnchorY + 22);

    applyStyle(typo.classS); 
    fill(200); let boxW = 280;
    text(typeDescriptions[data.type], width/2 - boxW/2, textAnchorY + 60, boxW);
    
    applyStyle(typo.classM); 
    fill(255); text(timeStr, width/2, textAnchorY + 95);

    applyStyle(typo.classPrompt); 
    fill(c); text("Click SPACE to Return", width/2, height - 300);
  }
}

function drawTimeLabels(bg) {
  fill(bg); noStroke(); rect(0, 0, marginL, height); 
  push(); translate(0, marginT + scrollY);
  applyStyle(typo.classXS); 
  for (let i = 0; i <= totalSlots; i++) {
    if (i % 2 === 0) {
      fill(brightness(bg) < 50 ? 200 : 180); 
      textAlign(RIGHT);
      text(nf(startTime + i/2, 2) + ":00", marginL - 10, i * rowHeight + 4);
    }
  }
  pop();
  fill(bg); rect(0, 0, marginL, marginT);
}

function drawHeader(bg) {
  fill(bg); noStroke(); rect(0, 0, width, marginT);
  
  let headerText = "THE WAIT";
  applyStyle(typo.classL); 
  textAlign(LEFT);
  
  let titleCol = brightness(bg) < 50 ? 255 : 0;
  
  let xPos = 20;
  for (let i = 0; i < headerText.length; i++) {
    let char = headerText.charAt(i);
    let waveY = sin(frameCount * 0.1 + i * 0.5) * 3; 
    let alpha = map(sin(frameCount * 0.02 + i * 0.5), -1, 1, 150, 255);
    
    fill(titleCol, alpha); 
    text(char, xPos, 40 + waveY);
    xPos += textWidth(char); 
  }

  // Locate this line inside your drawHeader(bg) function:
applyStyle(typo.classPrompt); 
fill(brightness(bg) < 50 ? 180 : 120); 

// CHANGE ONLY THE TEXT INSIDE THE QUOTES TO THIS:
text("Dear Cecilia,\nThis is a map of your 'waiting time,' a record of the moments where control was lost to the clock.", 20, 60, width - 50);
  
  applyStyle(typo.classS); 
  let legendItems = [{label: "Energy", color: colors.energy}, {label: "Signal", color: colors.signal}, {label: "Mechanism", color: colors.mechanism}, {label: "Social", color: colors.social}, {label: "Motion", color: colors.motion}];
  let spacing = (width - 80) / 4;
  for(let k = 0; k < legendItems.length; k++) {
    fill(legendItems[k].color); noStroke(); ellipse(20 + k * spacing, 110, 6, 6);
    fill(brightness(bg) < 50 ? 200 : 150); text(legendItems[k].label, 28 + k * spacing, 113);
  }
  
  textAlign(CENTER);
  for (let j = 0; j < 5; j++) {
    let px = marginL + j * colWidth + colWidth / 2;
    applyStyle(typo.classXS); 
    fill(brightness(bg) < 50 ? 100 : 200); text("Day " + (j+1), px, marginT - 35);
    applyStyle(typo.classXS); 
    fill(titleCol); text(dateLabels[j], px, marginT - 20);
  }
  stroke(titleCol); strokeWeight(0.5); line(20, marginT - 50, width - 20, marginT - 50); 
}

function applyStyle(styleObj) {
  textFont(styleObj.font);
  textSize(styleObj.size);
  textLeading(styleObj.leading);
  let s = styleObj.style.toLowerCase();
  if(s === "bold") textStyle(BOLD);
  else if(s === "italic") textStyle(ITALIC);
  else textStyle(NORMAL);
}