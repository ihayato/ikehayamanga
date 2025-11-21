# Security Policy

## Supported Versions

現在サポートしているバージョン:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

セキュリティ脆弱性を発見した場合は、公開のissueではなく、以下の方法でご報告ください：

1. サイト内のお問い合わせフォームから「セキュリティに関する報告」として送信
2. 脆弱性の詳細、再現手順、影響範囲を含めてください

報告いただいた脆弱性は、確認次第速やかに対応いたします。

## Security Measures

このプロジェクトは以下のセキュリティ対策を実装しています：

### Content Security Policy (CSP)
- インラインスクリプトの実行を禁止
- 信頼できるソースからのみリソースを読み込み
- XSS攻撃を防止

### Subresource Integrity (SRI)
- 外部CDNから読み込むスクリプトの改ざん検出
- ハッシュ検証による安全性の確保

### Additional Headers
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: geolocation=(), microphone=(), camera=()

### Input Sanitization
- フォーム入力値のサニタイズ処理
- XSS攻撃の防止

## Vulnerability Assessment

最終監査日: 2025-11-21

**総合評価: A（優秀）**

主要な脆弱性は検出されていません。詳細は内部監査レポートを参照してください。
