# イケハヤ、まだ生きてます

![Hero Image](hero_visual.png)

東京で消耗して気づいた豊かな暮らしを描いた四コマ漫画コミックエッセイの公式サイトです。

## 🌾 概要

限界集落で暮らすイケハヤの日常を描いた四コマ漫画コミックエッセイ「イケハヤ、まだ生きてます〜東京で消耗して気づいた豊かな暮らし」の公式Webサイトです。

## ✨ 特徴

- **レスポンシブデザイン**: PC、タブレット、スマートフォンに対応
- **インタラクティブなUI**: スムーズなアニメーションとホバーエフェクト
- **3Dミニゲーム**: Three.jsを使用した「チキン・チェイス」ゲーム
- **お問い合わせフォーム**: 作品に関する問い合わせが可能
- **高セキュリティ**: CSP、SRI、XSS対策など徹底したセキュリティ実装

## 🎮 ミニゲーム

サイト内に実装された「チキン・チェイス in 限界集落」では、矢印キーでイケハヤを操作して逃げる鶏を捕まえることができます。

## 🛡️ セキュリティ

このサイトは以下のセキュリティ対策を実装しています：

- Content Security Policy (CSP)
- Subresource Integrity (SRI)
- X-Frame-Options
- Referrer Policy
- Input Sanitization
- Permissions Policy

詳細は[セキュリティ監査レポート](https://github.com/ihayato/ikehayamanga/blob/main/SECURITY.md)をご確認ください。

## 🚀 使い方

1. リポジトリをクローン:
```bash
git clone https://github.com/ihayato/ikehayamanga.git
```

2. ブラウザで `index.html` を開く、またはローカルサーバーを起動:
```bash
# Python 3の場合
python -m http.server 8000

# Node.jsの場合
npx serve
```

3. ブラウザで `http://localhost:8000` にアクセス

## 📁 ファイル構成

```
.
├── index.html              # メインHTMLファイル
├── style.css              # スタイルシート
├── script.js              # メインJavaScript
├── game.js                # Three.jsゲームロジック
├── hero_visual.png        # ヒーローセクション画像
├── character_ikehaya.png  # キャラクターイラスト
├── chicken.png            # 鶏のスプライト
└── sample_comic.png       # サンプル四コマ漫画
```

## 🎨 技術スタック

- **HTML5**: セマンティックなマークアップ
- **CSS3**: モダンなスタイリング、グラデーション、アニメーション
- **JavaScript (ES6+)**: インタラクティブ機能
- **Three.js**: 3Dグラフィックス（ゲーム）
- **Google Fonts**: Noto Sans JP

## 📄 ライセンス

© 2025 イケハヤ、まだ生きてます All rights reserved.

## 🤝 貢献

プルリクエストを歓迎します。大きな変更の場合は、まずissueを開いて変更内容を議論してください。

## 📧 お問い合わせ

サイト内のお問い合わせフォームからご連絡ください。
