# 5P 医学 · 微信小店商品图 Skill

把一份线上课程资料排成商品主图、导师方卡、课程大纲和详情长图。模板自带两款字体与八色方形背景。浏览器可以离线预览。

**[下载完整安装包](https://github.com/ChiMind/5p-wechat-shop/releases/download/v1.0.0/5p-wechat-shop.zip)**　·　[下载历史案例四张图](https://github.com/ChiMind/5p-wechat-shop/releases/download/v1.0.0/5p-wechat-shop-examples.zip)

## 第一次使用

1. 下载上方安装包，把 ZIP 拖进 Codex，发送下面这句话。

> 请检查 5p-wechat-shop.zip，把 5p-wechat-shop 文件夹安装到用户级 ~/.agents/skills/ 下，保留已有版本，验证 SKILL.md 和素材是否齐全。

2. 新开对话，输入 `$5p-wechat-shop`。看不到时重启 Codex。手动安装时，Windows 路径为 `%USERPROFILE%\.agents\skills\5p-wechat-shop\SKILL.md`，macOS 为 `~/.agents/skills/5p-wechat-shop/SKILL.md`。避免多套一层同名目录。
3. 附上课程介绍、目录和可使用的讲师照片，复制下面的提示。

> $5p-wechat-shop 请根据附件制作微信小店商品四件套。先核对课名、讲师、授课形式和目录。缺失资料请列出来，不沿用示例。先给我看主图缩略图，再输出 PNG、JPG 和可编辑文件。

无导师商品可以说「本商品无讲师，只做主图、大纲和详情」。只要一张图时可以说「只做导师方卡」。

## 案例与成品

| [商品主图](examples/01.jpg) | [导师方卡](examples/02.jpg) |
| --- | --- |
| ![商品主图](examples/01.jpg) | ![导师方卡](examples/02.jpg) |

[查看课程大纲](examples/03.jpg)　·　[查看详情长图](examples/04.jpg)

示例选自石世明老师的睡眠课程历史项目。前三张为历史成品，第四张按同一课程资料重新排版，未沿用旧二维码。安装包不含单独的人像原片或抠图。初次打开主图模板会显示无照片版，导师方卡显示姓氏占位。实际发布前请替换全部课程资料并确认照片、字体、品牌和课程文案的使用授权。

| 图片 | 代号 | 输出尺寸 |
| --- | --- | --- |
| 商品主图 | cover | 1200 × 1200，另有 200 × 200 检查图 |
| 导师方卡 | mentor | 1500 × 1500，每位导师一张，超过四人仅出主讲 |
| 课程大纲 | outline | 1500 宽，高度自适应，每 16 行分页 |
| 商品详情 | detail | 1500 宽，高度自适应 |

## 换课与预览

复制整个 assets 文件夹为「我的商品」，编辑其中的 course.js，保留文件开头的 const shop 和末尾的辅助代码。可直接请 Codex 代改。双击副本中的四个 HTML 文件即可预览首张对应图片。

- c 是 1 到 8 的色号，title 用 | 分行，format 是授课形式，structure 是课时说明。
- teachers 的 img 填透明半身图路径，portrait 填方卡照片路径。例如把图片复制到副本，填写 `讲师.png`。无导师时用空数组。照片留空只做试排。
- rows 每行为 `["第一讲","课程导入","",["学习目标 · 10 分钟","预习方法"]]`。第三项是可选日期。
- pitch 是一句介绍，gains 是课程收获，audience 是人群，access 是学习方式，signup 是报名说明。详情页自动复用讲师与大纲。

## 可选的高清导出

可把本节交给 Codex。准备 Node.js 22.12 或更高版本、npm 和 Chrome 或 Edge。首次安装依赖通常需要网络。在解压后的工作副本里打开终端，确保当前目录有 package.json。

```sh
npm install
node scripts/render.cjs "./assets" "./试做成品"
node scripts/render.cjs "./我的商品" "./商品成品" cover,outline
```

找不到浏览器时运行 `npx playwright install chromium`。每次选择全新的输出文件夹。换电脑时把自己制作的课程副本、配色记录和照片另行保存，安装包只提供模板和案例。图片导出后仍需检查文字、人物和商品信息，再按平台实际要求上架。
