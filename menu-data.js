const MENU_DATA = [
  {
    category: "漢堡類",
    description: "漢堡可選原味或加蛋 (+5元)",
    items: [
      { id: "burger_1", name: "豬肉漢堡", price: 30, hasEggOption: true },
      { id: "burger_2", name: "火腿漢堡", price: 30, hasEggOption: true },
      { id: "burger_3", name: "培根漢堡", price: 30, hasEggOption: true },
      { id: "burger_4", name: "香雞漢堡", price: 35, hasEggOption: true },
      { id: "burger_5", name: "鮪魚漢堡", price: 40, hasEggOption: true },
      { id: "burger_6", name: "燻雞漢堡", price: 40, hasEggOption: true },
      { id: "burger_7", name: "豬柳漢堡", price: 40, hasEggOption: true },
      { id: "burger_8", name: "蔬菜漢堡", price: 40, hasEggOption: true },
      { id: "burger_9", name: "牛肉漢堡", price: 45, hasEggOption: true },
      { id: "burger_10", name: "里肌漢堡", price: 45, hasEggOption: true },
      { id: "burger_11", name: "鱈魚漢堡", price: 45, hasEggOption: true },
      { id: "burger_12", name: "總匯漢堡", price: 45, hasEggOption: true },
      { id: "burger_13", name: "德式香腸漢堡", price: 45, hasEggOption: true },
      { id: "burger_14", name: "花枝漢堡", price: 45, hasEggOption: true },
      { id: "burger_15", name: "龍鳳漢堡", price: 45, hasEggOption: true },
      { id: "burger_16", name: "原味卡拉漢堡", price: 50, hasEggOption: true },
      { id: "burger_17", name: "辣味卡拉漢堡", price: 50, hasEggOption: true }
    ]
  },
  {
    category: "蛋餅類",
    description: "現煎熱騰騰蛋餅",
    items: [
      { id: "eggroll_1", name: "原味蛋餅", price: 20 },
      { id: "eggroll_2", name: "起士蛋餅", price: 30 },
      { id: "eggroll_3", name: "豬肉蛋餅", price: 30 },
      { id: "eggroll_4", name: "火腿蛋餅", price: 30 },
      { id: "eggroll_5", name: "鮪魚蛋餅", price: 30 },
      { id: "eggroll_6", name: "熱狗蛋餅", price: 30 },
      { id: "eggroll_7", name: "玉米蛋餅", price: 30 },
      { id: "eggroll_8", name: "肉鬆蛋餅", price: 30 },
      { id: "eggroll_9", name: "培根蛋餅", price: 30 },
      { id: "eggroll_10", name: "香雞蛋餅", price: 35 },
      { id: "eggroll_11", name: "薯餅蛋餅", price: 35 },
      { id: "eggroll_12", name: "蔬菜蛋餅", price: 35 },
      { id: "eggroll_13", name: "地瓜蛋餅", price: 35 },
      { id: "eggroll_14", name: "燻雞蛋餅", price: 40 },
      { id: "eggroll_15", name: "豬柳蛋餅", price: 40 },
      { id: "eggroll_16", name: "里肌蛋餅", price: 40 },
      { id: "eggroll_17", name: "牛肉蛋餅", price: 40 },
      { id: "eggroll_18", name: "原味卡拉蛋餅", price: 50 },
      { id: "eggroll_19", name: "辣味卡拉蛋餅", price: 50 }
    ]
  },
  {
    category: "可頌類",
    description: "酥皮可頌可選原味或加蛋 (+5元)",
    items: [
      { id: "croissant_1", name: "起士可頌", price: 30, hasEggOption: true },
      { id: "croissant_2", name: "豬肉可頌", price: 40, hasEggOption: true },
      { id: "croissant_3", name: "火腿可頌", price: 40, hasEggOption: true },
      { id: "croissant_4", name: "培根可頌", price: 40, hasEggOption: true },
      { id: "croissant_5", name: "蔬菜可頌", price: 40, hasEggOption: true },
      { id: "croissant_6", name: "鮪魚可頌", price: 45, hasEggOption: true },
      { id: "croissant_7", name: "香雞可頌", price: 45, hasEggOption: true },
      { id: "croissant_8", name: "燻雞可頌", price: 45, hasEggOption: true },
      { id: "croissant_9", name: "豬柳可頌", price: 45, hasEggOption: true },
      { id: "croissant_10", name: "里肌可頌", price: 45, hasEggOption: true },
      { id: "croissant_11", name: "牛肉可頌", price: 50, hasEggOption: true },
      { id: "croissant_12", name: "原味卡拉可頌", price: 55, hasEggOption: true },
      { id: "croissant_13", name: "辣味卡拉可頌", price: 55, hasEggOption: true }
    ]
  },
  {
    category: "法式吐司",
    description: "香濃法式蛋液煎吐司",
    items: [
      { id: "french_1", name: "果醬法式吐司", price: 30 },
      { id: "french_2", name: "煉乳法式吐司", price: 30 },
      { id: "french_3", name: "肉鬆法式吐司", price: 35 },
      { id: "french_4", name: "火腿法式吐司", price: 40 }
    ]
  },
  {
    category: "厚片焗烤",
    description: "厚片吐司披薩焗烤",
    items: [
      { id: "gratin_1", name: "玉米焗烤厚片", price: 35 },
      { id: "gratin_2", name: "培根焗烤厚片", price: 45 },
      { id: "gratin_3", name: "鮪魚焗烤厚片", price: 45 },
      { id: "gratin_4", name: "燻雞焗烤厚片", price: 45 }
    ]
  },
  {
    category: "鬆餅類",
    description: "現烤格子鬆餅",
    items: [
      { id: "waffle_1", name: "巧克力鬆餅", price: 35 },
      { id: "waffle_2", name: "蜂蜜鬆餅", price: 35 },
      { id: "waffle_3", name: "煉乳鬆餅", price: 35 },
      { id: "waffle_4", name: "鮪魚鬆餅", price: 40 }
    ]
  },
  {
    category: "乳酪餅",
    description: "香酥乳酪餅皮",
    items: [
      { id: "cheesebread_1", name: "果醬乳酪餅", price: 30 },
      { id: "cheesebread_2", name: "起士蛋乳酪餅", price: 45 },
      { id: "cheesebread_3", name: "肉鬆蛋乳酪餅", price: 45 },
      { id: "cheesebread_4", name: "火腿蛋乳酪餅", price: 45 },
      { id: "cheesebread_5", name: "鮪魚蛋乳酪餅", price: 45 },
      { id: "cheesebread_6", name: "培根蛋乳酪餅", price: 50 },
      { id: "cheesebread_7", name: "里肌蛋乳酪餅", price: 55 }
    ]
  },
  {
    category: "乳酪堡",
    description: "起司風味堡類",
    items: [
      { id: "cheeseburger_1", name: "德式香腸乳酪堡", price: 65 },
      { id: "cheeseburger_2", name: "香煎豬柳乳酪堡", price: 65 },
      { id: "cheeseburger_3", name: "煙燻雞肉乳酪堡", price: 65 }
    ]
  },
  {
    category: "現烤吐司",
    description: "烤吐司/厚片，及各式烤三明治",
    items: [
      { id: "toast_plain", name: "烤吐司", price: 15, isToastSpread: true },
      { id: "thick_plain", name: "烤厚片", price: 25, isToastSpread: true },
      { id: "toast_egg", name: "烤煎蛋吐司", price: 20 },
      { id: "toast_1", name: "烤起士吐司", price: 25, hasEggOption: true },
      { id: "toast_2", name: "烤肉排吐司", price: 25, hasEggOption: true },
      { id: "toast_3", name: "烤火腿吐司", price: 25, hasEggOption: true },
      { id: "toast_4", name: "烤肉鬆吐司", price: 25, hasEggOption: true },
      { id: "toast_5", name: "烤培根吐司", price: 25, hasEggOption: true },
      { id: "toast_6", name: "烤鮪魚吐司", price: 30, hasEggOption: true },
      { id: "toast_7", name: "烤香雞吐司", price: 30, hasEggOption: true },
      { id: "toast_8", name: "薯餅吐司", price: 30, hasEggOption: true },
      { id: "toast_9", name: "蔬菜吐司", price: 30, hasEggOption: true },
      { id: "toast_10", name: "烤燻雞吐司", price: 35, hasEggOption: true },
      { id: "toast_11", name: "烤牛肉吐司", price: 35, hasEggOption: true },
      { id: "toast_12", name: "烤豬柳吐司", price: 35, hasEggOption: true },
      { id: "toast_13", name: "烤里肌吐司", price: 40, hasEggOption: true },
      { id: "toast_14", name: "原味卡拉吐司", price: 45, hasEggOption: true },
      { id: "toast_15", name: "辣味卡拉吐司", price: 45, hasEggOption: true },
      { id: "toast_club_1", name: "烤總匯吐司 (總匯)", price: 50 },
      { id: "toast_club_2", name: "烤總匯吐司 (培根)", price: 55 },
      { id: "toast_club_3", name: "烤總匯吐司 (鮪魚)", price: 55 },
      { id: "toast_club_4", name: "烤總匯吐司 (里肌)", price: 60 }
    ]
  },
  {
    category: "套餐類",
    description: "超值套餐 (含中杯冰奶茶，飲料外內容不可更換)",
    items: [
      { 
        id: "combo_1", 
        name: "① 陽光活力餐", 
        price: 55, 
        description: "吐司、炒蛋、熱狗(2條)、薯條、中冰奶",
        isCombo: true 
      },
      { 
        id: "combo_2", 
        name: "② 總匯蛋漢堡餐", 
        price: 60, 
        description: "火腿片、漢堡肉、蛋、中冰奶",
        isCombo: true 
      },
      { 
        id: "combo_3", 
        name: "③ 里肌蛋可頌餐", 
        price: 65, 
        description: "黑胡椒里肌肉、蛋、起士、千島醬、中冰奶",
        isCombo: true 
      },
      { 
        id: "combo_4", 
        name: "④ 田園沙拉餐", 
        price: 70, 
        description: "蔬菜薯泥(2球)、吐司、太陽蛋、中冰奶",
        isCombo: true 
      },
      { 
        id: "combo_5", 
        name: "⑤ 雙層牛肉堡餐", 
        price: 70, 
        description: "新鮮牛肉、新鮮蔬菜、起士、蛋、蕃茄醬、大冰奶",
        isCombo: true,
        defaultDrinkLarge: true
      },
      { 
        id: "combo_6", 
        name: "⑥ 雙層鱈魚堡餐", 
        price: 70, 
        description: "深海鱈魚、新鮮萵苣、起士、蛋、千島醬、大冰奶",
        isCombo: true,
        defaultDrinkLarge: true
      },
      { 
        id: "combo_7", 
        name: "⑦ 培根厚切吐司堡餐", 
        price: 70, 
        description: "微厚吐司、高麗、蕃茄片、蛋、煙燻培根、起士、特製調醬、大冰奶",
        isCombo: true,
        defaultDrinkLarge: true
      },
      { 
        id: "combo_8", 
        name: "⑧ 美式套餐", 
        price: 80, 
        description: "培根、薯餅、熱狗(2條)、太陽蛋(2個)、吐司、中冰奶",
        isCombo: true 
      }
    ]
  },
  {
    category: "綜合類",
    description: "各式點心、鐵板麵、義大利麵",
    items: [
      { id: "snack_1", name: "薯餅 (一片)", price: 15 },
      { id: "snack_2", name: "薯條", price: 15 },
      { id: "snack_3", name: "玉米蛋", price: 20 },
      { id: "snack_4", name: "荷包蛋", price: 10 },
      { id: "snack_5", name: "熱狗 (4條)", price: 20 },
      { id: "snack_6", name: "麥克雞塊 (3塊)", price: 20 },
      { id: "snack_7", name: "檸檬雞柳條 (2支)", price: 25 },
      { id: "snack_8", name: "煎餃", price: 25, hasEggOption: true },
      { id: "snack_9", name: "蔥抓餅", price: 25, hasEggOption: true },
      { id: "snack_10", name: "德式香腸 (1支)", price: 25 },
      { id: "snack_11", name: "蘿蔔糕 (2片)", price: 30, hasEggOption: true },
      { id: "snack_12", name: "蔬菜薯泥", price: 35, hasEggOption: true },
      { id: "snack_13", name: "鐵板麵", price: 35, hasEggOption: true, flavors: ["黑胡椒", "蘑菇"] },
      { id: "snack_14", name: "義大利麵", price: 70, hasEggOption: true, flavors: ["紅醬", "白醬"] }
    ]
  },
  {
    category: "蔥抓餅",
    description: "香酥抓餅可選不加蛋或加蛋 (+5元)",
    items: [
      { id: "scallion_1", name: "原味蔥抓餅", price: 25, hasEggOption: true },
      { id: "scallion_2", name: "起士蔥抓餅", price: 35, hasEggOption: true },
      { id: "scallion_3", name: "培根蔥抓餅", price: 40, hasEggOption: true },
      { id: "scallion_4", name: "燻雞蔥抓餅", price: 40, hasEggOption: true }
    ]
  },
  {
    category: "飲料類",
    description: "飲料可選冷/冰/溫，大小杯價格不同",
    items: [
      { id: "drink_1", name: "可樂", prices: { medium: 15, large: 20 }, isDrink: true },
      { id: "drink_2", name: "雪碧", prices: { medium: 15, large: 20 }, isDrink: true },
      { id: "drink_3", name: "紅茶", prices: { medium: 15, large: 20 }, isDrink: true },
      { id: "drink_4", name: "無糖綠茶", prices: { medium: 15, large: 20 }, isDrink: true },
      { id: "drink_5", name: "奶茶", prices: { medium: 15, large: 20 }, isDrink: true },
      { id: "drink_6", name: "豆漿", prices: { medium: 15, large: 20 }, isDrink: true },
      { id: "drink_7", name: "柳橙汁", prices: { medium: 15, large: 20 }, isDrink: true },
      { id: "drink_8", name: "咖啡", prices: { medium: 20, large: 25 }, isDrink: true },
      { id: "drink_9", name: "蔓越莓汁", prices: { medium: 25, large: 30 }, isDrink: true },
      { id: "drink_10", name: "檸檬紅茶", prices: { medium: 25, large: 30 }, isDrink: true },
      { id: "drink_11", name: "鮮奶茶", prices: { medium: 30, large: 35 }, isDrink: true },
      { id: "drink_12", name: "玉米濃湯", prices: { medium: 30, large: 40 }, isDrink: true },
      { id: "drink_13", name: "鮮奶咖啡", prices: { medium: 35, large: 40 }, isDrink: true }
    ]
  }
];

const SPREADS = [
  "巧克力",
  "花生",
  "草莓",
  "藍莓",
  "椰香",
  "奶油",
  "綠茶",
  "蒜香"
];

// Export if running in a module context, otherwise attach to window
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MENU_DATA, SPREADS };
}
