/* ============================================================
   YOUR JOBS — the only file you edit to add work.

   After editing, run:   python3 build.py
   (this writes every caption into the HTML so Google, Facebook,
    WhatsApp and AI tools can read them). If you forget, visitors
    still see your new jobs — search engines just see them later.
   Or just send me the photos + captions and I'll rebuild it.

   Each job:
     "id"         a unique number
     "category"   "woodworking" or "metalworking"
     "images"     one OR many photo paths (the first = card thumbnail)
     "captionEn"  one real sentence in English
     "captionAr"  the same sentence in Arabic

   FORMAT: keep the double quotes " " and the commas exactly like below.

   TIPS FOR GOOGLE / AI
   - Caption = WHAT machine + WHAT you did + WHAT kind of customer,
     e.g. "CNC router spindle replacement - furniture workshop".
     The caption is also the photo's alt text.
   - Name photo files descriptively: cnc-router-spindle-replacement.jpg
   - Photos ~1600px wide max, JPG, under ~200KB (phones on slow data!).
   - A job with no photos is not shown.
   ============================================================ */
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
    "captionAr": "تركيب ماكينة تقفيل حواف — خط إنتاج جديد" }
];
