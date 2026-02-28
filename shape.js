// Shape クラス（仮想クラス）
class Shape {
    constructor(sizeMin, sizeMax, damping) {
        if (new.target === Shape) {
            throw new Error("Cannot instantiate abstract class Shape directly.");
        }
        this.size = Math.random() * (sizeMax - sizeMin) + sizeMin;

        // 色を変化させるための変数
        this.hue = Math.random() * 360;
        this.color = `hsl(${this.hue}, 100%, 50%)`;

        this.damping = damping;
    }

    update() {
        // サイズが小さくなりすぎないようにする
        this.size = Math.max(0, this.size - this.damping);

        // 色相を変化させる
        this.hue += 0;
        this.color = `hsl(${this.hue}, 100%, 50%)`;
    }

    draw(ctx, x, y) {
        throw new Error("Method 'draw()' must be implemented.");
    }
}

// Circle クラス（円）
class Circle extends Shape {
    constructor(sizeMin, sizeMax, damping) {
        super(sizeMin, sizeMax, damping);
    }

    draw(ctx, x, y) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(x, y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
    }
}

// Triangle クラス（三角形）
class Triangle extends Shape {
    constructor(sizeMin, sizeMax, damping) {
        super(sizeMin, sizeMax, damping);
    }

    draw(ctx, x, y) {
        ctx.beginPath();
        ctx.moveTo(x, y - this.size); // 上の頂点
        ctx.lineTo(x - this.size * Math.sqrt(3) / 2, y + this.size / 2); // 左下の頂点
        ctx.lineTo(x + this.size * Math.sqrt(3) / 2, y + this.size / 2); // 右下の頂点
        ctx.closePath();
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

// Square クラス（四角形）
class Square extends Shape {
    constructor(sizeMin, sizeMax, damping) {
        super(sizeMin, sizeMax, damping);
    }

    draw(ctx, x, y) {
        ctx.fillStyle = this.color;
        ctx.fillRect(x - this.size, y - this.size, this.size * 2, this.size * 2);
    }
}

// Star クラス（星形）
class Star extends Shape {
    constructor(sizeMin, sizeMax, damping) {
        super(sizeMin, sizeMax, damping);
    }

    draw(ctx, x, y) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        // 角の数
        const spikes = 5;
        // 外接円の半径
        const outerRadius = this.size;
        // 内接円の半径
        const innerRadius = this.size / 2;
        // 描き始めの角度
        let rotation = Math.PI / 2 * 3;
        let step = Math.PI / spikes;
        
        // 上の角からスタート
        ctx.moveTo(x + Math.cos(rotation) * outerRadius, y + Math.sin(rotation) * outerRadius);
        for (let i = 0; i < spikes; i++) {
            rotation += step;
            let x1 = x + Math.cos(rotation) * innerRadius;
            let y1 = y + Math.sin(rotation) * innerRadius;
            ctx.lineTo(x1, y1);

            rotation += step;
            let x2 = x + Math.cos(rotation) * outerRadius;
            let y2 = y + Math.sin(rotation) * outerRadius;
            ctx.lineTo(x2, y2);
        }
        ctx.closePath();
        ctx.fill();
    }
}

// Heart クラス（ハート形）
class Heart extends Shape {
    constructor(sizeMin, sizeMax, damping) {
        super(sizeMin, sizeMax, damping);
    }

    draw(ctx, x, y) {
        ctx.beginPath();
        ctx.moveTo(x, y + this.size);
        ctx.bezierCurveTo(
            x            , y + this.size / 2,
            x - this.size, y + this.size / 4,
            x - this.size, y - this.size / 2,
        );
        ctx.bezierCurveTo(
            x - this.size, y - this.size * 1.2,
            x, y - this.size,
            x, y - this.size / 2
        );

        ctx.bezierCurveTo(
            x, y - this.size,
            x + this.size, y - this.size * 1.2,
            x + this.size, y - this.size / 2
        );
        ctx.bezierCurveTo(
            x + this.size, y + this.size / 4,
            x            , y + this.size / 2,
            x, y + this.size
        );
        ctx.closePath();
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

// Custom クラス
class Custom extends Shape {
    constructor(sizeMin, sizeMax, damping) {
        super(sizeMin, sizeMax, damping);
    }

    // 初心者向けの便利な関数群
    drawCircle(ctx, x, y, radius, color) {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = color || this.color;
        ctx.fill();
        ctx.closePath();
    }

    drawRect(ctx, x, y, width, height, color) {
        ctx.fillStyle = color || this.color;
        // x, y を中心とするように補正
        ctx.fillRect(x - width / 2, y - height / 2, width, height);
    }

    drawLine(ctx, startX, startY, endX, endY, color, width = 2) {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = color || this.color;
        ctx.lineWidth = width;
        ctx.stroke();
        ctx.closePath();
    }

    draw(ctx, x, y) {   // x と y は、図形の中心座標です
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~自由に書き換えてみてね~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
        let size = this.size; // this.size は図形の大きさです

        // ▼ 初心者向け：便利な関数を使って絵を描いてみよう！
        // 円を描く (ctx, 中心x, 中心y, 半径, 色)
        this.drawCircle(ctx, x, y, size, this.color);

        // 四角を描く (ctx, 中心x, 中心y, 幅, 高さ, 色)
        // this.drawRect(ctx, x, y, size, size, "white");

        // 線を描く (ctx, 始点x, 始点y, 終点x, 終点y, 色, 太さ)
        // this.drawLine(ctx, x - size, y, x + size, y, "black", 3);


        // ▼ 上級者向け：もっと複雑な図形を描きたい人は、以下の ctx メソッドを使ってみよう！
        /*
        ctx.beginPath();            // 描き始めの合図
        ctx.moveTo(x, y - size);    // 筆を移動
        ctx.lineTo(x + size, y);    // 線を引く
        ctx.lineTo(x - size, y);
        ctx.closePath();            // 描き終わりの合図

        ctx.fillStyle = "yellow";   // 塗りつぶす色
        ctx.fill();                 // 塗りつぶす
        */

//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ここまで~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    }
}


// モジュールとしてエクスポート
export { Shape, Circle, Triangle, Square, Star, Heart, Custom };
