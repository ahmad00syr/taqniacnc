// Edit captionEn and captionAr here, then run python build.py.
// New photos are added automatically with blank captions.
// Set category to woodworking or metalworking, or leave it blank.
// Multiple paths in images share the same captions.
const projects = [
  { "id": 1, "category": "woodworking",
    "images": ["assets/work/job-01.jpg"],
    "captionEn": "CNC router spindle replacement — furniture workshop",
    "captionAr": "استبدال محور راوتر CNC — ورشة أثاث" },

  { "id": 2, "category": "metalworking",
    "images": ["assets/work/job-02.jpg"],
    "captionEn": "Lathe machine installation & alignment — metal fabrication shop",
    "captionAr": "تركيب وضبط مخرطة بالكامل — ورشة حدادة" },

  { "id": 3, "category": "woodworking",
    "images": ["assets/work/job-03.jpg"],
    "captionEn": "Panel saw blade and belt repair — cabinet factory",
    "captionAr": "إصلاح شفرة وسير منشار ألواح — مصنع خزائن" },

  { "id": 4, "category": "metalworking",
    "images": ["assets/work/job-04.jpg"],
    "captionEn": "CNC plasma cutter control board repair",
    "captionAr": "إصلاح لوحة تحكم قاطع بلازما CNC" },

  { "id": 5, "category": "woodworking",
    "images": ["assets/work/job-05.jpg"],
    "captionEn": "Edge bander installation — new production line",
    "captionAr": "تركيب ماكينة تقفيل حواف — خط إنتاج جديد" },

  {
    "id": 6,
    "category": "",
    "images": [
      "assets/work/1 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 7,
    "category": "",
    "images": [
      "assets/work/IMG 2025-12-11-15-55_03 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 8,
    "category": "",
    "images": [
      "assets/work/IMG 2026-02-02-14-08_02 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 9,
    "category": "",
    "images": [
      "assets/work/IMG 2026-04-04-20-42 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 10,
    "category": "",
    "images": [
      "assets/work/IMG 2026-05-14-17-48_02 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 11,
    "category": "",
    "images": [
      "assets/work/IMG 2026-05-26-12-52_52 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 12,
    "category": "",
    "images": [
      "assets/work/IMG 2026-05-26-12-54_130 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 13,
    "category": "",
    "images": [
      "assets/work/IMG20210424_154828 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 14,
    "category": "",
    "images": [
      "assets/work/IMG20210429_165525 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 15,
    "category": "",
    "images": [
      "assets/work/IMG20210429_165616 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 16,
    "category": "",
    "images": [
      "assets/work/IMG20210430-WA0001 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 17,
    "category": "",
    "images": [
      "assets/work/IMG_20251211_155418 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 18,
    "category": "",
    "images": [
      "assets/work/IMG_20251224_133533 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 19,
    "category": "",
    "images": [
      "assets/work/IMG_20251224_133844 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 20,
    "category": "",
    "images": [
      "assets/work/IMG_20251231_123303 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 21,
    "category": "",
    "images": [
      "assets/work/IMG_20260105_115847 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 22,
    "category": "",
    "images": [
      "assets/work/IMG_20260105_123644 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 23,
    "category": "",
    "images": [
      "assets/work/IMG_20260202_170958 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 24,
    "category": "",
    "images": [
      "assets/work/IMG_20260411_145513 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 25,
    "category": "",
    "images": [
      "assets/work/IMG_20260429_162508 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 26,
    "category": "",
    "images": [
      "assets/work/IMG_20260429_162520 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 27,
    "category": "",
    "images": [
      "assets/work/IMG_20260502_164924 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 28,
    "category": "",
    "images": [
      "assets/work/IMG_20260510_190318 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 29,
    "category": "",
    "images": [
      "assets/work/IMG_20260516_164005 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 30,
    "category": "",
    "images": [
      "assets/work/IMG_20260518_140615 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 31,
    "category": "",
    "images": [
      "assets/work/IMG_20260602_185813 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 32,
    "category": "",
    "images": [
      "assets/work/IMG_20260608_140451 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 33,
    "category": "",
    "images": [
      "assets/work/IMG_20260624_100423 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 34,
    "category": "",
    "images": [
      "assets/work/IMG_20260624_100431 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 35,
    "category": "",
    "images": [
      "assets/work/IMG_20260624_100521 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 36,
    "category": "",
    "images": [
      "assets/work/IMG_20260628_162214 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 37,
    "category": "",
    "images": [
      "assets/work/IMG_20260628_162225 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 38,
    "category": "",
    "images": [
      "assets/work/IMG_20260720_142135 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 39,
    "category": "",
    "images": [
      "assets/work/IMG_20260720_142200 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 40,
    "category": "",
    "images": [
      "assets/work/IMG_20260914_182304 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 41,
    "category": "",
    "images": [
      "assets/work/IMG_20260914_185030 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 42,
    "category": "",
    "images": [
      "assets/work/IMG_20260922_180024 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 43,
    "category": "",
    "images": [
      "assets/work/IMG_20261013_130956 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 44,
    "category": "",
    "images": [
      "assets/work/IMG_20261018_180342 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 45,
    "category": "",
    "images": [
      "assets/work/IMG_20261103_122346 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 46,
    "category": "",
    "images": [
      "assets/work/IMG_20261110_125151 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 47,
    "category": "",
    "images": [
      "assets/work/IMG_20261118_135218 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 48,
    "category": "",
    "images": [
      "assets/work/IMG_20261118_135226 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 49,
    "category": "",
    "images": [
      "assets/work/IMG_20261118_135238 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 50,
    "category": "",
    "images": [
      "assets/work/IMG_20261118_135317 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 51,
    "category": "",
    "images": [
      "assets/work/IMG_20261118_135322 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 52,
    "category": "",
    "images": [
      "assets/work/IMG_20261125_125842 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 53,
    "category": "",
    "images": [
      "assets/work/IMG_20261125_125951 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 54,
    "category": "",
    "images": [
      "assets/work/IMG_20261125_161604 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 55,
    "category": "",
    "images": [
      "assets/work/IMG_20261130_124924 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 56,
    "category": "",
    "images": [
      "assets/work/IMG_20261202_140041 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 57,
    "category": "",
    "images": [
      "assets/work/IMG_20261202_140054 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 58,
    "category": "",
    "images": [
      "assets/work/IMG_20261202_140102 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 59,
    "category": "",
    "images": [
      "assets/work/IMG_20261202_140130 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 60,
    "category": "",
    "images": [
      "assets/work/IMG٢٠٢١٠١١٧_١٩٢٨٤٢ (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 61,
    "category": "",
    "images": [
      "assets/work/IMG 2026-05-26-12-54_482 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 62,
    "category": "",
    "images": [
      "assets/work/IMG 2026-05-26-12-54_489 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 63,
    "category": "",
    "images": [
      "assets/work/IMG 2026-05-26-12-54_490 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 64,
    "category": "",
    "images": [
      "assets/work/IMG 2026-05-26-12-55_126 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 65,
    "category": "",
    "images": [
      "assets/work/IMG20210501_140846 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 66,
    "category": "",
    "images": [
      "assets/work/IMG20210601-WA0015 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 67,
    "category": "",
    "images": [
      "assets/work/IMG20210624_145842 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 68,
    "category": "",
    "images": [
      "assets/work/IMG20210624_145847 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 69,
    "category": "",
    "images": [
      "assets/work/IMG20210815-WA0000 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 70,
    "category": "",
    "images": [
      "assets/work/IMG20210817_160251 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 71,
    "category": "",
    "images": [
      "assets/work/IMG20210821_180535 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 72,
    "category": "",
    "images": [
      "assets/work/IMG20210821_180540 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 73,
    "category": "",
    "images": [
      "assets/work/IMG20210830-WA0022 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 74,
    "category": "",
    "images": [
      "assets/work/IMG20210830-WA0023 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 75,
    "category": "",
    "images": [
      "assets/work/IMG20210830-WA0024 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 76,
    "category": "",
    "images": [
      "assets/work/IMG20210906_161636 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 77,
    "category": "",
    "images": [
      "assets/work/IMG20210909_173010 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 78,
    "category": "",
    "images": [
      "assets/work/IMG20210914-WA0001 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 79,
    "category": "",
    "images": [
      "assets/work/IMG20210919-WA0007 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 80,
    "category": "",
    "images": [
      "assets/work/IMG20211028-WA0001 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 81,
    "category": "",
    "images": [
      "assets/work/IMG20211028-WA0017 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 82,
    "category": "",
    "images": [
      "assets/work/IMG20211028-WA0018 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 83,
    "category": "",
    "images": [
      "assets/work/IMG20211031-WA0020 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 84,
    "category": "",
    "images": [
      "assets/work/IMG20211101-WA0021 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 85,
    "category": "",
    "images": [
      "assets/work/IMG20211102-WA0001 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 86,
    "category": "",
    "images": [
      "assets/work/IMG20211107_135401 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 87,
    "category": "",
    "images": [
      "assets/work/IMG20211107_135410 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 88,
    "category": "",
    "images": [
      "assets/work/IMG20211109_140848 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 89,
    "category": "",
    "images": [
      "assets/work/IMG20211115_094347 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 90,
    "category": "",
    "images": [
      "assets/work/IMG20211115_094432 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 91,
    "category": "",
    "images": [
      "assets/work/IMG20211118_171419 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 92,
    "category": "",
    "images": [
      "assets/work/IMG20211206-WA0000 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 93,
    "category": "",
    "images": [
      "assets/work/IMG20211208_163255 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 94,
    "category": "",
    "images": [
      "assets/work/IMG20211216-WA0003 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 95,
    "category": "",
    "images": [
      "assets/work/IMG20211220-WA0025 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 96,
    "category": "",
    "images": [
      "assets/work/IMG20211228_144657 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 97,
    "category": "",
    "images": [
      "assets/work/IMG20211229_101226 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 98,
    "category": "",
    "images": [
      "assets/work/IMG20211230_153640 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 99,
    "category": "",
    "images": [
      "assets/work/IMG20220103_171345 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 100,
    "category": "",
    "images": [
      "assets/work/IMG20220106_101858 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 101,
    "category": "",
    "images": [
      "assets/work/IMG20220106_101904 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 102,
    "category": "",
    "images": [
      "assets/work/IMG20220106_142331 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 103,
    "category": "",
    "images": [
      "assets/work/IMG20220113-WA0001 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 104,
    "category": "",
    "images": [
      "assets/work/IMG20220113-WA0007 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 105,
    "category": "",
    "images": [
      "assets/work/IMG20220227-WA0003 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 106,
    "category": "",
    "images": [
      "assets/work/IMG20220227-WA0004 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 107,
    "category": "",
    "images": [
      "assets/work/IMG20220227_120733 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 108,
    "category": "",
    "images": [
      "assets/work/IMG20220303_155827 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 109,
    "category": "",
    "images": [
      "assets/work/IMG20220312-WA0004 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 110,
    "category": "",
    "images": [
      "assets/work/IMG20220312-WA0005 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 111,
    "category": "",
    "images": [
      "assets/work/IMG20220314-WA0012 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 112,
    "category": "",
    "images": [
      "assets/work/IMG20220316-WA0018 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 113,
    "category": "",
    "images": [
      "assets/work/IMG20220405-WA0010 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 114,
    "category": "",
    "images": [
      "assets/work/IMG20220405-WA0115 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 115,
    "category": "",
    "images": [
      "assets/work/IMG20220405-WA0166 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 116,
    "category": "",
    "images": [
      "assets/work/IMG20220413-WA0017 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 117,
    "category": "",
    "images": [
      "assets/work/IMG20220413-WA0031 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 118,
    "category": "",
    "images": [
      "assets/work/IMG20220424-WA0003 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 119,
    "category": "",
    "images": [
      "assets/work/IMG20220427_133641 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 120,
    "category": "",
    "images": [
      "assets/work/IMG20220508-WA0031 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 121,
    "category": "",
    "images": [
      "assets/work/IMG20220508_145637 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 122,
    "category": "",
    "images": [
      "assets/work/IMG20220609-WA0010 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 123,
    "category": "",
    "images": [
      "assets/work/IMG20220611_132228 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 124,
    "category": "",
    "images": [
      "assets/work/IMG20220615-WA0032 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 125,
    "category": "",
    "images": [
      "assets/work/IMG20220618_114445 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 126,
    "category": "",
    "images": [
      "assets/work/IMG20220618_114509 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 127,
    "category": "",
    "images": [
      "assets/work/IMG20220622-WA0024 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 128,
    "category": "",
    "images": [
      "assets/work/IMG20220627_152956 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 129,
    "category": "",
    "images": [
      "assets/work/IMG20220628_132725 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 130,
    "category": "",
    "images": [
      "assets/work/IMG20220806_120455 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 131,
    "category": "",
    "images": [
      "assets/work/IMG20220806_120458 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 132,
    "category": "",
    "images": [
      "assets/work/IMG20220905_230233 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 133,
    "category": "",
    "images": [
      "assets/work/IMG20220920-WA0034 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 134,
    "category": "",
    "images": [
      "assets/work/IMG20221001_134329 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 135,
    "category": "",
    "images": [
      "assets/work/IMG20221001_134335 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 136,
    "category": "",
    "images": [
      "assets/work/IMG20221022_152525 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 137,
    "category": "",
    "images": [
      "assets/work/IMG20221022_152553 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 138,
    "category": "",
    "images": [
      "assets/work/IMG20221101-WA0015 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 139,
    "category": "",
    "images": [
      "assets/work/IMG20221107_121525 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 140,
    "category": "",
    "images": [
      "assets/work/IMG20221124_104239 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 141,
    "category": "",
    "images": [
      "assets/work/IMG20221214_133609 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 142,
    "category": "",
    "images": [
      "assets/work/IMG20221220-WA0029 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 143,
    "category": "",
    "images": [
      "assets/work/IMG20221227_164418 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 144,
    "category": "",
    "images": [
      "assets/work/IMG20221231_105834 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 145,
    "category": "",
    "images": [
      "assets/work/IMG20230111-WA0049 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 146,
    "category": "",
    "images": [
      "assets/work/IMG20230119-WA0014 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 147,
    "category": "",
    "images": [
      "assets/work/IMG20230119_153642 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 148,
    "category": "",
    "images": [
      "assets/work/IMG20230121-WA0011 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 149,
    "category": "",
    "images": [
      "assets/work/IMG20230125_155712 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 150,
    "category": "",
    "images": [
      "assets/work/IMG20230125_155726 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 151,
    "category": "",
    "images": [
      "assets/work/IMG20230125_155829 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 152,
    "category": "",
    "images": [
      "assets/work/IMG20230128_160656 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 153,
    "category": "",
    "images": [
      "assets/work/IMG20230129_133301 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 154,
    "category": "",
    "images": [
      "assets/work/IMG20230201-WA0023 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 155,
    "category": "",
    "images": [
      "assets/work/IMG20230201-WA0078 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 156,
    "category": "",
    "images": [
      "assets/work/IMG20230201-WA0079 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 157,
    "category": "",
    "images": [
      "assets/work/IMG20230205_133314 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 158,
    "category": "",
    "images": [
      "assets/work/IMG20230213-WA0033 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 159,
    "category": "",
    "images": [
      "assets/work/IMG20230213-WA0060 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 160,
    "category": "",
    "images": [
      "assets/work/IMG20230213-WA0087 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 161,
    "category": "",
    "images": [
      "assets/work/IMG20230213_183859 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 162,
    "category": "",
    "images": [
      "assets/work/IMG20230220-WA0022 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 163,
    "category": "",
    "images": [
      "assets/work/IMG20230220_125610 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 164,
    "category": "",
    "images": [
      "assets/work/IMG20230222-WA0033 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 165,
    "category": "",
    "images": [
      "assets/work/IMG20230222_163415 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 166,
    "category": "",
    "images": [
      "assets/work/IMG20230222_163426 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 167,
    "category": "",
    "images": [
      "assets/work/IMG20230225-WA0014 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 168,
    "category": "",
    "images": [
      "assets/work/IMG20230301_181718 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 169,
    "category": "",
    "images": [
      "assets/work/IMG20230305-WA0176 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 170,
    "category": "",
    "images": [
      "assets/work/IMG20230308-WA0000 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 171,
    "category": "",
    "images": [
      "assets/work/IMG20230308-WA0001 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 172,
    "category": "",
    "images": [
      "assets/work/IMG20230312-WA0002 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  },

  {
    "id": 173,
    "category": "",
    "images": [
      "assets/work/IMG_20251118_184942 (Large).webp"
    ],
    "captionEn": "",
    "captionAr": ""
  }
];
