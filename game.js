// ゲームロジック
class ChickenChaseGame {
    constructor() {
        this.container = document.getElementById('game-canvas');
        this.scoreElement = document.getElementById('score');
        this.startButton = document.getElementById('start-game');

        if (!this.container || !this.scoreElement || !this.startButton) {
            console.error('Game elements not found');
            return;
        }

        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.player = null;
        this.chicken = null;
        this.ground = null;

        this.score = 0;
        this.isPlaying = false;
        this.animationId = null;

        this.keys = {
            ArrowUp: false,
            ArrowDown: false,
            ArrowLeft: false,
            ArrowRight: false
        };

        this.playerSpeed = 0.15;
        this.chickenSpeed = 0.1;
        this.fieldSize = 20;

        this.init();
    }

    init() {
        console.log('Game initialized');
        // イベントリスナーの設定
        this.startButton.addEventListener('click', (e) => {
            console.log('Start button clicked');
            e.preventDefault();
            this.startGame();
        });

        document.addEventListener('keydown', (e) => {
            if (this.keys.hasOwnProperty(e.code)) {
                this.keys[e.code] = true;
                // ゲーム中はスクロール防止
                if (this.isPlaying) {
                    e.preventDefault();
                }
            }
        });

        document.addEventListener('keyup', (e) => {
            if (this.keys.hasOwnProperty(e.code)) {
                this.keys[e.code] = false;
            }
        });

        // Three.jsの初期化
        this.setupThreeJS();
    }

    setupThreeJS() {
        // シーン
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87CEEB); // 空色
        this.scene.fog = new THREE.Fog(0x87CEEB, 10, 50);

        // カメラ
        this.camera = new THREE.PerspectiveCamera(60, this.container.clientWidth / this.container.clientHeight, 0.1, 1000);
        this.camera.position.set(0, 10, 10);
        this.camera.lookAt(0, 0, 0);

        // レンダラー
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.shadowMap.enabled = true;
        this.container.appendChild(this.renderer.domElement);

        // ライト
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
        dirLight.position.set(10, 20, 10);
        dirLight.castShadow = true;
        dirLight.shadow.camera.top = 20;
        dirLight.shadow.camera.bottom = -20;
        dirLight.shadow.camera.left = -20;
        dirLight.shadow.camera.right = 20;
        this.scene.add(dirLight);

        // 地面（田んぼ/畑）
        const groundGeometry = new THREE.PlaneGeometry(this.fieldSize * 2, this.fieldSize * 2);
        const groundMaterial = new THREE.MeshStandardMaterial({
            color: 0x4A7C59,
            roughness: 0.8
        });
        this.ground = new THREE.Mesh(groundGeometry, groundMaterial);
        this.ground.rotation.x = -Math.PI / 2;
        this.ground.receiveShadow = true;
        this.scene.add(this.ground);

        // グリッドヘルパー（畑の畝っぽく）
        const gridHelper = new THREE.GridHelper(this.fieldSize * 2, 20, 0x3a6247, 0x3a6247);
        this.scene.add(gridHelper);

        // プレイヤー（イケハヤ）
        this.createPlayer();

        // 鶏
        this.createChicken();

        // レンダリングループ開始
        this.animate();

        // リサイズ対応
        window.addEventListener('resize', () => {
            this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        });
    }

    createSprite(imagePath, size) {
        const map = new THREE.TextureLoader().load(imagePath);
        const material = new THREE.SpriteMaterial({ map: map });
        const sprite = new THREE.Sprite(material);
        sprite.scale.set(size, size, 1);
        sprite.position.y = size / 2;
        return sprite;
    }

    createPlayer() {
        // 簡易的にBoxで表現し、テクスチャを貼るか、スプライトを使用
        // ここではスプライトを使用
        this.player = this.createSprite('character_ikehaya.png', 2);
        this.scene.add(this.player);
    }

    createChicken() {
        this.chicken = this.createSprite('chicken.png', 1.5);
        this.resetChickenPosition();
        this.scene.add(this.chicken);
    }

    resetChickenPosition() {
        const range = this.fieldSize - 2;
        this.chicken.position.x = (Math.random() - 0.5) * 2 * range;
        this.chicken.position.z = (Math.random() - 0.5) * 2 * range;
    }

    startGame() {
        if (this.isPlaying) return;

        console.log('Game started');
        this.isPlaying = true;
        this.score = 0;
        this.scoreElement.textContent = this.score;
        this.startButton.textContent = 'ゲーム中...';
        this.startButton.disabled = true;
        this.startButton.style.opacity = '0.7';
        this.startButton.style.cursor = 'default';

        // プレイヤー位置リセット
        this.player.position.set(0, 1, 0);
        this.resetChickenPosition();

        // ゲームエリアにスクロール
        this.container.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    update() {
        if (!this.isPlaying) return;

        // プレイヤー移動
        if (this.keys.ArrowUp) this.player.position.z -= this.playerSpeed;
        if (this.keys.ArrowDown) this.player.position.z += this.playerSpeed;
        if (this.keys.ArrowLeft) this.player.position.x -= this.playerSpeed;
        if (this.keys.ArrowRight) this.player.position.x += this.playerSpeed;

        // フィールド制限
        const limit = this.fieldSize - 1;
        this.player.position.x = Math.max(-limit, Math.min(limit, this.player.position.x));
        this.player.position.z = Math.max(-limit, Math.min(limit, this.player.position.z));

        // カメラ追従
        this.camera.position.x = this.player.position.x;
        this.camera.position.z = this.player.position.z + 10;
        this.camera.lookAt(this.player.position.x, 0, this.player.position.z);

        // 鶏のAI（ランダム移動 + プレイヤーから逃げる）
        const dx = this.player.position.x - this.chicken.position.x;
        const dz = this.player.position.z - this.chicken.position.z;
        const distance = Math.sqrt(dx * dx + dz * dz);

        if (distance < 5) {
            // プレイヤーが近いと逃げる
            this.chicken.position.x -= (dx / distance) * this.chickenSpeed;
            this.chicken.position.z -= (dz / distance) * this.chickenSpeed;
        } else {
            // ランダムに動く
            this.chicken.position.x += (Math.random() - 0.5) * this.chickenSpeed;
            this.chicken.position.z += (Math.random() - 0.5) * this.chickenSpeed;
        }

        // 鶏のフィールド制限
        this.chicken.position.x = Math.max(-limit, Math.min(limit, this.chicken.position.x));
        this.chicken.position.z = Math.max(-limit, Math.min(limit, this.chicken.position.z));

        // 衝突判定（捕獲）
        if (distance < 1.5) {
            this.score++;
            this.scoreElement.textContent = this.score;
            this.resetChickenPosition();

            // エフェクト（簡易的にジャンプ）
            this.player.position.y = 2;
            setTimeout(() => { this.player.position.y = 1; }, 200);
        }
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        this.update();
        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }
}

// ゲーム初期化
window.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Initializing Game');
    new ChickenChaseGame();
});
