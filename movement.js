// Movement 抽象クラス（基本の移動機能）
class Movement {
    constructor(x, y, minSpeed, maxSpeed) {
        if (new.target === Movement) {
            throw new Error("Cannot instantiate abstract class Movement directly.");
        }
        this.x = x;
        this.y = y;
        // 進行方向
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * (maxSpeed - minSpeed) + minSpeed;
        this.speedX = Math.cos(this.angle) * this.speed;
        this.speedY = Math.sin(this.angle) * this.speed;
    }

    update(canvasWidth, canvasHeight) {
        throw new Error("Method 'update()' must be implemented.");
    }
}

// 直線的に動くクラス
class Straight extends Movement {
    constructor(x, y, minSpeed, maxSpeed) {
        super(x, y, minSpeed, maxSpeed);
    }

    update(canvasWidth, canvasHeight) {
        this.x += this.speedX;
        this.y += this.speedY;
        // 画面端で跳ね返る
        if (this.x < 0 || this.x > canvasWidth) this.speedX *= -1;
        if (this.y < 0 || this.y > canvasHeight) this.speedY *= -1;
    }
}

// ジグザグに動くクラス
class Zigzag extends Movement {
    constructor(x, y, minSpeed, maxSpeed) {
        super(x, y, minSpeed, maxSpeed);
        this.centerX = x;
        this.centerY = y;
        // 正弦波運動の振幅
        this.amplitude = Math.random() * (this.speed * 5) + 10;
        // 正弦波の周波数
        this.frequency = Math.random() / 3;
        this.theta = 0;
    }

    update(canvasWidth, canvasHeight) {
        // 中心位置を更新
        this.centerX += this.speedX;
        this.centerY += this.speedY;

        // 正弦波の計算
        this.d = Math.cos(this.theta) * this.amplitude;
        this.dx = -Math.sin(this.angle) * this.d;
        this.dy = Math.cos(this.angle) * this.d;

        // 座標を更新
        this.x = this.centerX + this.dx;
        this.y = this.centerY + this.dy;

        // 正弦波の角度を少しずつ進める（周期的に動かすため）
        this.theta += this.frequency;

        // 画面端で跳ね返る処理
        if (this.x < 0 || this.x > canvasWidth) {
            this.dx *= -1; // x方向で跳ね返る
        }
        if (this.y < 0 || this.y > canvasHeight) {
            this.dy *= -1; // y方向で跳ね返る
        }
    }
}

// 円を描くように動くクラス
class Circular extends Movement {
    constructor(x, y, minSpeed, maxSpeed) {
        super(x, y, minSpeed, maxSpeed);
        this.centerX = x;
        this.centerY = y;
        // 移動円の半径
        this.radius = Math.random() * 5 + 5;
    }

    update(canvasWidth, canvasHeight) {
        this.angle += this.speed / 30; // 回転の速さを調整
        this.x = this.centerX + Math.cos(this.angle) * this.radius;
        this.y = this.centerY + Math.sin(this.angle) * this.radius;
    }
}

// 自由に動きを作れる Custom クラス
class Custom extends Movement {
    constructor(x, y, minSpeed, maxSpeed) {
        super(x, y, minSpeed, maxSpeed);
        // ここで自分だけの変数を作ることもできます
        this.time = 0;
    }

    update(canvasWidth, canvasHeight) {
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~自由に書き換えてみてね~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
        // ▼ 初心者向け：x（横）や y（縦）のスピードを変えてみよう！
        // スピード（this.speedX や this.speedY）を変えることで、動く方向が決まります。
        this.x += this.speedX;
        this.y += this.speedY;


        // ▼ 上級者向け：Math.sin() などの数学や、時間を使って複雑な動きを作ってみよう！
        /*
        this.time += 0.05;
        this.x += Math.cos(this.time) * 5; // x方向の波
        this.y += Math.sin(this.time) * 5; // y方向の波
        */


        // 画面の端で跳ね返る処理（このまま残しておくと便利です）
        if (this.x < 0 || this.x > canvasWidth) this.speedX *= -1;
        if (this.y < 0 || this.y > canvasHeight) this.speedY *= -1;

        // ▼ 上級者向け：もし「画面の端で跳ね返る」動作も自分で書きたい場合は、
        // 上の2行を消して、以下のように条件分岐（if文）を書いてみよう。
        /*
        if (this.x > canvasWidth) {
            this.x = 0; // 右端に行ったら左端に戻る
        }
        */
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ここまで~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    }
}

// モジュールとしてエクスポート
export { Movement, Straight, Zigzag, Circular, Custom };
