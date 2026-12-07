/* =========================================================================
   影时间档案 · PERSONA SERIES ARCHIVE
   data.js — 全站内容数据层
   -------------------------------------------------------------------------
   说明：本文件是"可编辑的数据源"。想改文案 / 加作品 / 换角色，只改这里。
   所有时间均为公开发售日（日本首发），格式 YYYY-MM-DD。
   本作品为课程作业性质的同人项目，与 ATLUS / SEGA 无关。
   ========================================================================= */
window.PDATA = (function () {
  'use strict';

  /* ------------------------------------------------------------------ 分类 */
  const CATS = {
    main:     { label: '本篇', short: 'MAIN', desc: '编号正统作品' },
    enhanced: { label: '强化版', short: 'ENHANCED', desc: '追加内容的完全版' },
    remake:   { label: '重制', short: 'REMAKE', desc: '以新引擎重建' },
    spinoff:  { label: '外传', short: 'SPIN-OFF', desc: '派生玩法与联动' },
    media:    { label: '影像', short: 'ANIME', desc: '动画 / 剧场版' },
    future:   { label: '新作', short: 'NEXT', desc: '已公布、未发售' },
    event:    { label: '事件', short: 'EVENT', desc: '周年 / 公布 / 里程碑' }
  };

  /* -------------------------------------------------------------- 时代分段 */
  const ERAS = [
    { id: 'origin', span: '1996 — 2000', title: '起源', sub: 'ORIGIN', text: '从《女神转生》的外传出发，用校园怪谈与荣格心理学，写下"人格面具"的第一行定义。' },
    { id: 'gap',    span: '2001 — 2005', title: '沉寂', sub: 'HIATUS', text: '系列换血与探索的四年。旧作被移植、被重制，新的方向还在暗处成形。' },
    { id: 'gold',   span: '2006 — 2012', title: '黄金期', sub: 'GOLDEN', text: '影时间与稻羽市。日历、社群、日常与战斗的双线结构，在这一段被彻底定型。' },
    { id: 'expand', span: '2013 — 2019', title: '扩张', sub: 'EXPANSION', text: '剧场版、格斗、音游、迷宫。怪盗的红黑色把系列推向全世界。' },
    { id: 'remake', span: '2020 — 2027', title: '重制', sub: 'REBIRTH', text: '旧作以现代规格重生，新作带着新的颜色走来。系列站在下一个三十年的门口。' }
  ];

  /* ------------------------------------------------------------------ 作品 */
  const games = [
    {
      id: 'p1', num: '01', cat: 'main', year: 1996, date: '1996-09-20',
      title: '女神异闻录 Persona', jp: '女神異聞録ペルソナ', en: 'Revelations: Persona',
      platforms: ['PS1'], setting: '御影町 · 圣艾尔米学园', keyword: '初始之章 · 另一个自己',
      hook: '「你就是我，我就是你。」',
      desc: '系列的原点。圣艾尔米学园的学生在"Persona 游戏"中召唤出另一个自己，御影町随之被异界吞没。人格面具、阿尔卡那、天鹅绒房间——系列往后三十年反复回到的词汇，都在这里第一次出现。',
      facts: ['系列第一作，1996 年发售于 PS1', '首次确立"Persona = 另一个自己"的核心设定', '追加剧情"雪之女王"后来成为系列重要的叙事传统'],
      colors: ['#0d1733', '#2f5ea8'], accent: '#8fb8ff'
    },
    {
      id: 'p2is', num: '02', cat: 'main', year: 1999, date: '1999-06-24',
      title: '女神异闻录 2 罪', jp: 'ペルソナ2 罪', en: 'Persona 2: Innocent Sin',
      platforms: ['PS1'], setting: '珠閒瑠市', keyword: '谣言成真 · 心之影',
      hook: '「只要有人相信，谎言就会变成真的。」',
      desc: '舞台移到港湾城市珠閒瑠市。"只要流传得够广，谣言就会成真"——都市传说成为一种系统，Joker 与"心之影"把整座城市拖向毁灭。系列第一次把"集体无意识"写进主线，也第一次让玩家为自己的选择付出代价。',
      facts: ['"谣言成真"系统：传闻会改变城镇、商店与敌人', '周防达哉、天野舞耶、丽莎等角色登场', '结局直接连接到《罚》，构成完整双部曲'],
      colors: ['#2a0a22', '#a3124a'], accent: '#ff6f9d'
    },
    {
      id: 'p2ep', num: '03', cat: 'main', year: 2000, date: '2000-06-29',
      title: '女神异闻录 2 罚', jp: 'ペルソナ2 罰', en: 'Persona 2: Eternal Punishment',
      platforms: ['PS1'], setting: '平行世界的珠閒瑠市', keyword: '背负 · 赎罪',
      hook: '「这一次，换我来记住。」',
      desc: '《罪》的平行世界续篇，以天野舞耶为视角展开。前作的选择留下无法抹去的伤痕，而这一次要面对的是"如何背负罪"。系列中最沉重、也最被核心玩家称道的剧本之一，2012 年在 PSP 上重制。',
      facts: ['双部曲后篇，与前作共享世界观却走向不同结局', '系列首次以女性角色担任可操作主人公', 'PSP 强化版于 2012 年推出'],
      colors: ['#07242a', '#1a7a78'], accent: '#5ff0d0'
    },
    {
      id: 'p3', num: '04', cat: 'main', year: 2006, date: '2006-07-13',
      title: '女神异闻录 3', jp: 'ペルソナ3', en: 'Persona 3',
      platforms: ['PS2'], setting: '辰巳ポートアイランド', keyword: '影时间 · 塔耳塔洛斯',
      hook: '「一天与一天之间，藏着无人知晓的一小时。」',
      desc: '转学生结城理加入特别课外活动部（SEES），在每天午夜出现的"影时间"里与阴影战斗。塔耳塔洛斯一层层向上，日常一寸寸向前，而结局早已写在月亮背面。系列在这一作完成当代化：日历推进、社群（Commu）、日常与战斗的双线叙事，全部定型。',
      facts: ['"影时间"与"塔耳塔洛斯"成为系列标志性意象', '社群（Commu）系统在此定型，并影响此后全部作品', '2007 年推出 FES，2009 年推出携带版，2024 年完全重制'],
      colors: ['#03102f', '#0b3fd8'], accent: '#35d6ff'
    },
    {
      id: 'p4', num: '05', cat: 'main', year: 2008, date: '2008-07-10',
      title: '女神异闻录 4', jp: 'ペルソナ4', en: 'Persona 4',
      platforms: ['PS2'], setting: '稻羽市', keyword: '深夜电视 · 雾',
      hook: '「雨夜的零点，电视里会出现另一个人。」',
      desc: '乡间小镇稻羽市，雨夜零点能看见"深夜电视"。转学生鸣上悠与伙伴们组成搜查队，一边调查连续失踪案，一边在电视世界里直面每个人不愿承认的另一面。明黄色与黑色，青春悬疑与小镇日常，让它成为系列最"温暖"的一作。',
      facts: ['"深夜电视"与"雾"构成层层递进的悬疑结构', '主题从"面对死亡"转向"接纳自己不想要的那部分"', '2012 年推出《黄金版》，新增玛丽与大量日常内容'],
      colors: ['#2a1704', '#d8a300'], accent: '#ffd94a'
    },
    {
      id: 'p5', num: '06', cat: 'main', year: 2016, date: '2016-09-15',
      title: '女神异闻录 5', jp: 'ペルソナ5', en: 'Persona 5',
      platforms: ['PS3', 'PS4'], setting: '东京', keyword: '心之怪盗团 · 殿堂',
      hook: '「你的心，我们收下了。」',
      desc: '被诬陷的少年雨宫莲转学到东京，意外踏入名为"殿堂"的心之世界。他与同伴组成心之怪盗团，用"改心"撬动腐败的大人世界。红黑配色、酸性爵士与漫画分镜式演出，让系列第一次真正意义上走向全球。',
      facts: ['系列最大众化的一作，全球销量突破千万级', '2020 年推出《皇家版》（Royal），新增第三学期', '2022 年起陆续登陆多平台，2024 年推出衍生新作《幻影异闻录 X》'],
      colors: ['#1a0208', '#c8102e'], accent: '#ff2e4d'
    },
    {
      id: 'p5x', num: '07', cat: 'main', year: 2025, date: '2025-06-26',
      title: '女神异闻录 5 幻影异闻录 X', jp: 'ペルソナ5: The Phantom X', en: 'Persona 5: The Phantom X',
      platforms: ['iOS', 'Android', 'PC'], setting: '近未来的东京', keyword: '新的怪盗团',
      hook: '「怪盗的日常，从今天开始。」',
      desc: '由完美世界与 Atlus 合作的全新作品，免费游玩、登陆手机与 PC。新主人公与新的怪盗团在东京展开故事，是系列第一次以长线运营的方式，讲述"怪盗"们在白天与黑夜之间的生活。',
      facts: ['2024 年 4 月在中国先行上线，2025 年 6 月全球上线', '系列首个免费游玩的正统新作', '采用 3D 都市探索与回合制战斗的组合'],
      colors: ['#12021f', '#7a1fd6'], accent: '#d08bff'
    },
    {
      id: 'p3fes', num: '08', cat: 'enhanced', year: 2007, date: '2007-04-19',
      title: '女神异闻录 3 FES', jp: 'ペルソナ3 フェス', en: 'Persona 3 FES',
      platforms: ['PS2'], setting: '辰巳ポートアイランド', keyword: '后日谈 · Episode Aigis',
      hook: '「故事结束之后，还有一段路要走。」',
      desc: '《女神异闻录 3》的加强版，追加"后日谈 Episode Aigis"。当主角的故事已经落幕，玩家要跟着艾吉斯回到那个空荡荡的宿舍，重新回答"为什么还要继续战斗"。',
      facts: ['追加约 30 小时的后日谈剧情', '新增 Persona 合体与难度选项', '2024 年重制版以 DLC 形式复刻了这一章'],
      colors: ['#0a1430', '#3b2a7a'], accent: '#8f7dff'
    },
    {
      id: 'p3p', num: '09', cat: 'enhanced', year: 2009, date: '2009-10-29',
      title: '女神异闻录 3 携带版', jp: 'ペルソナ3 ポータブル', en: 'Persona 3 Portable',
      platforms: ['PSP'], setting: '辰巳ポートアイランド', keyword: '女性主人公 · 另一个一年',
      hook: '「如果那一年，换成她来过呢？」',
      desc: '携带版加入可选的女性主人公，并改为俯视视角与更精简的探索。新增的社群让她可以走进伙伴们原本紧闭的房间——系列第一次可以"以她的身份"度过那一年，也第一次让同一个故事有了两种体温。',
      facts: ['系列首次可选女性主人公', '新增大量专属社群与结局分歧', '2023 年移植至现代平台，首次官方中文'],
      colors: ['#0b2240', '#1e8fd0'], accent: '#ff9ecf'
    },
    {
      id: 'p4g', num: '10', cat: 'enhanced', year: 2012, date: '2012-06-14',
      title: '女神异闻录 4 黄金版', jp: 'ペルソナ4 ザ・ゴールデン', en: 'Persona 4 Golden',
      platforms: ['PS Vita'], setting: '稻羽市', keyword: '追加剧情 · 玛丽',
      hook: '「这个夏天，比记忆里更长一点。」',
      desc: '《女神异闻录 4》的完全版，新增玛丽、摩托车与大量日常事件。它把"小镇的夏天"这件事做到了极致：神社、河堤、烟火、考试、打工，以及一场谁都不想结束的告别。',
      facts: ['新增角色玛丽与专属结局', '追加大量日常、合体与迷宫内容', '2023 年移植至现代平台，销量再创新高'],
      colors: ['#2a1c02', '#e0b400'], accent: '#ffe680'
    },
    {
      id: 'p5r', num: '11', cat: 'enhanced', year: 2019, date: '2019-10-31',
      title: '女神异闻录 5 皇家版', jp: 'ペルソナ5 ザ・ロイヤル', en: 'Persona 5 Royal',
      platforms: ['PS4'], setting: '东京', keyword: '第三学期 · 丸喜的世界',
      hook: '「一个没有痛苦的世界，你要不要？」',
      desc: '《女神异闻录 5》的强化版，加入芳泽霞、丸喜拓人与第三学期。当"改心"变成"直接给你幸福"，怪盗团必须回答一个更难的问题：被修正过的人生，还算不算自己的人生。',
      facts: ['新增第三学期与全新结局', '追加芳泽霞、丸喜拓人两名关键角色', '系列单作销量最高的一版，并持续推出多平台版本'],
      colors: ['#1a0308', '#e01a3a'], accent: '#ff7b8f'
    },
    {
      id: 'p3r', num: '12', cat: 'remake', year: 2024, date: '2024-02-02',
      title: '女神异闻录 3 Reload', jp: 'ペルソナ3 リロード', en: 'Persona 3 Reload',
      platforms: ['PS5', 'PS4', 'XSX', 'PC'], setting: '辰巳ポートアイランド', keyword: '完全重制 · 蓝色的回归',
      hook: '「再一次，迎接那个黎明。」',
      desc: '《女神异闻录 3》的完全重制。以现代引擎重建辰巳ポートアイランド，保留原作的骨架，重写战斗、演出与 UI，让"影时间"第一次以当代水准呈现。深蓝、青色高光与巨幅斜切排版，也成了这一代玩家认识 P3 的第一印象。',
      facts: ['系列最新完全重制作品', '追加"Episode Aigis"后日谈 DLC', '中文版同步推出，成为许多新玩家的入坑作'],
      colors: ['#02122e', '#1155e8'], accent: '#5ce1ff'
    },
    {
      id: 'p4r', num: '13', cat: 'remake', year: 2027, date: '2027-02-18',
      title: '女神异闻录 4 Revival', jp: 'ペルソナ4 リバイバル', en: 'Persona 4 Revival',
      platforms: ['PS5', 'XSX', 'PC', 'Switch 2'], setting: '稻羽市', keyword: '重制 · 雾再来',
      hook: '「雨还会下，电视还会亮。」',
      desc: '《女神异闻录 4》的重制版。2025 年 6 月首次公布，2026 年确认于 2027 年 2 月 18 日发售，稻羽市将在新引擎里再次起雾。',
      facts: ['2025 年 6 月首次公布', '2027-02-18 登陆 PS5 / Xbox Series / PC', 'Switch 2 版 2027-05-20 发售'],
      colors: ['#1b1404', '#d9b21a'], accent: '#ffe14d'
    },
    {
      id: 'p6', num: '14', cat: 'future', year: 2026, date: '2026-06-07',
      title: '女神异闻录 6', jp: 'ペルソナ6', en: 'Persona 6',
      platforms: ['未定'], setting: '未公开', keyword: '绿色 · 新章',
      hook: '「下一张牌，还没翻开。」',
      desc: '2026 年 6 月，Atlus 在 Xbox Games Showcase 上正式公布《女神异闻录 6》，并放出标志。绿色成为这一代的主色，官方表示系列不会止步于 6——但发售日仍然未定。',
      facts: ['2026-06-07 于 Xbox Games Showcase 正式公布', '主色调为绿色，官方暂未公布发售日与平台', 'Atlus 表示《6》不是系列的终点'],
      colors: ['#03170a', '#18c05a'], accent: '#7dffb0'
    },
    /* ---------------------------------------------------------- 外传 / 联动 */
    {
      id: 'p4a', num: '15', cat: 'spinoff', year: 2012, date: '2012-03-01',
      title: '女神异闻录 4 终极深夜竞技场', jp: 'ペルソナ4 ジ・アルティメット イン マヨナカアリーナ', en: 'Persona 4 Arena',
      platforms: ['PS3', 'Xbox 360', 'AC'], setting: '稻羽市 · 影时间', keyword: '格斗 · 两代交汇',
      hook: '「两个城市，同一个午夜。」',
      desc: '由《苍翼默示录》团队制作的格斗外传，让 P3 与 P4 的角色同台。故事模式延续两作的正史，解释了"影时间"与"深夜电视"之间那条看不见的线。',
      facts: ['系列首部格斗游戏，由 Arc System Works 开发', '剧情为 P4 之后的正统续篇', '2013 年推出续作《Ultimax》'],
      colors: ['#101828', '#4257a8'], accent: '#9db4ff'
    },
    {
      id: 'p4au', num: '16', cat: 'spinoff', year: 2013, date: '2013-11-28',
      title: '女神异闻录 4 终极深夜竞技场 Ultimax', jp: 'ペルソナ4 ジ・アルティマックス ウルトラスープレックスホールド', en: 'Persona 4 Arena Ultimax',
      platforms: ['PS3', 'Xbox 360'], setting: '稻羽市', keyword: '格斗 · 影时间再临',
      hook: '「这一次，连影子都站起来了。」',
      desc: '前作格斗的续篇，加入更多可操作角色与"影子"版本。剧情接在《女神异闻录 3》与《4》之间，把两代人的结局缝在一起。',
      facts: ['新增大量角色与"Shadow"形态', '剧情上连接 P3 与 P4 的时间线', '2022 年推出移植版'],
      colors: ['#141021', '#5a3fa8'], accent: '#c0a8ff'
    },
    {
      id: 'pq', num: '17', cat: 'spinoff', year: 2014, date: '2014-06-05',
      title: '女神异闻录 Q 迷宫暗影', jp: 'ペルソナQ シャドウ オブ ザ ラビリンス', en: 'Persona Q: Shadow of the Labyrinth',
      platforms: ['3DS'], setting: '八十神高中 · 异界迷宫', keyword: '迷宫 · 两代同堂',
      hook: '「放学后，走廊变成了迷宫。」',
      desc: 'P3 与 P4 的两队人马被拉进同一座会变化的迷宫。Q 版画风、第一人称迷宫探索与系列熟悉的回合制，把两代人的日常放进同一个屋檐下。',
      facts: ['系列首部《世界树迷宫》式第一人称迷宫 RPG', 'P3 / P4 全员同场，剧情为独立外传', '2018 年推出续作《Q2 新电影迷宫》'],
      colors: ['#101a28', '#2b6bb0'], accent: '#8fd0ff'
    },
    {
      id: 'p4d', num: '18', cat: 'spinoff', year: 2015, date: '2015-06-25',
      title: '女神异闻录 4 通宵热舞', jp: 'ペルソナ4 ダンシング・オールナイト', en: 'Persona 4: Dancing All Night',
      platforms: ['PS Vita'], setting: '稻羽市 · 梦境舞台', keyword: '音游 · 节奏',
      hook: '「跟着节拍，把夜晚跳完。」',
      desc: '系列第一部音乐游戏。理世复出、伙伴们被卷进"午夜舞台"，用节奏战斗解决事件。它把 P4 的爵士流行曲库重新编曲，也成为后来 P3D / P5D 的原型。',
      facts: ['系列首部节奏动作游戏', '收录大量 P4 名曲的 Remix 版本', '2018 年与 P3D / P5D 组成"舞蹈三部曲"'],
      colors: ['#121022', '#3f2b8f'], accent: '#8ef0ff'
    },
    {
      id: 'p3d', num: '19', cat: 'spinoff', year: 2018, date: '2018-05-24',
      title: '女神异闻录 3 月夜热舞', jp: 'ペルソナ3 ダンシング・ムーンナイト', en: 'Persona 3: Dancing in Moonlight',
      platforms: ['PS4', 'PS Vita'], setting: '天鹅绒房间 · 舞台', keyword: '音游 · 月光',
      hook: '「把那一年的夏天，跳成一支舞。」',
      desc: '以 P3 曲库为核心的节奏游戏，SEES 全员在舞台化的天鹅绒房间里起舞。对老玩家来说，这是一次难得的"全员都在"的聚会。',
      facts: ['与《P5D》同日发售', '收录 P3 系列曲目的新编曲', '剧情为独立短篇，不影响正史'],
      colors: ['#070f2a', '#1f5fd0'], accent: '#5ce1ff'
    },
    {
      id: 'p5d', num: '20', cat: 'spinoff', year: 2018, date: '2018-05-24',
      title: '女神异闻录 5 星夜热舞', jp: 'ペルソナ5 ダンシング・スターナイト', en: 'Persona 5: Dancing in Starlight',
      platforms: ['PS4', 'PS Vita'], setting: '天鹅绒房间 · 舞台', keyword: '音游 · 星夜',
      hook: '「今夜，怪盗只跳舞。」',
      desc: '以 P5 曲库为核心的节奏游戏。怪盗团换上舞台服装，在霓虹与黑白条纹之间跳舞，把 P5 的酸性爵士推到最亮。',
      facts: ['与《P3D》同日发售，存档可互通特典', '收录 P5 名曲的新编曲', '2022 年起随合集登陆更多平台'],
      colors: ['#1a0410', '#c01840'], accent: '#ff5f9e'
    },
    {
      id: 'pq2', num: '21', cat: 'spinoff', year: 2018, date: '2018-11-29',
      title: '女神异闻录 Q2 新电影迷宫', jp: 'ペルソナQ2 ニュー シネマ ラビリンス', en: 'Persona Q2: New Cinema Labyrinth',
      platforms: ['3DS'], setting: '电影院 · 迷宫', keyword: '迷宫 · 三代同堂',
      hook: '「银幕里面，是另一个迷宫。」',
      desc: 'P3、P4、P5 三代角色同场的第一人称迷宫 RPG。舞台是被电影填满的异空间，每一层迷宫都对应一部"没拍完的电影"。',
      facts: ['系列首次三代主人公同场', '3DS 末期作品，画面与演出大幅进化', '剧情为独立外传'],
      colors: ['#160f24', '#6a2bb0'], accent: '#c99bff'
    },
    {
      id: 'p5s', num: '22', cat: 'spinoff', year: 2020, date: '2020-02-20',
      title: '女神异闻录 5 乱战 魅影攻手', jp: 'ペルソナ5 スクランブル ザ ファントム ストライカーズ', en: 'Persona 5 Strikers',
      platforms: ['PS4', 'Switch', 'PC'], setting: '日本各地', keyword: '动作 · 公路旅行',
      hook: '「暑假，从东京出发。」',
      desc: '与 ω-Force 合作的动作 RPG，也是 P5 的正统后日谈。怪盗团开着面包车环游日本，在涩谷、仙台、大阪、冲绳的"牢狱"里战斗。',
      facts: ['P5 的正统续篇，剧情接在《皇家版》之后', '无双式动作战斗，保留 Persona 合体与弱点系统', '2021 年推出全球版'],
      colors: ['#1a0208', '#d81b3a'], accent: '#ff8a5c'
    },
    {
      id: 'p5t', num: '23', cat: 'spinoff', year: 2023, date: '2023-11-17',
      title: '女神异闻录 5 战略版', jp: 'ペルソナ5 タクティカ', en: 'Persona 5 Tactica',
      platforms: ['PS5', 'PS4', 'Switch', 'Xbox', 'PC'], setting: '异世界革命', keyword: '战棋 · 革命',
      hook: '「举起旗帜，推翻这个王国。」',
      desc: '战棋玩法的外传。怪盗团误入一个被"军团"统治的异世界，与革命军一起推翻暴政。Q 版比例、掩体射击与连锁攻击，是系列对 SRPG 的一次正面回应。',
      facts: ['系列首部正统战棋作品', '剧情为独立外传，Q 版角色比例', '2023 年 11 月同步登陆多平台'],
      colors: ['#0d0a14', '#d81b3a'], accent: '#ffd166'
    },
    /* --------------------------------------------------------------- 影像 */
    {
      id: 'p4a-anime', num: '24', cat: 'media', year: 2011, date: '2011-10-06',
      title: '女神异闻录 4 动画', jp: 'Persona 4 the ANIMATION', en: 'Persona 4: The Animation',
      platforms: ['TV'], setting: '稻羽市', keyword: 'TV 动画 · 全员',
      hook: '「把那段夏天，再看一遍。」',
      desc: 'P4 的电视动画版，以 25 集的篇幅完整改编主线，并把游戏里的日常与战斗节奏重新剪辑。2014 年推出《黄金版》动画。',
      facts: ['由 AIC ASTA 制作，2011 年 10 月开播', '完整覆盖 P4 主线与真结局', '2014 年推出《Golden》动画版'],
      colors: ['#251a03', '#c9a400'], accent: '#ffe066'
    },
    {
      id: 'p3movie', num: '25', cat: 'media', year: 2013, date: '2013-11-23',
      title: '女神异闻录 3 剧场版', jp: 'ペルソナ3 THE MOVIE', en: 'Persona 3 The Movie',
      platforms: ['剧场'], setting: '辰巳ポートアイランド', keyword: '四部剧场版',
      hook: '「这一次，把那个结局看得更清楚。」',
      desc: 'P3 的四部剧场版，从《#1 Spring of Birth》到《#4 Winter of Rebirth》，以极高的作画水准重述那一年。对许多玩家来说，这是理解 P3 结局最直接的一次。',
      facts: ['四部曲：2013 / 2014 / 2015 / 2016 年依次上映', '由 A-1 Pictures 制作', '结局演出被视为系列改编的标杆'],
      colors: ['#050c22', '#0a3aa8'], accent: '#67c8ff'
    },
    {
      id: 'p5a', num: '26', cat: 'media', year: 2018, date: '2018-04-07',
      title: '女神异闻录 5 动画', jp: 'PERSONA5 the Animation', en: 'Persona 5: The Animation',
      platforms: ['TV'], setting: '东京', keyword: 'TV 动画 · 怪盗',
      hook: '「把偷走的心，还给这个城市。」',
      desc: 'P5 的电视动画版，2018 年 4 月开播，完整改编主线并加入原创篇章。红黑配色与爵士乐在动画里被进一步放大。',
      facts: ['由 CloverWorks 制作，2018 年 4 月开播', '改编 P5 主线，并推出 OVA 与特别篇', '2020 年推出《Royal》相关特别篇'],
      colors: ['#170308', '#b70f2c'], accent: '#ff4d6d'
    }
  ];

  /* ---------------------------------------------------------- 现实发售年表 */
  const timeline = [
    { date: '1996.09', year: 1996, cat: 'game', title: '《女神异闻录 Persona》发售', text: '系列第一作登陆 PS1。校园、怪谈、人格面具，一个全新的系列从"女神转生"的支线里独立出来。', gameId: 'p1' },
    { date: '1999.06', year: 1999, cat: 'game', title: '《女神异闻录 2 罪》发售', text: '舞台移到珠閒瑠市，"谣言成真"成为系统。系列第一次把都市传说写进主线。', gameId: 'p2is' },
    { date: '2000.06', year: 2000, cat: 'game', title: '《女神异闻录 2 罚》发售', text: '双部曲完结。以舞耶为视角，讲述如何背负前作留下的罪。', gameId: 'p2ep' },
    { date: '2006.07', year: 2006, cat: 'game', title: '《女神异闻录 3》发售', text: '影时间、塔耳塔洛斯、社群系统。系列从此进入"日历式"结构，也进入最广为人知的时代。', gameId: 'p3' },
    { date: '2007.04', year: 2007, cat: 'version', title: '《女神异闻录 3 FES》发售', text: '追加后日谈 Episode Aigis。', gameId: 'p3fes' },
    { date: '2008.07', year: 2008, cat: 'game', title: '《女神异闻录 4》发售', text: '稻羽市、深夜电视、雾。明黄色的小镇青春，成为系列口碑的又一个高点。', gameId: 'p4' },
    { date: '2009.10', year: 2009, cat: 'version', title: '《女神异闻录 3 携带版》发售', text: '系列首次可选女性主人公。', gameId: 'p3p' },
    { date: '2011.10', year: 2011, cat: 'media', title: '《女神异闻录 4》动画开播', text: 'P4 改编为 TV 动画，系列的影像化进入正轨。', gameId: 'p4a-anime' },
    { date: '2012.03', year: 2012, cat: 'spinoff', title: '《女神异闻录 4 终极深夜竞技场》发售', text: '系列第一部格斗游戏，P3 与 P4 两代角色同台。', gameId: 'p4a' },
    { date: '2012.06', year: 2012, cat: 'version', title: '《女神异闻录 4 黄金版》发售', text: '追加玛丽与大量日常，成为 PS Vita 时代的代表作。', gameId: 'p4g' },
    { date: '2013.11', year: 2013, cat: 'media', title: '《女神异闻录 3》剧场版第一章上映', text: '四部曲开始，以剧场规格重述那一年的故事。', gameId: 'p3movie' },
    { date: '2014.06', year: 2014, cat: 'spinoff', title: '《女神异闻录 Q》发售', text: 'P3 与 P4 两代同堂的第一人称迷宫 RPG。', gameId: 'pq' },
    { date: '2015.06', year: 2015, cat: 'spinoff', title: '《女神异闻录 4 通宵热舞》发售', text: '系列首部音乐游戏。', gameId: 'p4d' },
    { date: '2016.09', year: 2016, cat: 'game', title: '《女神异闻录 5》发售', text: '心之怪盗团登场。红黑配色与酸性爵士，让系列真正走向全球。', gameId: 'p5' },
    { date: '2018.04', year: 2018, cat: 'media', title: '《女神异闻录 5》动画开播', text: '怪盗团的故事被搬上电视。', gameId: 'p5a' },
    { date: '2018.05', year: 2018, cat: 'spinoff', title: '《P3D》与《P5D》同日发售', text: '舞蹈系列扩成三部曲，两代角色在舞台上重逢。', gameId: 'p3d' },
    { date: '2018.11', year: 2018, cat: 'spinoff', title: '《女神异闻录 Q2》发售', text: 'P3、P4、P5 三代主人公首次同场。', gameId: 'pq2' },
    { date: '2019.10', year: 2019, cat: 'version', title: '《女神异闻录 5 皇家版》发售', text: '追加第三学期与丸喜拓人，提出"虚假幸福"的命题。', gameId: 'p5r' },
    { date: '2020.02', year: 2020, cat: 'spinoff', title: '《女神异闻录 5 乱战》发售', text: 'P5 的正统后日谈，怪盗团开着面包车环游日本。', gameId: 'p5s' },
    { date: '2021.09', year: 2021, cat: 'event', title: '系列 25 周年企划启动', text: '官方开启为期一年的周年企划，陆续公布移植、周边与联动。', gameId: null },
    { date: '2022.10', year: 2022, cat: 'version', title: '《女神异闻录 5 皇家版》登陆多平台', text: '首次登陆 Xbox、Switch 与 PC，系列受众进一步扩大。', gameId: 'p5r' },
    { date: '2023.01', year: 2023, cat: 'version', title: '《P3P》《P4G》移植现代平台', text: '两部旧作首次官方中文化，新玩家得以补完前史。', gameId: 'p3p' },
    { date: '2023.11', year: 2023, cat: 'spinoff', title: '《女神异闻录 5 战略版》发售', text: '系列首部战棋作品。', gameId: 'p5t' },
    { date: '2024.02', year: 2024, cat: 'version', title: '《女神异闻录 3 Reload》发售', text: '完全重制。深蓝与青色的 P3，第一次以当代规格归来。', gameId: 'p3r' },
    { date: '2024.04', year: 2024, cat: 'game', title: '《女神异闻录 5 幻影异闻录 X》中国上线', text: '系列首个免费游玩的正统新作，先行登陆中国。', gameId: 'p5x' },
    { date: '2025.06', year: 2025, cat: 'event', title: '《P4 Revival》公布 · P5X 全球上线', text: 'Xbox Games Showcase 上，P4 重制正式亮相；同月 P5X 登陆全球。', gameId: 'p4r' },
    { date: '2026.06', year: 2026, cat: 'event', title: '《女神异闻录 6》正式公布', text: 'Atlus 放出 P6 标志，绿色成为新作主色。发售日未定。', gameId: 'p6' },
    { date: '2027.02', year: 2027, cat: 'future', title: '《女神异闻录 4 Revival》预定发售', text: '稻羽市将在新引擎里再次起雾。Switch 2 版紧随其后。', gameId: 'p4r' }
  ];

  /* ------------------------------------------------------------ 世界观年表 */
  const worldTimeline = [
    {
      year: '1996', era: '御影町', title: '「Persona 游戏」事件',
      text: '圣艾尔米学园的学生在放学后举行召唤"另一个自己"的仪式，御影町被异界吞没。玩家第一次见到天鹅绒房间、伊戈尔，以及那只蓝色的蝴蝶。',
      arcana: '愚者', game: '女神异闻录 Persona'
    },
    {
      year: '1999', era: '珠閒瑠市', title: '谣言开始成真',
      text: '都市传说被"心之影"具现化：只要足够多人相信，谎言就会覆盖现实。Joker 与"父亲"的实验，把整座港町推向毁灭的边缘。',
      arcana: '月亮', game: '女神异闻录 2 罪'
    },
    {
      year: '2000', era: '平行世界', title: '另一种结局',
      text: '《罚》发生在《罪》的平行时间线。前作的选择留下无法抹去的伤痕，而这一次的主题是"如何背负罪、如何继续活下去"。',
      arcana: '太阳', game: '女神异闻录 2 罚'
    },
    {
      year: '2009', era: '辰巳ポートアイランド', title: '影时间',
      text: '每天午夜，世界会多出无人知晓的第 25 个小时。普通人化作棺材，阴影在街上游荡。SEES 在塔耳塔洛斯向上攀爬，最终在 1 月 31 日面对"倪克斯"——以及一个必须有人承担的结局。',
      arcana: '死神', game: '女神异闻录 3'
    },
    {
      year: '2011', era: '稻羽市', title: '雾与深夜电视',
      text: '雨夜零点，电视里会出现"另一个人"。连续失踪案背后，是小镇居民不愿承认的另一面。搜查队穿过电视，也在穿过自己的阴影。',
      arcana: '命运', game: '女神异闻录 4'
    },
    {
      year: '2012', era: '稻羽市 · 影时间', title: '两代人的午夜',
      text: '《P4U》系列把 P3 与 P4 的时间线缝在一起：影时间并未真正结束，而"另一个自己"也不会只出现一次。',
      arcana: '塔', game: '女神异闻录 4 终极深夜竞技场'
    },
    {
      year: '2016', era: '东京', title: '心之怪盗团',
      text: '扭曲的欲望会形成"殿堂"。怪盗团潜入其中，偷走"秘宝"，让大人们"改心"。但当"改心"变成"直接给你幸福"，问题就不再只是正义与邪恶。',
      arcana: '正义', game: '女神异闻录 5'
    },
    {
      year: '20XX', era: '近未来 · 东京', title: '新的怪盗',
      text: '《幻影异闻录 X》以新的主人公与新的怪盗团展开故事。系列的"都市"与"心之世界"依旧互相映射，只是这一次的舞台更大、更日常。',
      arcana: '愚者', game: '女神异闻录 5 幻影异闻录 X'
    },
    {
      year: '????', era: '未公开', title: '下一个舞台',
      text: '《女神异闻录 6》已经公布，绿色成为这一代的主色。新的城市、新的阿尔卡那、新的"另一个自己"——都还没有翻开。',
      arcana: '世界', game: '女神异闻录 6'
    }
  ];

  /* ---------------------------------------------------------------- 塔罗牌 */
  const arcana = [
    { id: 'fool', num: 0, roman: '0', cn: '愚者', en: 'THE FOOL', keyword: '无限 · 起点', members: ['结城理', '鸣上悠', '雨宫莲', '汐见琴音'],
      desc: '编号 0，既是开始也是结束。愚者不受既定路线束缚，拥有成为任何人的可能性。系列的三位主人公，都站在这一张牌上。',
      light: '自由、冒险、直觉式的行动', shadow: '鲁莽、逃避责任、拒绝长大' },
    { id: 'magician', num: 1, roman: 'I', cn: '魔术师', en: 'THE MAGICIAN', keyword: '意志 · 创造', members: ['伊织顺平', '花村阳介', '摩尔加纳'],
      desc: '把想法变成现实的牌。它代表行动力与技艺，也提醒人：工具本身没有善恶，使用它的人才有。',
      light: '行动力、创意、把不可能变成可能', shadow: '自我中心、半途而废、操纵' },
    { id: 'priestess', num: 2, roman: 'II', cn: '女教皇', en: 'THE HIGH PRIESTESS', keyword: '直觉 · 秘密', members: ['山岸风花', '天城雪子', '新岛真'],
      desc: '沉静地注视水面，等待答案自己浮现。女教皇不急于行动，她相信直觉与内在的知识。',
      light: '洞察、耐心、可信赖的判断', shadow: '冷淡、过度克制、把自己关起来' },
    { id: 'empress', num: 3, roman: 'III', cn: '女帝', en: 'THE EMPRESS', keyword: '丰饶 · 守护', members: ['桐条美鹤', '奥村春'],
      desc: '丰饶与照顾的牌。它既是母性，也是"把责任扛在自己肩上"的姿态——系列里许多强大的女性角色都站在这里。',
      light: '包容、养育、稳定的力量', shadow: '控制欲、过度牺牲、以爱为名的束缚' },
    { id: 'emperor', num: 4, roman: 'IV', cn: '皇帝', en: 'THE EMPEROR', keyword: '秩序 · 责任', members: ['巽完二', '喜多川祐介', '藤堂尚也'],
      desc: '建立规则、守住边界。皇帝是结构，是父亲，也是那个必须说"不行"的人。',
      light: '责任感、组织力、保护他人', shadow: '顽固、权威、用规则掩盖恐惧' },
    { id: 'hierophant', num: 5, roman: 'V', cn: '法王', en: 'THE HIEROPHANT', keyword: '传统 · 教导', members: ['荒垣真次郎', '堂岛辽太郎'],
      desc: '传递知识与传统的牌。它关于"该怎样活"的答案，也关于那些替我们挡在前面的大人。',
      light: '引导、传承、可靠的庇护', shadow: '教条、伪善、以"为你好"控制别人' },
    { id: 'lovers', num: 6, roman: 'VI', cn: '恋爱', en: 'THE LOVERS', keyword: '选择 · 共鸣', members: ['岳羽由加莉', '久慈川理世', '高卷杏'],
      desc: '不仅是爱，更是"选择与谁站在一起"。恋爱牌要求人诚实面对自己的心，并为选择负责。',
      light: '共感、亲密、做出真正的选择', shadow: '依赖、摇摆不定、害怕被看见' },
    { id: 'chariot', num: 7, roman: 'VII', cn: '战车', en: 'THE CHARIOT', keyword: '冲锋 · 胜利', members: ['里中千枝', '坂本龙司', '艾吉斯'],
      desc: '以意志驾驭方向相反的两匹马。战车是向前的力量，也是"停不下来"的危险。',
      light: '行动、勇气、突破困境', shadow: '冲动、逞强、把速度当成方向' },
    { id: 'justice', num: 8, roman: 'VIII', cn: '正义', en: 'JUSTICE', keyword: '判断 · 平衡', members: ['天田乾', '明智吾郎'],
      desc: '手持剑与天秤。正义追问的从来不是"谁对谁错"，而是"谁有资格裁决"。',
      light: '公正、清醒、承担后果', shadow: '自以为是的审判、复仇、非黑即白' },
    { id: 'hermit', num: 9, roman: 'IX', cn: '隐者', en: 'THE HERMIT', keyword: '内省 · 独处', members: ['佐仓双叶'],
      desc: '提着灯独自走夜路。隐者不是逃避世界，而是在黑暗里找那盏能照见自己的灯。',
      light: '自省、独立、深度的思考', shadow: '孤立、封闭、拒绝求助' },
    { id: 'fortune', num: 10, roman: 'X', cn: '命运', en: 'WHEEL OF FORTUNE', keyword: '流转 · 机遇', members: ['白钟直斗'],
      desc: '转动的轮盘。它提醒人：境遇会变，而你永远可以决定怎么回应。',
      light: '适应、抓住时机、接受变化', shadow: '宿命论、随波逐流、把责任推给运气' },
    { id: 'strength', num: 11, roman: 'XI', cn: '刚毅', en: 'STRENGTH', keyword: '勇气 · 克制', members: ['虎狼丸'],
      desc: '温柔地按住狮子的嘴。真正的强大不是压制，而是与自己的野性共处。',
      light: '内在的坚韧、耐心、温柔的勇气', shadow: '压抑、逞强、否认软弱' },
    { id: 'hanged', num: 12, roman: 'XII', cn: '刑死者', en: 'THE HANGED MAN', keyword: '牺牲 · 视角', members: ['堂岛菜菜子'],
      desc: '倒吊着的人并不痛苦，他自愿换一个角度看世界。牺牲在这里不是失去，而是转换。',
      light: '换个角度、放下、有意义的付出', shadow: '自我牺牲成瘾、停滞、被动等待' },
    { id: 'death', num: 13, roman: 'XIII', cn: '死神', en: 'DEATH', keyword: '终结 · 蜕变', members: ['望月绫时'],
      desc: '死神很少指字面意义的死亡，它更常指"一个阶段必须结束"。结束之后，才有新的形状。',
      light: '断舍离、转化、接受结束', shadow: '执着过去、恐惧改变、无法告别' },
    { id: 'temperance', num: 14, roman: 'XIV', cn: '节制', en: 'TEMPERANCE', keyword: '调和 · 节奏', members: [],
      desc: '在两个杯子之间倒水，不多不少。节制是节奏感，是知道什么时候该快、什么时候该停。',
      light: '平衡、耐心、把极端缝合起来', shadow: '消耗自己、过度妥协、失去温度' },
    { id: 'devil', num: 15, roman: 'XV', cn: '恶魔', en: 'THE DEVIL', keyword: '欲望 · 执念', members: [],
      desc: '锁链其实很松，只是人不想摘下。恶魔是欲望，也是自愿的沉溺。',
      light: '正视欲望、生命力、看穿诱惑', shadow: '成瘾、控制、把执念当成爱' },
    { id: 'tower', num: 16, roman: 'XVI', cn: '塔', en: 'THE TOWER', keyword: '崩塌 · 重构', members: [],
      desc: '建立在谎言上的塔必然倒下。它看起来是灾难，其实是把不真实的部分一次清空。',
      light: '打破虚假、重建、彻底的诚实', shadow: '毁灭欲、灾难化想象、拒绝修补' },
    { id: 'star', num: 17, roman: 'XVII', cn: '星', en: 'THE STAR', keyword: '希望 · 理想', members: ['真田明彦'],
      desc: '灾后夜空里的那颗星。它不承诺结果，只承诺"还看得见方向"。',
      light: '希望、疗愈、朝着理想走', shadow: '不切实际的期待、失望后的自我怀疑' },
    { id: 'moon', num: 18, roman: 'XVIII', cn: '月', en: 'THE MOON', keyword: '不安 · 想象', members: ['天野舞耶'],
      desc: '月光下一切都有重影。月是关于潜意识、幻觉与不确定的牌——也是系列最常回到的意象。',
      light: '想象力、直觉、与不安共处', shadow: '自欺、焦虑、分不清梦与现实' },
    { id: 'sun', num: 19, roman: 'XIX', cn: '太阳', en: 'THE SUN', keyword: '生命 · 直率', members: ['周防达哉'],
      desc: '没有阴影的正午。太阳是坦率、活力与"就这样活着"的许可。',
      light: '生命力、乐观、把事情说清楚', shadow: '天真、忽略他人的阴影、过度消耗' },
    { id: 'judgement', num: 20, roman: 'XX', cn: '审判', en: 'JUDGEMENT', keyword: '觉醒 · 复活', members: [],
      desc: '号角响起，沉睡者起身。审判是关于"重新选择"的牌：过去不能改，但现在可以。',
      light: '觉醒、原谅、重新开始', shadow: '自责、审判他人、困在"如果当初"' },
    { id: 'world', num: 21, roman: 'XXI', cn: '世界', en: 'THE WORLD', keyword: '完成 · 循环', members: [],
      desc: '旅程的最后一格，也是下一轮的起点。世界不是终点，而是"可以安心告别"的状态。',
      light: '完整、整合、把故事收好', shadow: '拒绝结束、停滞、害怕下一段开始' }
  ];

  /* ------------------------------------------------------------------ 角色 */
  const characters = [
    /* ------------------------------ P3 */
    { id: 'makoto', game: 'p3', name: '结城理', jp: '結城 理', en: 'Makoto Yuki', arcana: 'fool', persona: '奥尔菲斯', role: 'SEES 队长', color: '#5ce1ff',
      quote: '「不必勉强自己。想留下的人，自然会留下。」', bio: '转入月光馆学园的少年。沉默、疏离，却总在关键时刻站到最前面。他的 Persona 是奥尔菲斯，而身体里还住着别的东西。', tags: ['万能', '斩击', '领袖'], silhouette: 'short' },
    { id: 'kotone', game: 'p3', name: '汐见琴音', jp: '汐見 琴音', en: 'Kotone Shiomi', arcana: 'fool', persona: '奥尔菲斯', role: 'P3P 女性主人公', color: '#ff9ecf',
      quote: '「那一年，我也想把它好好过完。」', bio: '《携带版》可选的女主人公。开朗、爱照顾人，把伙伴们一个个拉进自己的日常里。同一个故事，因为她的存在而多了一种温度。', tags: ['万能', '社群', '开朗'], silhouette: 'long' },
    { id: 'yukari', game: 'p3', name: '岳羽由加莉', jp: '岳羽 ゆかり', en: 'Yukari Takeba', arcana: 'lovers', persona: '伊奥', role: 'SEES 成员', color: '#ff7ab8',
      quote: '「我不想再只是被保护的那一个。」', bio: '弓道部成员，看似普通的少女，却背负着与桐条家有关的过去。她的 Persona 是伊奥，擅长回复与风属性。', tags: ['弓', '回复', '风'], silhouette: 'long' },
    { id: 'junpei', game: 'p3', name: '伊织顺平', jp: '伊織 順平', en: 'Junpei Iori', arcana: 'magician', persona: '赫尔墨斯', role: 'SEES 成员', color: '#ffb84d',
      quote: '「主角当然是我啊——开玩笑的。」', bio: '同班的损友，嘴上没个正经，心里比谁都在意伙伴。大剑一挥就是全场最吵的那个人。', tags: ['大剑', '火', '气氛组'], silhouette: 'spiky' },
    { id: 'mitsuru', game: 'p3', name: '桐条美鹤', jp: '桐条 美鶴', en: 'Mitsuru Kirijo', arcana: 'empress', persona: '彭忒西勒亚', role: 'SEES 部长', color: '#ff5a7a',
      quote: '「这是我的责任。我从没打算把它交给别人。」', bio: '桐条集团大小姐，学生会长，也是 SEES 的创立者。为了终结影时间，她把自己活成了一把没有鞘的细剑。', tags: ['细剑', '冰', '统率'], silhouette: 'long' },
    { id: 'akihiko', game: 'p3', name: '真田明彦', jp: '真田 明彦', en: 'Akihiko Sanada', arcana: 'star', persona: '波吕丢刻斯', role: 'SEES 成员', color: '#9db4ff',
      quote: '「拳头能解决的事，就别拖到明天。」', bio: '拳击部的王牌，把训练当呼吸的人。看似热血，其实一直在为没能保护的人自责。', tags: ['拳', '雷', '前卫'], silhouette: 'short' },
    { id: 'fuuka', game: 'p3', name: '山岸风花', jp: '山岸 風花', en: 'Fuuka Yamagishi', arcana: 'priestess', persona: '露西亚', role: 'SEES 情报支援', color: '#7fffcf',
      quote: '「我……会一直在耳机里陪着你们。」', bio: '内向的转学生，被卷入事件后成为队伍的"眼睛"。她的 Persona 负责扫描与支援，是 SEES 最安静也最不可或缺的一环。', tags: ['扫描', '支援', '分析'], silhouette: 'long' },
    { id: 'aigis', game: 'p3', name: '艾吉斯', jp: 'アイギス', en: 'Aigis', arcana: 'chariot', persona: '帕拉迪昂', role: '对阴影兵器', color: '#67c8ff',
      quote: '「我想留下来。这是我自己的意志。」', bio: '桐条集团制造的对阴影兵器。她起初只会执行任务，后来学会了"想见某个人"这件事——那也是她第一次成为人。', tags: ['枪械', '物理', '机械'], silhouette: 'short' },
    { id: 'shinjiro', game: 'p3', name: '荒垣真次郎', jp: '荒垣 真次郎', en: 'Shinjiro Aragaki', arcana: 'hierophant', persona: '卡斯托尔', role: 'SEES 原成员', color: '#c0a8ff',
      quote: '「别把我算进去。我欠的东西，还没还完。」', bio: '离开队伍的前成员，靠做饭和沉默过日子。他背负着一次无法挽回的失误，也一直用自己的方式守着这群人。', tags: ['斧', '打击', '守护'], silhouette: 'spiky' },
    { id: 'ken', game: 'p3', name: '天田乾', jp: '天田 乾', en: 'Ken Amada', arcana: 'justice', persona: '涅墨西斯', role: 'SEES 成员', color: '#ffe066',
      quote: '「我已经决定了。所以，请不要阻止我。」', bio: '队伍里年纪最小的成员。礼貌、早熟，笑容背后藏着复仇的决心。他的 Persona 是涅墨西斯——报应女神。', tags: ['长枪', '光', '复仇'], silhouette: 'short' },
    { id: 'koromaru', game: 'p3', name: '虎狼丸', jp: 'コロマル', en: 'Koromaru', arcana: 'strength', persona: '刻耳柏洛斯', role: 'SEES 成员', color: '#ffd166',
      quote: '「汪。」', bio: '神社的看门犬，主人过世后独自守着鸟居。它能感知影时间，也能召唤 Persona，是 SEES 里最可靠的四条腿。', tags: ['牙', '暗', '吉祥物'], silhouette: 'dog' },
    { id: 'ryoji', game: 'p3', name: '望月绫时', jp: '望月 綾時', en: 'Ryoji Mochizuki', arcana: 'death', persona: '—', role: '转学生', color: '#8f9bff',
      quote: '「如果只有一个人记得，那也算存在过吧。」', bio: '开朗的转学生，与所有人都能迅速打成一片。他的存在与"倪克斯"、与那个必然到来的夜晚紧紧相连。', tags: ['剧情', '死神', '告别'], silhouette: 'short' },
    /* ------------------------------ P4 */
    { id: 'yu', game: 'p4', name: '鸣上悠', jp: '鳴上 悠', en: 'Yu Narukami', arcana: 'fool', persona: '伊邪那岐', role: '搜查队队长', color: '#ffd94a',
      quote: '「真相不会自己走过来。我们得走过去。」', bio: '从都市来到稻羽市的转学生，冷静、可靠，是所有人心里的"主心骨"。他的 Persona 伊邪那岐，是日本神话里的创始之神。', tags: ['万能', '剑', '领袖'], silhouette: 'short' },
    { id: 'yosuke', game: 'p4', name: '花村阳介', jp: '花村 陽介', en: 'Yosuke Hanamura', arcana: 'magician', persona: '吉备津彦', role: '搜查队成员', color: '#ffb84d',
      quote: '「搭档，这次换我打头阵。」', bio: '朱尼斯家的儿子，嘴上抱怨、行动却最积极。双刀在手，风属性开路，是鸣上悠最好的搭档。', tags: ['双刀', '风', '搭档'], silhouette: 'short' },
    { id: 'chie', game: 'p4', name: '里中千枝', jp: '里中 千枝', en: 'Chie Satonaka', arcana: 'chariot', persona: '托莫艾', role: '搜查队成员', color: '#7fffcf',
      quote: '「犹豫的时候，就先踢出去再说！」', bio: '空手道部的元气少女，武打片狂热者。踢击与冰属性是她的招牌，也是队伍里最先冲出去的那个人。', tags: ['踢击', '冰', '元气'], silhouette: 'short' },
    { id: 'yukiko', game: 'p4', name: '天城雪子', jp: '天城 雪子', en: 'Yukiko Amagi', arcana: 'priestess', persona: '木花咲耶', role: '搜查队成员', color: '#ff6b8a',
      quote: '「我想自己决定，要成为什么样的人。」', bio: '天城屋旅馆的继承人，安静、爱笑，却对"被安排好的人生"怀着巨大的不安。她的 Persona 擅长火属性与回复。', tags: ['扇', '火', '回复'], silhouette: 'long' },
    { id: 'kanji', game: 'p4', name: '巽完二', jp: '巽 完二', en: 'Kanji Tatsumi', arcana: 'emperor', persona: '建御雷', role: '搜查队成员', color: '#c0a8ff',
      quote: '「别用那种眼神看我。我很正常。」', bio: '看起来像不良少年，其实手很巧、心思很细。为了"该成为什么样的人"苦恼了很久，最后选择诚实。', tags: ['钝器', '电', '手作'], silhouette: 'spiky' },
    { id: 'rise', game: 'p4', name: '久慈川理世', jp: '久慈川 りせ', en: 'Rise Kujikawa', arcana: 'lovers', persona: '卑弥呼', role: '搜查队支援', color: '#ff9ecf',
      quote: '「不当偶像也没关系。我想做的，是帮上你们的忙。」', bio: '曾经的人气偶像，回到稻羽市休养。她的 Persona 负责扫描与支援，本人则是队伍里最会读空气的雷达。', tags: ['扫描', '支援', '偶像'], silhouette: 'twin' },
    { id: 'teddie', game: 'p4', name: '小熊', jp: 'クマ', en: 'Teddie', arcana: 'star', persona: '金时童子', role: '电视世界居民', color: '#8fd0ff',
      quote: '「小熊我啊，也想变成真正的人！」', bio: '住在电视世界里的神秘存在，一开始连自己是什么都不知道。后来在朱尼斯打工、学人类的事，也学会了喜欢一个人。', tags: ['爪', '冰', '吉祥物'], silhouette: 'short' },
    { id: 'naoto', game: 'p4', name: '白钟直斗', jp: '白鐘 直斗', en: 'Naoto Shirogane', arcana: 'fortune', persona: '少彦名', role: '侦探', color: '#9db4ff',
      quote: '「请把我当作一名侦探，而不是别的什么。」', bio: '被称为"侦探王子"的天才少年侦探。为了在男性主导的世界里被认真对待，一直隐藏真实的自己。', tags: ['枪', '光暗', '推理'], silhouette: 'short' },
    { id: 'dojima', game: 'p4', name: '堂岛辽太郎', jp: '堂島 遼太郎', en: 'Ryotaro Dojima', arcana: 'hierophant', persona: '—', role: '稻羽署刑警', color: '#a8b8d0',
      quote: '「早点回来。饭在桌上。」', bio: '鸣上悠的舅舅，工作拼命、家务无能，和女儿菜菜子两个人过日子。系列里最像"父亲"的一个角色。', tags: ['剧情', '家族', '刑警'], silhouette: 'short' },
    /* ------------------------------ P5 */
    { id: 'ren', game: 'p5', name: '雨宫莲', jp: '雨宮 蓮', en: 'Ren Amamiya', arcana: 'fool', persona: '亚森', role: '怪盗团团长', color: '#ff2e4d',
      quote: '「这个世界，还轮不到你们说了算。」', bio: '因为见义勇为而被诬陷、转学到东京的少年。白天是沉默的咖啡店住客，夜里是带领怪盗团"改心"的 Joker。', tags: ['万能', '小刀', '领袖'], silhouette: 'short' },
    { id: 'ryuji', game: 'p5', name: '坂本龙司', jp: '坂本 竜司', en: 'Ryuji Sakamoto', arcana: 'chariot', persona: '船长基德', role: '怪盗团成员', color: '#ffd166',
      quote: '「管他什么规矩，先冲了再说！」', bio: '原田径部成员，因为一次事故失去梦想。脾气火爆、嗓门最大，却比谁都重视伙伴。', tags: ['钝器', '电', '冲锋'], silhouette: 'spiky' },
    { id: 'ann', game: 'p5', name: '高卷杏', jp: '高巻 杏', en: 'Ann Takamaki', arcana: 'lovers', persona: '卡门', role: '怪盗团成员', color: '#ff6f9d',
      quote: '「我不想再假装没看见了。」', bio: '四分之一外国血统的模特儿，因为朋友的遭遇被卷进事件。看起来轻飘飘，其实比谁都固执地相信"人应该自由"。', tags: ['鞭', '火', '魅力'], silhouette: 'long' },
    { id: 'morgana', game: 'p5', name: '摩尔加纳', jp: 'モルガナ', en: 'Morgana', arcana: 'magician', persona: '佐罗', role: '怪盗团导航', color: '#7cc6ff',
      quote: '「本大爷可是怪盗团的军师啊！」', bio: '会说话的黑猫，自称是"人类"。教团长如何做怪盗，也一直在找自己真正的样子。', tags: ['剑', '风', '导航'], silhouette: 'cat' },
    { id: 'yusuke', game: 'p5', name: '喜多川祐介', jp: '喜多川 祐介', en: 'Yusuke Kitagawa', arcana: 'emperor', persona: '五右卫门', role: '怪盗团成员', color: '#8fd0ff',
      quote: '「美，是不需要理由的。」', bio: '美术生，师从日本画名家。穷得吃不起饭，却可以为了"美"把仅有的钱花光。', tags: ['刀', '冰', '艺术'], silhouette: 'short' },
    { id: 'makoto5', game: 'p5', name: '新岛真', jp: '新島 真', en: 'Makoto Niijima', arcana: 'priestess', persona: '琼安', role: '怪盗团参谋', color: '#9db4ff',
      quote: '「让我来。这一次，我要自己判断。」', bio: '秀尽学园的学生会长，优等生外壳下压着巨大的不安。加入怪盗团后，她第一次为自己做决定。', tags: ['拳', '核', '参谋'], silhouette: 'short' },
    { id: 'futaba', game: 'p5', name: '佐仓双叶', jp: '佐倉 双葉', en: 'Futaba Sakura', arcana: 'hermit', persona: '死灵之书', role: '怪盗团黑客', color: '#7fffcf',
      quote: '「外面的世界，好像也没那么可怕？」', bio: '天才黑客，长年把自己关在房间里。她的 Persona 负责扫描与支援，而她本人正在慢慢学会出门。', tags: ['扫描', '支援', '黑客'], silhouette: 'long' },
    { id: 'haru', game: 'p5', name: '奥村春', jp: '奥村 春', en: 'Haru Okumura', arcana: 'empress', persona: '米拉迪', role: '怪盗团成员', color: '#ff9ecf',
      quote: '「温柔并不等于软弱。」', bio: '大企业社长之女，被安排的人生里长出了一把斧头。她是最有教养的成员，也是砍得最狠的那个。', tags: ['斧', '念', '千金'], silhouette: 'long' },
    { id: 'akechi', game: 'p5', name: '明智吾郎', jp: '明智 吾郎', en: 'Goro Akechi', arcana: 'justice', persona: '罗宾汉', role: '侦探', color: '#ffe066',
      quote: '「正义这种东西，谁都可以自称。」', bio: '被称为"侦探王子"的高中生侦探，与怪盗团处于对立面。笑容完美，内里却藏着另一副面孔。', tags: ['光', '剑', '对立'], silhouette: 'short' },
    { id: 'kasumi', game: 'p5', name: '芳泽霞', jp: '芳澤 かすみ', en: 'Kasumi Yoshizawa', arcana: 'faith', persona: '辛德瑞拉', role: '怪盗团成员', color: '#ff7ab8',
      quote: '「我想成为配得上那个期待的人。」', bio: '《皇家版》新增角色，体操选手。仰慕着"某个人"而拼命努力，也在第三学期面对自己真正的名字。', tags: ['枪', '祝福', '体操'], silhouette: 'twin' },
    { id: 'maruki', game: 'p5', name: '丸喜拓人', jp: '丸喜 拓人', en: 'Takuto Maruki', arcana: 'consultant', persona: '阿撒托斯', role: '心理咨询师', color: '#c99bff',
      quote: '「如果痛苦可以被消除，为什么不可以？」', bio: '秀尽学园的心理咨询师，温和、耐心，真心想救人。第三学期里，他给出了一个没有痛苦的答案。', tags: ['剧情', '顾问', '第三学期'], silhouette: 'short' }
  ];

  /* ------------------------------------------------------------------ 面具 */
  /* 每个面具：name 名 / jp 日文 / arcana 阿尔卡那 id / lv 等级 / element 属性
     how 获取路径 / skills 技能（4 条） / note 备注
     game 归属：'p3' | 'p4' | 'p5'。
     获取路径按原作常见方式整理：初始面具、社群（羁绊）觉醒、合体、剧情、
     殿堂 / 电视世界 / 塔耳塔洛斯 遭遇、以及天鹅绒房间的合体配方提示。 */
  const personas = [
    /* ============================== P3 ============================== */
    { game: 'p3', name: '奥尔菲斯', jp: 'オルフェウス', arcana: 'fool', lv: 2, element: '光 / 万能',
      how: '主人公初始面具（P3P 女主为奥尔菲斯·改）', note: '初始',
      skills: ['アギ（火）', 'タルカジャ（攻↑）', 'バッシュ（打击）'] },
    { game: 'p3', name: '赫尔墨斯', jp: 'ヘルメス', arcana: 'magician', lv: 6, element: '火 / 风',
      how: '伊织顺平觉醒；可在天鹅绒房间合体', note: '社群',
      skills: ['アギ（火）', 'ガル（风）', 'スラッシュ（斩击）'] },
    { game: 'p3', name: '伊奥', jp: 'イオ', arcana: 'lovers', lv: 7, element: '风 / 回复',
      how: '岳羽由加莉觉醒', note: '社群',
      skills: ['ガル（风）', 'ディア（回复）', 'パトラ（解麻）'] },
    { game: 'p3', name: '彭忒西勒亚', jp: 'ペンテシレイア', arcana: 'empress', lv: 16, element: '冰 / 斩击',
      how: '桐条美鹤觉醒', note: '社群',
      skills: ['ブフ（冰）', 'マハブフ（冰全体）', 'ダインスレイフ（高额斩击）'] },
    { game: 'p3', name: '波吕丢刻斯', jp: 'ポリデウケス', arcana: 'star', lv: 17, element: '雷 / 打击',
      how: '真田明彦觉醒', note: '社群',
      skills: ['ジオ（雷）', 'ソニックパンチ（打击）', 'マハジオ（雷全体）'] },
    { game: 'p3', name: '露西亚', jp: 'ルキア', arcana: 'priestess', lv: 12, element: '辅助 / 扫描',
      how: '山岸风花觉醒', note: '支援',
      skills: ['フル·アナライズ（全解析）', 'テトラジャ（防坏状态）', 'メディア（小回复全体）'] },
    { game: 'p3', name: '帕拉迪昂', jp: 'パラディオン', arcana: 'chariot', lv: 19, element: '物理 / 枪',
      how: '艾吉斯觉醒', note: '剧情',
      skills: ['アサルトダイブ（突进）', 'ガトリングブロー（连射）', 'シールドオブジャスティス'] },
    { game: 'p3', name: '卡斯托尔', jp: 'カストール', arcana: 'hierophant', lv: 20, element: '打击 / 暗',
      how: '荒垣真次郎觉醒', note: '剧情',
      skills: ['エイガオン（暗）', 'グラインドブレイク（巨力打击）', 'ヘビーカウンター'] },
    { game: 'p3', name: '涅墨西斯', jp: 'ネメシス', arcana: 'justice', lv: 15, element: '光 / 枪',
      how: '天田乾觉醒', note: '社群',
      skills: ['ハマ（光即死）', 'クルセイド（突刺）', 'マハンマ（光全体）'] },
    { game: 'p3', name: '刻耳柏洛斯', jp: 'ケルベロス', arcana: 'strength', lv: 12, element: '火 / 暗',
      how: '虎狼丸觉醒', note: '剧情',
      skills: ['アギラオ（火）', 'ムド（暗即死）', 'マッドアサルト'] },
    { game: 'p3', name: '塔纳托斯', jp: 'タナトス', arcana: 'death', lv: 55, element: '暗 / 万能',
      how: '天鹅绒房间合体（死神之钥 / 剧情推进后开放）；亦为隐藏剧情核心', note: '合体',
      skills: ['ムドオン（暗即死·大）', 'マハムドオン（暗全体）', 'メギドラオン（万能·特大）'] },
    { game: 'p3', name: '撒旦', jp: 'サタン', arcana: 'judgement', lv: 64, element: '万能 / 冰',
      how: '天鹅绒房间合体（审判最高阶）', note: '合体',
      skills: ['マハブフダイン（冰全体·大）', 'メギド（万能·大）', 'アイスブレイク'] },
    { game: 'p3', name: '路西法', jp: 'ルシファー', arcana: 'judgement', lv: 79, element: '万能 / 光',
      how: '天鹅绒房间合体（需 撒旦 + 特定配方）', note: '合体',
      skills: ['モーニングスター（万能·特大）', 'マハンマオン（光全体）', 'デビルスマイル'] },
    { game: 'p3', name: '艾莉丝', jp: 'アリス', arcana: 'death', lv: 56, element: '暗',
      how: '天鹅绒房间合体（需 ネビロス 等）', note: '合体',
      skills: ['死んでくれる？（暗即死·全体）', 'マハムドオン', 'ムドオン'] },
    { game: 'p3', name: '梅塔特隆', jp: 'メタトロン', arcana: 'justice', lv: 65, element: '光 / 万能',
      how: '天鹅绒房间合体（正义最高阶）', note: '合体',
      skills: ['マハンマオン（光全体·大）', 'メギドラオン（万能·特大）', 'サマリカーム'] },
    { game: 'p3', name: '苏尔特尔', jp: 'スルト', arcana: 'judgement', lv: 65, element: '火 / 斩击',
      how: '天鹅绒房间合体', note: '合体',
      skills: ['マハラギダイン（火全体·大）', 'ブレイブザッパー（斩击）', 'アグネヤストラ'] },

    /* ============================== P4 ============================== */
    { game: 'p4', name: '伊邪那岐', jp: 'イザナギ', arcana: 'fool', lv: 1, element: '万能 / 电',
      how: '鸣上悠初始面具', note: '初始',
      skills: ['ジオ（电）', 'ザン（风）', 'タルカジャ（攻↑）'] },
    { game: 'p4', name: '吉备津彦', jp: 'キシニシキ', arcana: 'magician', lv: 5, element: '风 / 斩击',
      how: '花村阳介觉醒；可合体', note: '社群',
      skills: ['ガル（风）', 'スラッシュ（斩击）', 'タルンダ（防↓）'] },
    { game: 'p4', name: '托莫艾', jp: 'トモエ', arcana: 'chariot', lv: 6, element: '冰 / 踢击',
      how: '里中千枝觉醒', note: '社群',
      skills: ['ブフ（冰）', 'スカルクラッシュ（踢击）', 'ディア（回复）'] },
    { game: 'p4', name: '木花咲耶', jp: 'コノハナサクヤ', arcana: 'priestess', lv: 8, element: '火 / 回复',
      how: '天城雪子觉醒', note: '社群',
      skills: ['アギ（火）', 'メディア（小回复全体）', 'アギラオ（火·中）'] },
    { game: 'p4', name: '建御雷', jp: 'タケミカヅチ', arcana: 'emperor', lv: 9, element: '电 / 物理',
      how: '巽完二觉醒', note: '社群',
      skills: ['ジオンガ（电·中）', 'キルラッシュ（连击）', 'マハジオ（电全体）'] },
    { game: 'p4', name: '卑弥呼', jp: 'ヒミコ', arcana: 'lovers', lv: 10, element: '辅助 / 扫描',
      how: '久慈川理世觉醒', note: '支援',
      skills: ['フル·アナライズ（全解析）', 'マハラクカジャ（防↑全体）', 'ミドルディア（中回复）'] },
    { game: 'p4', name: '金时童子', jp: 'キントキドウジ', arcana: 'star', lv: 11, element: '冰 / 物理',
      how: '小熊觉醒', note: '剧情',
      skills: ['ブフーラ（冰·中）', 'エイジア', 'バッシュ（打击）'] },
    { game: 'p4', name: '少彦名', jp: 'スクナヒコナ', arcana: 'fortune', lv: 9, element: '光 / 暗',
      how: '白钟直斗觉醒', note: '社群',
      skills: ['ハマ（光即死）', 'ムド（暗即死）', 'メギド（万能·中）'] },
    { game: 'p4', name: '大国主', jp: 'オオクニヌシ', arcana: 'fool', lv: 55, element: '万能 / 电',
      how: '天鹅绒房间合体（愚者最高阶之一）', note: '合体',
      skills: ['ハイパー・ジオンガ', 'マハジオダイン（电全体·大）', 'メギドラ（万能·大）'] },
    { game: 'p4', name: '义经', jp: 'ヨシツネ', arcana: 'star', lv: 75, element: '物理 / 斩击',
      how: '天鹅绒房间合体（需 八艘跳 起手；物理特化）', note: '合体',
      skills: ['八艘跳び（八连斩）', 'ヒートライザ（全能力↑）', 'チャージ（物理蓄力）'] },
    { game: 'p4', name: '路西法', jp: 'ルシファー', arcana: 'judgement', lv: 78, element: '万能 / 光',
      how: '天鹅绒房间合体（审判最高阶）', note: '合体',
      skills: ['モーニングスター（万能·特大）', 'マハンマオン（光全体）', 'デビルスマイル'] },
    { game: 'p4', name: '阿修罗王', jp: 'アスラおう', arcana: 'sun', lv: 70, element: '物理 / 火',
      how: '天鹅绒房间合体（太阳最高阶）', note: '合体',
      skills: ['マハラギダイン（火全体·大）', 'アカシャアーツ', 'ラグナロク'] },
    { game: 'p4', name: '酒吞童子', jp: 'シュテンツウジ', arcana: 'chariot', lv: 60, element: '火 / 打击',
      how: '天鹅绒房间合体', note: '合体',
      skills: ['マハラギダイン', 'ブレイブザッパー', 'マハラクカオート'] },
    { game: 'p4', name: '须佐之男', jp: 'スサノオ', arcana: 'fool', lv: 66, element: '风 / 万能',
      how: '天鹅绒房间合体（愚者高阶）', note: '合体',
      skills: ['マハガルダイン（风全体·大）', 'メギドラオン（万能·特大）', 'アクセルショット'] },
    { game: 'p4', name: '别西卜', jp: 'ベルゼブブ', arcana: 'devil', lv: 68, element: '暗 / 万能',
      how: '天鹅绒房间合体（恶魔最高阶）', note: '合体',
      skills: ['マハムドオン（暗全体）', 'メギドラオン', 'ヴォルテージ'] },

    /* ============================== P5 ============================== */
    { game: 'p5', name: '亚森', jp: 'アルセーヌ', arcana: 'fool', lv: 1, element: '万能 / 枪',
      how: '雨宫莲初始面具', note: '初始',
      skills: ['エイハ（暗·小）', 'ダイン（万能）', 'スナップ（枪击）'] },
    { game: 'p5', name: '船长基德', jp: 'キャプテン・キッド', arcana: 'chariot', lv: 2, element: '电 / 物理',
      how: '坂本龙司觉醒', note: '剧情',
      skills: ['ジオン（电）', 'ダブルショット（物理·二连）', 'タルカジャ（攻↑）'] },
    { game: 'p5', name: '卡门', jp: 'カルメン', arcana: 'lovers', lv: 5, element: '火 / 鞭',
      how: '高卷杏觉醒', note: '剧情',
      skills: ['アギ（火）', 'セクシーダンス（魅惑）', 'マハラギ（火全体）'] },
    { game: 'p5', name: '佐罗', jp: 'ゾロ', arcana: 'magician', lv: 5, element: '风 / 斩击',
      how: '摩尔加纳觉醒', note: '剧情',
      skills: ['ガル（风）', 'スライス（斩击）', 'スタンガン'] },
    { game: 'p5', name: '五右卫门', jp: 'ゴエモン', arcana: 'emperor', lv: 7, element: '冰 / 枪',
      how: '喜多川祐介觉醒', note: '剧情',
      skills: ['ブフ（冰）', 'スナップ（枪击）', 'マハブフ（冰全体）'] },
    { game: 'p5', name: '琼安', jp: 'ヨハンナ', arcana: 'priestess', lv: 9, element: '核 / 物理',
      how: '新岛真觉醒', note: '剧情',
      skills: ['フレイ（核·小）', 'マハフレイ（核全体）', 'ブレイブザッパー'] },
    { game: 'p5', name: '死灵之书', jp: 'ネクロノミコン', arcana: 'hermit', lv: 9, element: '辅助 / 念',
      how: '佐仓双叶觉醒', note: '支援',
      skills: ['フル·アナライズ（全解析）', 'マハラクカジャ（防↑全体）', 'テトラジャ'] },
    { game: 'p5', name: '米拉迪', jp: 'ミラディ', arcana: 'empress', lv: 10, element: '念 / 斧',
      how: '奥村春觉醒', note: '剧情',
      skills: ['サイ（念·小）', 'アクセルショット（斧）', 'マハサイ（念全体）'] },
    { game: 'p5', name: '罗宾汉', jp: 'ロビン・フッド', arcana: 'justice', lv: 10, element: '光 / 枪',
      how: '明智吾郎觉醒', note: '剧情',
      skills: ['コウハ（光·小）', 'ワンショット（枪击·大）', 'マハン（光全体）'] },
    { game: 'p5', name: '辛德瑞拉', jp: 'シンデレラ', arcana: 'faith', lv: 14, element: '祝福 / 枪',
      how: '芳泽霞觉醒（皇家版）', note: '剧情',
      skills: ['コウハ（祝福）', '死神の矢（枪击·贯通）', 'マハコウハ（祝福全体）'] },
    { game: 'p5', name: '阿撒托斯', jp: 'アザトース', arcana: 'consultant', lv: 76, element: '万能 / 念',
      how: '丸喜拓人相关·剧情（第三学期）', note: '剧情',
      skills: ['サイコフォース（念·特大）', 'メギドラオン（万能·特大）', 'ミラクルポンチ'] },
    { game: 'p5', name: '毗湿奴', jp: 'ヴィシュヌ', arcana: 'fool', lv: 67, element: '万能 / 冰',
      how: '天鹅绒房间合体（愚者高阶）', note: '合体',
      skills: ['マハブフダイン（冰全体·大）', 'メギドラオン', 'アクセルショット'] },
    { game: 'p5', name: '撒旦', jp: 'サタン', arcana: 'judgement', lv: 84, element: '万能 / 冰',
      how: '天鹅绒房间合体（审判最高阶）', note: '合体',
      skills: ['アイスエイジ（冰·特大）', 'マハブフダイン', 'メギドラオン'] },
    { game: 'p5', name: '路西法', jp: 'ルシファー', arcana: 'star', lv: 89, element: '万能 / 光',
      how: '天鹅绒房间合体（星最高阶）', note: '合体',
      skills: ['モーニングスター（万能·特大）', '巨人の一手', 'マハンマオン'] },
    { game: 'p5', name: '义经', jp: 'ヨシツネ', arcana: 'tower', lv: 79, element: '物理 / 斩击',
      how: '天鹅绒房间合体（塔最高阶；物理特化）', note: '合体',
      skills: ['八艘跳び（八连斩）', 'ヒートライザ（全能力↑）', 'チャージ'] },
    { game: 'p5', name: '梅塔特隆', jp: 'メタトロン', arcana: 'justice', lv: 80, element: '光 / 万能',
      how: '天鹅绒房间合体（正义最高阶）', note: '合体',
      skills: ['マハンマオン', 'メギドラオン', 'サマリカーム'] },
    { game: 'p5', name: '别西卜', jp: 'ベルゼブブ', arcana: 'devil', lv: 86, element: '暗 / 万能',
      how: '天鹅绒房间合体（恶魔最高阶）', note: '合体',
      skills: ['マハムドオン', 'メギドラオン', 'デビルスマイル'] }
  ];

  /* ---------------------------------------------------------- 面具·合成路径 */
  /* 仅对需要合体 / 可用多路合体获得的面具给出参考配方（取材自公开图鉴，属常见路线，
     实际受等级、社群 MAX、特定 Persona 数量与版本差异影响）。
     结构：'game|name' -> { recipe: ['素材A', '素材B', ...], extra: '补充条件' } */
  const PERSONA_FUSION = {
    /* P3 */
    'p3|塔纳托斯': { recipe: ['死神属性中型面具', '恶魔属性中型面具'], extra: '死神社群推进 / 剧情解锁后可合体' },
    'p3|撒旦': { recipe: ['审判高阶素材（如 アバドン + バアル）'], extra: '审判社群 MAX' },
    'p3|路西法': { recipe: ['撒旦', '特定审判/星 素材'], extra: '需完成审判社群链' },
    'p3|艾莉丝': { recipe: ['ネビロス', '恶魔属性女性素材'], extra: '—' },
    'p3|梅塔特隆': { recipe: ['正义高阶素材（如 ドミニオン + パワー）'], extra: '正义社群相关' },
    'p3|苏尔特尔': { recipe: ['审判属性中型面具 ×2'], extra: '—' },
    /* P4 */
    'p4|大国主': { recipe: ['愚者中等面具', '愚者中等面具'], extra: '愚者社群等级提升后' },
    'p4|义经': { recipe: ['塔/星 高阶素材（如 クシナダヒメ 系）'], extra: '物理特化，建议继承 八艘跳び' },
    'p4|路西法': { recipe: ['审判最高阶素材'], extra: '审判社群 MAX' },
    'p4|阿修罗王': { recipe: ['太阳高阶素材（如 ホルス + バロン）'], extra: '太阳社群 MAX' },
    'p4|酒吞童子': { recipe: ['战车高阶素材'], extra: '—' },
    'p4|须佐之男': { recipe: ['愚者高阶素材'], extra: '愚者社群 MAX' },
    'p4|别西卜': { recipe: ['恶魔高阶素材（如 ベル・ゼブブ 系）'], extra: '恶魔社群 MAX' },
    /* P5 */
    'p5|毗湿奴': { recipe: ['愚者高阶素材', '愚者高阶素材'], extra: '愚者社群 MAX' },
    'p5|撒旦': { recipe: ['审判最高阶素材'], extra: '需 90 级以上面具' },
    'p5|路西法': { recipe: ['星最高阶素材（如 サタン + 特定星素材）'], extra: '星社群 MAX' },
    'p5|义经': { recipe: ['塔最高阶素材'], extra: '物理特化，建议继承 八艘跳び + チャージ' },
    'p5|梅塔特隆': { recipe: ['正义最高阶素材（如 ドミニオン + メルキセデク）'], extra: '正义社群 MAX' },
    'p5|别西卜': { recipe: ['恶魔最高阶素材'], extra: '恶魔社群 MAX' }
  };

  /* -------------------------------------------------------------- 性格测验 */
  const quiz = [
    {
      q: '放学后，你最想去哪里？',
      en: 'AFTER SCHOOL',
      options: [
        { t: '天台。一个人戴着耳机看云。', a: ['hermit', 'moon'] },
        { t: '学生会室。还有很多事没做完。', a: ['emperor', 'priestess'] },
        { t: '街上。想找点刺激的事。', a: ['chariot', 'devil'] },
        { t: '回教室。朋友还在等我。', a: ['lovers', 'sun'] }
      ]
    },
    {
      q: '如果零点真的多出一小时，你会——',
      en: 'DARK HOUR',
      options: [
        { t: '冲进去，先看看再说。', a: ['chariot', 'fool'] },
        { t: '先观察，找出规律。', a: ['hermit', 'priestess'] },
        { t: '确认身边的人是否安全。', a: ['empress', 'hierophant'] },
        { t: '留在原地，等它结束。', a: ['temperance', 'hanged'] }
      ]
    },
    {
      q: '队伍里，你更像哪一种人？',
      en: 'YOUR ROLE',
      options: [
        { t: '冲在最前面的那一个。', a: ['chariot', 'strength'] },
        { t: '在后方治疗与支援。', a: ['empress', 'priestess'] },
        { t: '负责分析情报与弱点。', a: ['hermit', 'fortune'] },
        { t: '决定方向、承担后果。', a: ['emperor', 'justice'] }
      ]
    },
    {
      q: '朋友向你倾诉秘密，你会——',
      en: 'LISTEN',
      options: [
        { t: '安静听完，不打断。', a: ['priestess', 'moon'] },
        { t: '开个玩笑，让他放松一点。', a: ['sun', 'magician'] },
        { t: '直接给出解决办法。', a: ['emperor', 'justice'] },
        { t: '陪他沉默，什么也不说。', a: ['hermit', 'death'] }
      ]
    },
    {
      q: '你更愿意相信——',
      en: 'BELIEF',
      options: [
        { t: '命运。有些事就是会重演。', a: ['fortune', 'moon'] },
        { t: '努力。牌不好就自己换。', a: ['chariot', 'magician'] },
        { t: '直觉。身体比脑子先知道答案。', a: ['priestess', 'star'] },
        { t: '证据。看得见的东西才作数。', a: ['justice', 'hermit'] }
      ]
    },
    {
      q: '如果只能"改心"一个人，你会选——',
      en: 'CHANGE OF HEART',
      options: [
        { t: '改变自己。', a: ['fool', 'death'] },
        { t: '改变身边那个正在伤害别人的人。', a: ['justice', 'chariot'] },
        { t: '改变这个让人不得不变成这样的世界。', a: ['tower', 'star'] },
        { t: '谁也不改。有些痛苦是有意义的。', a: ['hanged', 'temperance'] }
      ]
    },
    {
      q: '你的"影子"，最可能是哪一种？',
      en: 'YOUR SHADOW',
      options: [
        { t: '懒惰。什么都不想做。', a: ['hermit', 'moon'] },
        { t: '孤独。没有人真的需要我。', a: ['moon', 'hanged'] },
        { t: '愤怒。凭什么只有我在忍。', a: ['tower', 'devil'] },
        { t: '恐惧。总有一天一切都会消失。', a: ['death', 'star'] }
      ]
    }
  ];

  /* ------------------------------------------------------------ 音乐预设 */
  const tracks = [
    {
      id: 'darkhour', title: 'Dark Hour Drift', sub: '影时间 · 00:00',
      bpm: 128, key: 'A minor', mood: 'acid jazz / 不安的推进',
      color: '#35d6ff', program: 'darkhour',
      desc: '模仿"影时间"的紧张感：低音一直在走，和弦却不肯落地。'
    },
    {
      id: 'afterschool', title: 'After School Signal', sub: '放学后 · 天台',
      bpm: 116, key: 'C major', mood: 'city pop / 轻快',
      color: '#ffd94a', program: 'afterschool',
      desc: '放学后的天台、汽水、还没写完的作业。系列最日常的那一面。'
    },
    {
      id: 'velvet', title: 'Velvet Room Lullaby', sub: '天鹅绒房间 · 蓝色',
      bpm: 82, key: 'F major', mood: 'ambient / 摇篮曲',
      color: '#9db4ff', program: 'velvet',
      desc: '伊戈尔、长鼻子、蓝色的房间。慢下来的钟摆与一颗一颗的琴音。'
    },
    {
      id: 'lastshadow', title: 'Last Shadow', sub: '最终决战 · 塔顶',
      bpm: 168, key: 'D minor', mood: 'battle / 高速',
      color: '#ff2e4d', program: 'lastshadow',
      desc: '塔耳塔洛斯的最上层。所有乐器一起向前冲，不给自己留退路。'
    }
  ];

  /* ------------------------------------------------------- 官方图像资源 */
  // 角色立绘来自 P3R / P4R / P5R 官方站点；作品主视觉来自各作官网 og:image。
  // 版权归 ATLUS / SEGA 所有，仅用于课程作业展示，不作商业用途。
  // 未列出的角色会自动回退到原来的"首字 + 星图"程序化牌面。
  const CHAR_IMG = {
    // P3
    makoto:   'assets/char/makoto.webp',
    yukari:   'assets/char/yukari.webp',
    junpei:   'assets/char/junpei.webp',
    akihiko:  'assets/char/akihiko.webp',
    mitsuru:  'assets/char/mitsuru.webp',
    fuuka:    'assets/char/fuuka.webp',
    koromaru: 'assets/char/koromaru.webp',
    ken:      'assets/char/ken.webp',
    aigis:    'assets/char/aigis.webp',
    shinjiro: 'assets/char/shinjiro.webp',
    // P4
    yu:       'assets/char/yu.webp',
    yosuke:   'assets/char/yosuke.webp',
    chie:     'assets/char/chie.webp',
    yukiko:   'assets/char/yukiko.webp',
    naoto:    'assets/char/naoto.webp',
    rise:     'assets/char/rise.webp',
    kanji:    'assets/char/kanji.webp',
    teddie:   'assets/char/teddie.webp',
    dojima:   'assets/char/dojima.webp',
    // P5
    ren:      'assets/char/ren.webp',
    ryuji:    'assets/char/ryuji.webp',
    ann:      'assets/char/ann.webp',
    morgana:  'assets/char/morgana.webp',
    yusuke:   'assets/char/yusuke.webp',
    makoto5:  'assets/char/makoto5.webp',
    futaba:   'assets/char/futaba.webp',
    haru:     'assets/char/haru.webp',
    akechi:   'assets/char/akechi.webp',
    kasumi:   'assets/char/kasumi.webp'
  };

  const GAME_COVER = {
    p3:  'assets/covers/p3.webp',
    p3p: 'assets/covers/p3p.webp',
    p3r: 'assets/covers/p3r.webp',
    p4:  'assets/covers/p4.webp',
    p4g: 'assets/covers/p4g.webp',
    p4r: 'assets/covers/p4r.webp',
    p5:  'assets/covers/p5.webp',
    p5r: 'assets/covers/p5r.webp',
    p5s: 'assets/covers/p5s.webp',
    p5t: 'assets/covers/p5t.webp',
    p5x: 'assets/covers/p5x.webp',
    p5a: 'assets/covers/p5a.webp',
    p6:  'assets/covers/p6.webp',
    pq2: 'assets/covers/pq2.webp'
  };

  /* ================================================================ 新手引导 */
  /* 面向"没接触过 IP 的人"的推荐内容：它是什么 / 术语 / 各作适合谁 / 入坑路径 /
     口碑与避坑 / 顺序答疑。供 app.js 渲染首页引导区、作品页徽章条与名词词典。 */
  const GUIDE = {
    /* 一句话 + 三句话讲清楚"这是什么" */
    whatIs: {
      oneLiner: '《女神异闻录》(Persona) 是一款日式 RPG：白天过校园日常、经营人际关系，夜里闯入异世界迷宫战斗。',
      points: [
        { k: '日常 × 迷宫，两条线', v: '上课、打工、和伙伴约会交朋友（「社群」），会直接转化成战斗里的力量。' },
        { k: '「人格面具」就是你的力量', v: '每个人心里都有另一个自己，化为「Persona」出战，对应塔罗的 22 张阿尔卡那。' },
        { k: '每作独立、从哪玩都行', v: 'P3 / P4 / P5 没有必须的先后顺序，选一部喜欢的一路玩下去即可。' }
      ],
      notFor: '它更适合「愿意看剧情、喜欢和角色建立关系」的人。如果你只想纯操作打怪、完全不想读对话和过日常，它可能不太合你胃口。'
    },

    /* 名词小词典：术语 -> 解释（全站首次出现时也会用悬浮注） */
    glossary: {
      'Persona': '人格面具，人心里"另一个自己"的化身，也是战斗单位；对应塔罗牌。',
      '阿尔卡那': '塔罗牌的 22 张大牌（愚者、魔术师…世界），每张代表一种人格与关系。',
      '影时间': 'P3 的设定：每天午夜多出的"第 25 小时"，日常褪色、阴影现身。',
      '塔耳塔洛斯': 'P3 中月光馆学园午夜变成的巨型迷宫，一层层向上攀爬。',
      '社群': 'P3/P5 的"羁绊"系统：和特定人物相处提升关系，换取战斗与人格面具能力。',
      'Commu': '社群（Community）的另一叫法，P3 起成为系列核心系统。',
      '深夜电视': 'P4 的设定：雨夜零点电视里会映出下一个失踪者的身影。',
      '殿堂': 'P5 的设定：扭曲欲望形成的"心之世界"迷宫，潜入其中即可"改心"。',
      '改心': 'P5 的核心玩法：偷走目标扭曲欲望的核心，让他悔改。',
      '印象空间': 'P5 中普通人欲望汇聚成的地铁迷宫，是支线与练级的主场。',
      '天鹅绒房间': '连接现实与心灵的蓝色房间，可把"人格面具"合体强化。',
      '合体': '在「天鹅绒房间」把两张人格面具合成新面具，继承技能与属性。'
    },

    /* 各作"新手视角"决策信息 */
    works: {
      p3: {
        short: 'P3',
        title: '女神异闻录 3 Reload',
        suitableFor: '喜欢沉重氛围、青春与"生死"母题，愿意静下心读故事的人',
        difficulty: 2, hours: '约 70–80 小时', score: 5, tone: '深夜蓝 · 忧郁',
        tagline: '三部里氛围最重、最"文艺"的一部。',
        review: '被很多老玩家视作系列剧情的巅峰：用整整一年，陪你面对"人终将死去"这件事。',
        avoid: '偏压抑、节奏较慢，想找轻松爽快感的可以放到后面再玩。',
        compare: '如果你喜欢《十三机兵防卫圈》《EVA》那种沉郁的青春与命题，会很有共鸣。',
        keywords: ['都市', '忧郁', '生死', '诗意'],
        buy: { platform: 'PC / PS5 / PS4 / Xbox / Switch 2', version: '买《P3 Reload》。这是 2024 年的完全重制，画面与系统最新；不要买 2009 年的《P3 携带版》(P3P)——那是掌机旧版。' }
      },
      p4: {
        short: 'P4',
        title: '女神异闻录 4 黄金版',
        suitableFor: '喜欢推理悬疑、小镇日常与"治愈感"的人',
        difficulty: 2, hours: '约 70–80 小时', score: 5, tone: '明黄 · 温暖',
        tagline: '青春悬疑 + 治愈小镇，三部里最"温暖"的一部。',
        review: '连续失踪案的推理节奏抓人，伙伴群像与乡间夏天让人想一直待下去。',
        avoid: '迷宫与战斗比 P5 朴素一些；追求最新画面的话可先玩 P5R。',
        compare: '如果你喜欢《弹丸论破》的日常 + 推理，或《凉宫》式的小镇群像，这部会很对味。',
        keywords: ['推理', '乡间', '青春', '治愈'],
        buy: { platform: 'PC / PS / Switch / Xbox', version: '买《P4 黄金版》(Golden)。它包含原版全部内容与追加剧情，是当前唯一在售的完整版本。' }
      },
      p5: {
        short: 'P5',
        title: '女神异闻录 5 皇家版',
        suitableFor: '第一次接触、想要最现代最好上手、画面演出最炸的人（首选入坑）',
        difficulty: 1, hours: '约 90–110 小时', score: 5, tone: '猩红 · 张扬',
        tagline: '三部里最时髦、最"好看好吃"的一部，公认的新手首选。',
        review: '红黑配色、酸性爵士与漫画分镜级演出，让系列第一次真正火遍全球。',
        avoid: '流程最长（含大量日常），想快点通关的人可能觉得略长。',
        compare: '如果你喜欢《异度神剑》《女神异闻录》系列里最"潮"的都市反叛气质，闭眼选它。',
        keywords: ['都市', '反叛', '怪盗', '超时髦'],
        buy: { platform: 'PC / PS5 / PS4 / Switch / Xbox', version: '买《P5 皇家版》(Royal)。别买无印原版（P5）——皇家版内容更完整，是 PC/主机上的标准选择。' }
      }
    },

    /* 入坑路径：给不同偏好的新手一个明确推荐 */
    paths: [
      { to: 'p5', tag: '第一次玩 · 首选', title: '想直接玩最好上手的', desc: '画面、演出、音乐最现代，系统最友好——大多数人从《P5 皇家版》入坑绝不会亏。', pick: 'P5 皇家版' },
      { to: 'p4', tag: '喜欢推理与日常', title: '想要治愈的小镇夏天', desc: '连续失踪案的悬疑 + 慢节奏乡间日常，《黄金版》是很多人心里"最舍不得结束"的一部。', pick: 'P4 黄金版' },
      { to: 'p3', tag: '想要深度剧情', title: '偏爱沉重与哲思', desc: '用一年时间讲述"如何面对死亡"，三部里氛围最重、剧情评价最高的一部。', pick: 'P3 Reload' },
      { to: 'archive', tag: '想先了解一下', title: '还不确定要不要入坑', desc: '先去「作品」库看看整个系列有多大，或做个小测验测测你的阿尔卡那。', pick: '逛逛作品库' }
    ],

    /* 口碑 / 社会证明 */
    social: [
      { k: '全球销量', v: '系列累计突破 2700 万份' },
      { k: '媒体口碑', v: 'P5 皇家版长期被誉为"最好的 JRPG 之一"' },
      { k: '获奖', v: 'P5 曾获 TGA 最佳角色扮演游戏等多项大奖' }
    ],

    /* 避坑提醒 */
    avoid: [
      { k: 'P1 / P2 别从这入坑', v: '是上世纪的旧作，玩法与画面差异极大，建议玩过现代作后有兴趣再回看。' },
      { k: 'P5 选「皇家版」', v: '别买无印（原版）——皇家版内容更多、更完整，是 PC/主机上的标准选择。' },
      { k: '它不是纯动作游戏', v: '是回合制战斗 + 大量剧情日常，介意"读剧情"的人要有心理准备。' },
      { k: '不需要按 3→4→5 顺序', v: '各作故事独立，仅少数彩蛋互有关联，随心选即可。' }
    ],

    /* 常见问题 */
    faq: [
      { q: '要按 P3 → P4 → P5 的顺序玩吗？', a: '不需要。每一作都是独立故事，角色与舞台不同。选一部你感兴趣的直接开玩即可，玩完再补其它。' },
      { q: '没玩过前作会影响体验吗？', a: '不会。顶多错过一些老玩家才懂的小彩蛋，不影响主线与情感体验。' },
      { q: '大概要花多少时间？', a: '主线单作约 70–110 小时（含日常与支线）。想快速体验可以先玩 P5R 的开头或试玩版。' },
      { q: '它和《真·女神转生》什么关系？', a: '《女神异闻录》是《真·女神转生》的衍生系列，但风格更偏青春、日常与人心，独立成篇。' }
    ]
  };

  /* ============================================================ 入坑分流测验 */
  /* 4 道题，每个选项给 p3/p4/p5 加分；得分最高者即推荐入坑作。 */
  const STARTER_QUIZ = [
    {
      q: '你更想要多长的旅程？',
      en: 'LENGTH',
      options: [
        { t: '越长越好，我想沉浸很久。', a: { p5: 2, p4: 1 } },
        { t: '一段紧凑、温暖的夏天就够了。', a: { p4: 2 } },
        { t: '想要短一点、节奏更沉的故事。', a: { p3: 1 } }
      ]
    },
    {
      q: '你更喜欢哪种气质？',
      en: 'TONE',
      options: [
        { t: '时髦、张扬、反叛。', a: { p5: 2 } },
        { t: '治愈、日常、靠近生活。', a: { p4: 2 } },
        { t: '忧郁、安静、带点哲思。', a: { p3: 2 } }
      ]
    },
    {
      q: '悬疑推理这件事，你——',
      en: 'MYSTERY',
      options: [
        { t: '超爱，越烧脑越好。', a: { p4: 2 } },
        { t: '有一点紧张感更带劲。', a: { p5: 1, p3: 1 } },
        { t: '无所谓，我更看重情绪与人。', a: { p3: 2 } }
      ]
    },
    {
      q: '对「画面最好看、最容易上手」，你在意吗？',
      en: 'ACCESS',
      options: [
        { t: '很在意，第一次玩想从最现代的入手。', a: { p5: 2 } },
        { t: '还行，能接受朴素一点。', a: { p4: 1 } },
        { t: '不在意，故事好就行。', a: { p3: 1 } }
      ]
    }
  ];

  const STARTER_RESULT = {
    p3: { work: 'p3', title: '从《P3 Reload》开始', why: '你偏爱忧郁、有哲思的故事，也愿意静下心陪角色走完一年。「如何面对死亡」这个母题，会在 P3 里给你最深的回味。', tag: '沉重剧情 · 氛围最强' },
    p4: { work: 'p4', title: '从《P4 黄金版》开始', why: '你喜欢治愈的小镇日常与推理悬疑的节奏。稻羽市的那个夏天，会让你舍不得结束。', tag: '青春悬疑 · 最温暖' },
    p5: { work: 'p5', title: '从《P5 皇家版》开始', why: '你想要最时髦、最容易上手的体验——这也是大多数人入坑的首选。红黑美术与炸裂演出，会让你一见倾心。', tag: '入门首选 · 最现代' }
  };

  return {
    CATS, ERAS, games, timeline, worldTimeline, arcana, characters, personas, PERSONA_FUSION, quiz, tracks,
    CHAR_IMG, GAME_COVER, GUIDE, STARTER_QUIZ, STARTER_RESULT,
    stats: { works: games.length, arcana: arcana.length, characters: characters.length, personas: personas.length, years: '1996 — 2027', sales: '2700 万+' },
    quizResults: ['fool', 'magician', 'priestess', 'empress', 'emperor', 'hierophant', 'lovers', 'chariot', 'justice', 'hermit', 'fortune', 'strength', 'hanged', 'death', 'temperance', 'devil', 'tower', 'star', 'moon', 'sun', 'judgement', 'world']
  };
})();
