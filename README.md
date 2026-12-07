# 女神异闻录 · PERSONA 入门推荐站（P3 / P4 / P5）

一个面向**没接触过这个 IP 的新手**的《女神异闻录》推荐站：首页先讲清「它是什么」，再用「哪一作适合你」帮新手三选一，配齐口碑、避坑与常见问题；按 **P3 / P4 / P5** 三作分页，每作各自的美术风格，并各有「普通 / 异世界」双空间切换。
纯前端、零依赖、零构建，直接打开 `index.html` 即可运行。

- **新手引导**：首页 `#/` 含「它是什么 · 一分钟看懂」「哪一作适合你（入坑路径）」「口碑 / 避坑」「常见问题」，以及全站可呼出的**名词小词典**与术语悬浮解释。
- **P3**：深夜蓝 × 斜切；普通 / **影时间**（切到后整页翻转为病态黄绿）。
- **P4**：明黄 × 黑 × 电视雪花；普通 / **电视空间**（叠加雪花与扫描线，转为电波紫）。
- **P5**：猩红 × 黑 × 漫画分镜；普通 / **印象空间**（转为紫黑并浮出斜切分镜）。
- 每作页头附「适合谁 / 上手难度 / 通关时长 / 入坑推荐度」徽章，页面含年代史、作品库、角色、面具图鉴、塔罗与测验。

## 预览

| 主页 · 入口 | P3 · 影时间 |
| --- | --- |
| ![首页](assets/preview-home.jpg) | ![影时间](assets/preview-dark-hour.jpg) |

| 作品档案 · 官方主视觉 | 角色 · 官方立绘 |
| --- | --- |
| ![作品档案](assets/preview-archive.jpg) | ![角色](assets/preview-characters.jpg) |

| 三作页面过场（按作品换肤） |
| --- |
| ![过场](assets/preview-cutin.jpg) |

---

## 用 HBuilderX 打开（课堂演示）

这是一个**普通 Web 项目**，不是 uni-app：没有 `manifest.json`，不需要装依赖，也不需要构建。

1. 解压 `persona-archive-hbuilderx.zip`，得到 `persona-archive` 文件夹。
2. 打开 HBuilderX → 菜单 **文件 → 打开目录** → 选择 `persona-archive`。
3. 左侧项目树里右键 `index.html` → **运行到浏览器 → Chrome**（或 Edge）。
   HBuilderX 会自动起一个内置服务器，地址类似 `http://localhost:8080/persona-archive/index.html`。
4. 也可以右键 `index.html` → **运行到内置浏览器**；若内置浏览器表现异常，改用 Chrome / Edge。
5. 展示手机效果：Chrome 按 `F12` → 设备模拟（390 × 844），或直接把窗口缩窄。

> **不要**选「运行到手机或模拟器」「运行到 uni-app 基座」——本项目没有使用 uni-app 运行时。
> 双击 `index.html` 也能打开，但 `file://` 下个别浏览器会限制 localStorage 与音频，所以演示建议用上面的「运行到浏览器」。

---

## 快速开始

**方式一：直接打开**

双击 `index.html`。不需要服务器，也不需要联网（字体使用系统字体）。

**方式二：本地服务器（推荐，避免个别浏览器的 file:// 限制）**

```bash
# 在本目录执行任意一条
python -m http.server 8000
npx serve .
```

然后访问 `http://localhost:8000/`。

> 首次进入会有约 1.3 秒的开场动画，点击任意位置可跳过。

---

## 目录结构

```
persona-archive/
├─ index.html              页面骨架：七个视图 + 侧栏 + 弹层
├─ css/
│  ├─ base.css             设计变量、重置、字体、颗粒 / 网格氛围层
│  ├─ layout.css           顶栏、Hero、时钟、区块、页脚、响应式骨架
│  └─ components.css       按钮、年表、卡片、塔罗、测验、播放器
├─ js/
│  ├─ data.js              ★ 全站内容数据（作品 / 年表 / 角色 / 塔罗 / 测验 / 曲目）
│  ├─ audio.js             Web Audio 实时合成引擎（四首原创曲）
│  └─ app.js               路由、时钟、画布粒子、各页面渲染与交互
├─ assets/
│  ├─ char/                 29 张官方角色立绘（P3R / P4R / P5R）
│  ├─ covers/               14 张官方作品主视觉（各作官网）
│  ├─ favicon.svg
│  ├─ preview-home.jpg
│  ├─ preview-dark-hour.jpg
│  ├─ preview-archive.jpg
│  ├─ preview-characters.jpg
│  └─ preview-cutin.jpg
└─ README.md
```

---

## 页面与交互

| 页面 | 地址 | 可以做什么 |
| --- | --- | --- |
| 主页 | `#/` | 网站入口：P3/P4/P5 三作入口 + 年代史 / 作品 / 塔罗 / 测验 四板块 |
| P3 | `#/p3` | 深夜蓝 · P3 页：时钟、美学解析、SEES 角色、**面具图鉴**、普通 / 影时间切换 |
| P4 | `#/p4` | 明黄 · P4 页：特别搜查队角色、**面具图鉴**、普通 / 电视空间切换 |
| P5 | `#/p5` | 猩红 · P5 页：心之怪盗团角色、**面具图鉴**、普通 / 印象空间切换 |
| 年代史 | `#/timeline` | 发售年表 / 世界观年表双模式；按类型筛选；点击条目打开详情 |
| 作品 | `#/archive` | 26 部作品：关键词搜索、类型筛选、排序、收藏（存 localStorage） |
| 塔罗 | `#/arcana` | 22 张塔罗翻牌；随机抽牌；查看正 / 逆位置与代表角色 |
| 测验 | `#/quiz` | 七题计分，得出你的阿尔卡那；可保存结果、再测一次 |
| 声音 | `#/music` | 四首 Web Audio 实时合成曲，频谱可视化、音量、切歌 |
| 关于 | `#/about` | 设计说明、技术栈、快捷键、原创与版权声明 |

> 角色不再单列一页，而是按作品分别呈现在 P3 / P4 / P5 三页的角色网格里（P3 12 位、P4 9 位、P5 11 位，共 32 位）。
> 每作另附**面具图鉴**：收录该作面具的等级、属性、**获取路径**与代表性**技能**，可按获取方式（初始 / 剧情·觉醒 / 合体 / 支援）筛选。**点击任意面具卡**可打开详情弹层，查看阿尔卡那、获取方式、全部代表技能与**合成路径**（参考 bilibili 女神转生 WIKI 整理）。

### 主要交互

- **三作双空间**：右上角 `D` 按钮或作品页内的切换条。P3 → 影时间（黄绿）、P4 → 电视空间（电波紫 + 雪花扫描线）、P5 → 印象空间（紫黑 + 斜切分镜）。
- **三作过场**：切换页面时播放约 1.4 秒的斜切分镜，并按目标作品换肤——P3 蓝、P4 黄 + 电视雪花、P5 猩红斜切；点击或按任意键可跳过，`prefers-reduced-motion` 下自动关闭。
- **分享主题**：`index.html?dh=1` 直接以 P3 影时间打开，`?dh=0` 以日常蓝色打开。
- **鼠标蝴蝶**：移动鼠标会跟出三只蓝色蝴蝶（触屏与 `prefers-reduced-motion` 下自动关闭）。
- **快捷键**：`D` 切换空间 · `M` 音乐 · `/` 搜索 · `1–7` 切页 · `Esc` 关闭弹层。

### 本地存储

| key | 内容 |
| --- | --- |
| `psa:favorites` | 收藏的作品 id 数组 |
| `psa:darkhour` | 是否处于影时间（P3） |
| `psa:quizResult` | 上次测验结果（阿尔卡那 id） |

---

## 修改内容

**所有文案、作品、年表、角色、塔罗牌、测验题、曲目都在 `js/data.js` 的 `window.PDATA` 里**，改完刷新即可，不需要构建。

- 加一部作品：往 `games` 数组里加一项（`id / cat / date / title / titleEn / desc / facts / colors` …）。
- 加一条年表：往 `timeline`（现实发售）或 `worldTimeline`（世界观）里加一项。
- 改角色：`characters` 里改 `name / arcana / persona / quote / bio / tags`；`game` 字段决定它归到 P3 / P4 / P5 哪一页（P1/P2 角色已移除）。
- 加 / 改面具：`personas` 数组里加一项（`game / name / jp / arcana / lv / element / how 获取路径 / skills 技能数组 / note`）；`note` 取 `初始 / 合体 / 支援 / 其它(剧情·觉醒)` 决定筛选归类。
- 面具合成路径：`PERSONA_FUSION` 里以 `'game|name'` 为键，填 `{ recipe: ['素材A','素材B'...], extra: '附加条件' }`；详情弹层会自动显示。
- 改题库：`quiz` 数组，选项的 `a: ['fool','star']` 表示 +2 主、+1 次的两张牌。
- 改音乐：`tracks` 只控制显示信息；实际编曲在 `js/audio.js` 的 `PROG` 里。

---

## 设计说明（为什么是 P3）

Persona 3 的视觉几乎就是「深夜蓝」的同义词，本站把它拆成四层：

1. **颜色**：深蓝底 `#03060e`，只用一种青色高光 `#35d6ff`；青色只给可交互与重点信息。
2. **版式**：标题统一 `skewX(-7deg)` 斜切，数字用描边放大到出血，列表用细线、角标与编号切分。
3. **质感**：SVG 噪点做胶片颗粒、扫描线做 CRT 感、Canvas 画星尘与月亮、固定网格做"档案"感。
4. **影时间**：整套 CSS 变量在 `body.dark-hour` 下翻转为病态黄绿，连画布粒子都换色——颜色本身就是叙事。

所有程序化视觉（塔罗牌面、星图、作品封面底纹、粒子、影时间配色）都是 **CSS + SVG** 生成；角色立绘与作品主视觉为 ATLUS 官方素材，见下方来源说明。

---

## 官方图像来源

| 用途 | 来源 |
| --- | --- |
| P3 角色立绘 | [P3R 官方站](https://p3re.jp/) 角色页 |
| P4 角色立绘 | [P4R 官方站](https://p4re.jp/) 角色页（Yosuke 取自 [SEGA Asia 镜像](https://asia.sega.com/p4r/cn/)） |
| P5 角色立绘 | [P5R 官方站](https://p5r.jp/) 角色页 costume 立绘 |
| 作品主视觉 | 各作官网 `og:image`：[p3re.jp](https://p3re.jp/) · [p4re.jp](https://p4re.jp/) · [p5r.jp](https://p5r.jp/) · [p5x.jp](https://p5x.jp/) · [persona6.jp](https://persona6.jp/) · [p5s.jp](https://p5s.jp/) · [p5t.jp](https://p5t.jp/) · [pq2.jp](https://pq2.jp/) · [p5a.jp](https://p5a.jp/) · [persona3.jp](https://persona3.jp/) · [persona4.jp](https://persona4.jp/) · [persona5.jp](https://persona5.jp/) · [p3p](https://persona.atlus.com/p3p/) · [p4g](https://persona.atlus.com/p4g/) |

这些图片版权归 **ATLUS / SEGA** 所有，仅用于课程作业展示，不作商业用途。站内的塔罗牌面、星图、程序化封面底纹、粒子与配乐为原创或程序生成；角色台词为印象式改写，非官方译文。

---

## 技术

- HTML5 + CSS3（自定义属性、`clip-path`、3D `transform`、`color-mix`、`IntersectionObserver`）
- 原生 JavaScript（Hash 路由、Canvas 2D、Web Audio API、localStorage）
- 无框架、无构建、无 CDN 依赖

### 浏览器建议

Chrome / Edge / Firefox 近两年版本。`color-mix()` 与 CSS 变量在旧浏览器上会退化，但不影响阅读。
移动端 860px 以下为底部导航布局。

---

## 声明

本站为**非商业的同人 / 课程作业**，与 ATLUS、SEGA 无任何关系。
《女神异闻录》系列的名称、角色与世界观版权归其权利人所有。
角色立绘与作品主视觉来自 ATLUS 官方站点，版权归 ATLUS / SEGA，仅用于课程作业展示；如权利人要求可移除。
其余程序化视觉、配乐与文案为原创；角色台词为印象式改写，非官方译文。
资料整理自公开信息，如有错误以官方为准。

---

## 演示建议（30 秒版）

1. 打开首页，说明「影时间」概念 → 点右上角切换到影时间（配色整体反转）。
2. 进「年代史」，切到「世界观年表」→ 说明双线设计。
3. 进「档案」，搜「3」→ 打开《女神异闻录 3 Reload》详情侧栏。
4. 进「角色」，翻一张卡片；进「阿尔卡那」抽一张牌。
5. 进「测验」答完七题，展示结果卡。
6. 进「声音」点播放，展示实时频谱与四首曲子（切歌 / 音量）。
7. 最后用手机宽度或设备模拟展示底部导航与响应式。
