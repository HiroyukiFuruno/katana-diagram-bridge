# KatanA Diagram Bridge

Mermaid、Draw.io、MathJaxが使用するV8実行と、SVG・図形・フォントの接続を提供します。移植元は [KRR `805d1992`](https://github.com/yukiyukiyukihiro/katana-render-runtime/tree/805d199265c015b515af11f3e5db640a59203d04) です。

図形とフォントの演算、V8への登録、実レンダラーとの境界に必要な検査を実行します。

共有DOMのJavaScript断片は、元の束ね方に記録された順序とbytesを `scripts/dom/provenance.json` に記録しています。各rendererのバンドル生成と検証から同じ配布ソースを使います。

```sh
cargo test --locked --all-features
```
