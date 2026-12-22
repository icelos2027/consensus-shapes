# 默契的形状

十间小展室，每间用一张可以拖动或点选的图，讲一件关于共识和规范的事：谢林点、规矩的传递、偏好伪装、多元无知、两种显眼、约定的代价、阈值模型、从众实验、共同知识、观点分化。每间一个手柄、一个读数、一段可以展开的说明。没有动画，没有声音，不会自动播放。

第 8 间的次数取自阿施的线段实验，其余画面都是简化模型算出的示意，不是测量。

纯静态页面：`index.html` 包含全部内容和脚本。

## 在 iPhone 上使用

用 Safari 打开网址 → 分享 → 添加到主屏幕。第一次打开时会把页面和字体（约 1.5 MB）存到手机上，之后可以离线使用。配色和字号只保存在本机。

## 修改

`index.html`、`fonts/` 和 `sw.js` 里的 `VERSION`、`FONTS` 两行由另一处的源文件生成（`reading/consensus-shapes/`，运行 `python3 build.py`），不要直接手改。推送到 main 后，GitHub Actions 会自动发布。图标由 `tools/icons.py` 生成。

## 素材与许可

- 字体：[霞鹜文楷 GB 屏幕阅读版](https://github.com/lxgw/LxgwWenKai-Screen)（SIL OFL 1.1），网页分包来自 [lxgw-wenkai-screen-web](https://github.com/CMBill/lxgw-wenkai-screen-web)，只保留页面用到的分包。许可证见 `licenses/`。
