// 全域變數宣告
let shapes = [];
let song;
let amplitude;
// 定義多邊形的基礎頂點座標 (例如一個六邊形)
let points = [
  [-2, -3],
  [2, -3],
  [4, 0],
  [2, 3],
  [-2, 3],
  [-4, 0]
];

function preload() {
  // 在程式開始前預載入外部音樂資源
  // 如果出現 404 錯誤，請確保 'midnight-quirk-255361.mp3' 檔案存在於專案目錄中
  song = loadSound('midnight-quirk-255361.mp3');
}

function setup() {
  // 初始化畫布
  createCanvas(windowWidth, windowHeight);

  // 初始化振幅物件
  amplitude = new p5.Amplitude();

  // 音樂預設為不播放，等待滑鼠點擊觸發

  // 生成 10 個形狀物件
  for (let i = 0; i < 10; i++) {
    let shapeObj = {
      x: random(0, windowWidth),
      y: random(0, windowHeight),
      dx: random(-3, 3),
      dy: random(-3, 3),
      scale: random(1, 10), // 初始隨機縮放比例
      color: color(random(255), random(255), random(255)),
      // 透過 map() 讀取全域 points 並產生變形
      points: points.map(pt => {
        // 將每個頂點的 x 與 y 分別乘上 10 到 30 之間的隨機倍率
        return [pt[0] * random(10, 30), pt[1] * random(10, 30)];
      })
    };
    shapes.push(shapeObj);
  }
}

function draw() {
  // 設定背景顏色
  background('#ffcdb2');
  // 設定邊框粗細
  strokeWeight(2);

  // 取得當前音量大小 (0 ~ 1)
  let level = amplitude.getLevel();
  // 將音量映射到縮放倍率 (0.5 ~ 2)
  let sizeFactor = map(level, 0, 1, 0.5, 2);

  // 走訪並更新每個形狀
  for (let shape of shapes) {
    // 位置更新
    shape.x += shape.dx;
    shape.y += shape.dy;

    // 邊緣反彈檢查
    if (shape.x < 0 || shape.x > windowWidth) shape.dx *= -1;
    if (shape.y < 0 || shape.y > windowHeight) shape.dy *= -1;

    // 設定外觀
    fill(shape.color);
    stroke(shape.color);

    // 座標轉換與縮放
    push();
    translate(shape.x, shape.y);
    scale(sizeFactor); // 依照音樂音量縮放

    // 繪製多邊形
    beginShape();
    for (let pt of shape.points) {
      vertex(pt[0], pt[1]);
    }
    endShape(CLOSE);

    // 狀態還原
    pop();
  }
}

// 利用滑鼠當作一個音樂開關
function mousePressed() {
  // 檢查音樂是否已載入
  if (song.isLoaded()) {
    // 如果音樂正在播放，就停止
    if (song.isPlaying()) {
      song.stop();
    } else {
      // 否則，就循環播放
      song.loop();
    }
  }
}
