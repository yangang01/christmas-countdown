# 🎄 Merry Christmas 2026 · 送给你的圣诞夜 H5

一个浪漫、温柔、零依赖的圣诞节移动端 H5 网页礼物。纯 HTML + CSS + Canvas + Web Audio API 打造，无需打包构建，直接丢到 GitHub Pages 即可用手机打开分享。

## ✨ 互动亮点

- **星空飘雪序幕**：全屏 Canvas 星空、极光氛围、飘雪与发光圣诞树
- **3D 旋转粒子圣诞树**：点击树身触发金色星光绽放并收集祝福语
- **火漆印圣诞信封**：轻点红色火漆印拆信，文字打字机式缓缓浮现
- **三张翻转祝福卡片**：暖意、幸运、陪伴三个小彩蛋
- **平安夜许愿瓶与烟花**：输入愿望封存（支持本地保存）并点亮满天烟花
- **内置圣诞八音盒**：Web Audio API 实时合成《We Wish You a Merry Christmas》，无需外部音频文件

## 🛠 快速定制文案

只需打开 [script.js](./script.js) 顶部的 `CHRISTMAS_CONFIG`，修改：

- `herName`：她的昵称
- `myName`：你的落款
- `dateLabel`：日期文字
- `letterLines`：信件正文
- `treeWishes`：点击圣诞树弹出的祝福语

## 🚀 本地预览

直接用浏览器打开 `index.html`，或在项目目录下运行：

```bash
python3 -m http.server 8080
```

然后访问 `http://localhost:8080`。
