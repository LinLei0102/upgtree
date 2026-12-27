/* i18n/nodes/18.js —— 上游 2026-12-27（圣诞版）新增节点
 * 涵盖：CM15–25 / CMN05 / +BU13 / 圣诞三路线 BS01–05、BG01–05、BCS01–05、BCG01–05、BCT01–05
 * 以及上游改名：CG16 happinesss、CGL14 tiny happinesss.、BWB04 描述改为 foggy
 * 术语：toys → 玩具、coal → 煤炭、presents → 礼物、presnots → 赃礼、
 *       piness → 松悦、Christmas → 圣诞
 */
window.__I18N_DICTS__ = window.__I18N_DICTS__ || {};
window.__I18N_DICTS__['zh-CN'] = Object.assign(window.__I18N_DICTS__['zh-CN'] || {}, {
    /* ---- 洋红 / 法力 CM15–25 + CMN05 ---- */
    "more mana": "更多法力",
    "x1.25 mana/lvl. x1.25 on first level additionally": "每级法力 x1.25。首次升级额外 x1.25",
    "why these skills so expensive": "这些技能咋这么贵",
    "/1.25 skill 4s cost.": "技能 4 的成本 /1.25。",
    "too timewally!": "太时间墙了！",
    "reduce CMN05's cooldown time": "缩短 CMN05 的冷却时间",
    "too expensive!": "太贵了！",
    "reduce CMN05's cost": "降低 CMN05 的成本",
    "get more mana!": "搞点更多法力！",
    "get more mana. note that this costs mana.": "获得更多法力。注意这会消耗法力。",
    "be calm.": "冷静点。",
    "CMN03 decay 10x slower.": "CMN03 的衰减慢 10 倍。",
    "[a lotta exponents].": "［好多指数］。",
    "apply CM18 again (per level).": "每级再次应用 CM18 的效果。",
    "really?": "真的？",
    "de-exponentciate CM17's cost.": "给 CM17 的成本去指数化。",
    "thats very fast": "这也太快了",
    "/100 CMN05s cooldown.": "CMN05 冷却 /100。",
    "scalings": "缩放",
    "reduce CMN05s cost scaling.": "降低 CMN05 的成本增长系数。",
    "almost there.": "就快到了。",
    "finish this last coloured section. unlock more grey upgrades. [wip]": "完成这最后一个彩色区块。解锁更多灰色升级。［开发中］",
    "mana skill V": "法力技能 V",
    "boost megenta permanently. does not increase cost of other skills.": "永久增幅洋红。不会提高其他技能的成本。",

    /* ---- 上游改名（多打了一个 s） ---- */
    "happinesss": "快乐",
    "tiny happinesss.": "小小的快乐。",
    "Only levelled during Thunderstorm (max level 10). Boost foggy weather gain by x1.6 per level during mist": "仅在雷暴期间可升级（上限 10）。薄雾期间每级雾天收益 x1.6",

    /* ---- 底板 XIII ---- */
    "Plate XIII": "底板 XIII",
    "Unlock all three christmas baseplates. Merry Cristmas!": "解锁全部三块圣诞底板。圣诞快乐！",

    /* ---- 圣诞：礼物线（BS01–05） ---- */
    "Toy factory": "玩具工厂",
    "Start making toys. Locks the coal path.": "开始制造玩具。锁定煤炭路线。",
    "Dispersed industry I": "分散产业 I",
    "+7.5% toys and 1 max level to each previous upgrade": "玩具 +7.5%，且此前每个升级的等级上限 +1",
    "Dispersed industry II": "分散产业 II",
    "+15% toys and 1 max level to each previous upgrade": "玩具 +15%，且此前每个升级的等级上限 +1",
    "Dispersed industry III": "分散产业 III",
    "+22.5% toys and 1 max level to each previous upgrade": "玩具 +22.5%，且此前每个升级的等级上限 +1",
    "Present packaging": "礼物包装",
    "Package your toys into presents": "把玩具包装成礼物",

    /* ---- 圣诞：煤炭线（BG01–05） ---- */
    "Coal factory": "煤炭工厂",
    "Start making coal. Locks the toys path": "开始制造煤炭。锁定玩具路线",
    "Concentrated industry I": "集约产业 I",
    "x1.07 coal and +1 max factory level but -1 max level to other industry upgrades": "煤炭 x1.07，工厂等级上限 +1，但其他产业升级的等级上限 -1",
    "Concentrated industry II": "集约产业 II",
    "x1.3 coal and +1 max factory level but -1 max level to other industry upgrades": "煤炭 x1.3，工厂等级上限 +1，但其他产业升级的等级上限 -1",
    "Concentrated industry III": "集约产业 III",
    "x1.5 coal and +1 max factory level but -1 max level to other industry upgrades": "煤炭 x1.5，工厂等级上限 +1，但其他产业升级的等级上限 -1",
    "Present heist": "礼物大劫案",
    "Use coal to fuel the present stealing machine": "用煤炭驱动偷礼物机器",

    /* ---- 圣诞：礼物增益（BCS01–05） ---- */
    "Toy boost": "玩具增幅",
    "x1.25 toys/lvl.": "每级玩具 x1.25。",
    "Tree planting": "植树",
    "Start producing piness. Only works with BCG02. x1.2 per level": "开始产出松悦。仅在拥有 BCG02 时生效。每级 x1.2",
    "Factory expansion": "工厂扩建",
    "+1 dispersed/concentrated industry max levels": "分散/集约产业的等级上限 +1",
    "Toy stacking": "玩具堆叠",
    "toys boost toys": "玩具增幅玩具",
    "Present boost": "礼物增幅",
    "x1.25 presents": "礼物 x1.25",

    /* ---- 圣诞：煤炭增益（BCG01–05） ---- */
    "Coal boost": "煤炭增幅",
    "x1.25 coal/lvl.": "每级煤炭 x1.25。",
    "Tree chopping": "砍树",
    "Start producing piness. Only works with BCS02. x1.2 per level": "开始产出松悦。仅在拥有 BCS02 时生效。每级 x1.2",
    "Factory compression": "工厂压缩",
    "+1% dispersed/concentrated industry currency boost": "分散/集约产业的货币增幅 +1%",
    "Coal stacking": "煤炭堆叠",
    "x1.25 coal boosts coal": "煤炭 x1.25，增幅煤炭",
    "Theft boost": "偷窃增幅",
    "x1.25 presnots": "赃礼 x1.25",

    /* ---- 圣诞：两条线交汇（BCT01–05） ---- */
    "Double boost": "双重增幅",
    "x1.25 toys and coal": "玩具和煤炭 x1.25",
    "Double double boost": "双重双重增幅",
    "x1.25x1.25 toys and coal": "玩具和煤炭 x1.25x1.25",
    "Quadruple boost boost": "四重增幅增幅",
    "x1.25 toys, coal, presents and presnots": "玩具、煤炭、礼物和赃礼 x1.25",
    "Merry christmas": "圣诞快乐",
    "Decorate your pines to enjoy christmas": "装饰你的松树，享受圣诞",
    "Double christmas": "双重圣诞",
    "Double everything in this plate, including the amount of paths you can take": "此底板内的一切翻倍，包括可选路线的数量",

    /* ---- 新增货币名 / 装饰 / 固定摘要 ---- */
    "Toys": "玩具",
    "Coal": "煤炭",
    "Presents": "礼物",
    "presnots": "赃礼",
    "piness": "松悦",
    "Christmas": "圣诞",
    "Christmas baseplate": "圣诞底板",
    "decay 10x slower.": "衰减慢 10 倍。",
    "good job!": "干得好！",
});
