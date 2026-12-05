export type Lang = "en" | "th";
export const assetRoot = process.env.NEXT_PUBLIC_BASE_PATH;
export const resumeUrl = assetRoot + "/Theerapat_Traikaew_Frontend_Developer.jpg";
export const email = "theerapat.traikaew@gmail.com";

export const translations = {
  en: {
    nav: ["Home", "About", "Projects", "Resume"], menu: "Menu", theme: "Switch theme",
    hello: "Hi there, I’m", role: "Frontend Developer", city: "Bangkok, Thailand",
    introHeading: ["LET ME ", "INTRODUCE", " MYSELF"],
    introduction: [
      "I’m Theerapat Traikaew, a frontend developer in Bangkok. I spent three years at Neighbors and Friends building websites and tools for the teams behind online stores.",
      "I work with React and Next.js. For one store dashboard, I used React and TypeScript to let teams update a single product or import an entire catalog from a CSV file. I also built an editor that let content teams update their WordPress homepage themselves.",
    ],
    who: ["Know Who ", "I Am"], skillset: ["Professional ", "Skillset"],
    background: "I studied Computer Science at Thaksin University. During my internship at G-TECH & APPLICATION, I built seminar and event websites with Astro.",
    workLead: "At Neighbors and Friends, my work included",
    highlights: ["Custom WordPress themes and WooCommerce templates", "Order tracking, payments and dashboard access", "Sales reports with interactive charts and filters"],
    view: "View my projects", contact: "Get in touch", available: "Ready to start immediately",
    experience: "Experience", years: "3 years in a creative agency", stack: "Core stack", location: "Based in",
    about: "About me", bio: "I’m Theerapat Traikaew, a frontend developer in Bangkok. I spent three years at a creative marketing agency building WordPress sites and React tools for the people who run them.",
    roles: ["Front End Web Developer", "Front End Web Developer · Intern"],
    dates: ["Sep 2023 – Sep 2026", "Nov 2022 – Mar 2023"],
    duties: ["Built a React and TypeScript store dashboard for editing products individually or in bulk via CSV. Connected an ACF homepage editor to the WordPress REST API so content teams could publish their own updates.", "Developed seminar and event websites using Astro."],
    education: "Education", degree: "Bachelor of Computer Science", tools: "Tools I work with",
    projects: "Selected projects", projectsIntro: "An inventory dashboard, an eyewear campaign and websites for property, agency and service businesses.",
    preview: "Preview project", live: "Open live site", desktop: "Desktop", mobile: "Mobile", close: "Close",
    resume: "My resume", resumeIntro: "My experience, technical skills and education.",
    download: "Download JPG", open: "Open JPG in a new tab", imageInfo: "English · 1 page",
    name: "Your name", message: "About the role or project", send: "Open email draft", skip: "Skip to content",
  },
  th: {
    nav: ["หน้าแรก", "เกี่ยวกับผม", "ผลงาน", "เรซูเม่"], menu: "เมนู", theme: "สลับธีม",
    hello: "สวัสดีครับ ผม", role: "Frontend Developer", city: "กรุงเทพฯ ประเทศไทย",
    introHeading: ["ขอ", "แนะนำ", "ตัวผม"],
    introduction: [
      "ผมชื่อ Theerapat Traikaew เป็น Frontend Developer ในกรุงเทพฯ ผมใช้เวลา 3 ปีที่ Neighbors and Friends พัฒนาเว็บไซต์และเครื่องมือให้ทีมที่ดูแลร้านค้าออนไลน์",
      "ผมพัฒนาเว็บด้วย React และ Next.js สำหรับแดชบอร์ดร้านค้า ผมใช้ React กับ TypeScript เพื่อให้ทีมแก้สินค้าทีละชิ้นหรือนำเข้าทั้งแค็ตตาล็อกจากไฟล์ CSV ได้ ผมยังทำเครื่องมือให้ทีมเนื้อหาแก้หน้าแรกของเว็บ WordPress ได้ด้วยตัวเอง",
    ],
    who: ["มารู้จัก", "ผม"], skillset: ["ทักษะ", "ที่ใช้ทำงาน"],
    background: "ผมเรียนวิทยาการคอมพิวเตอร์ที่มหาวิทยาลัยทักษิณ ช่วงฝึกงานที่ G-TECH & APPLICATION ผมใช้ Astro พัฒนาเว็บไซต์สำหรับงานสัมมนาและอีเวนต์",
    workLead: "ที่ Neighbors and Friends ผมรับผิดชอบงานเหล่านี้",
    highlights: ["พัฒนาธีม WordPress และเทมเพลต WooCommerce สำหรับร้านค้า", "ทำระบบติดตามคำสั่งซื้อ เชื่อมการชำระเงิน และจัดการสิทธิ์เข้าแดชบอร์ด", "สร้างรายงานยอดขายด้วยกราฟ ตาราง และตัวกรอง"],
    view: "ดูผลงานของผม", contact: "ติดต่อเรื่องงาน", available: "พร้อมเริ่มงานทันที",
    experience: "ประสบการณ์", years: "3 ปีในครีเอทีฟเอเจนซี", stack: "เทคโนโลยีหลัก", location: "ประจำอยู่ที่",
    about: "เกี่ยวกับผม", bio: "ผมชื่อ Theerapat Traikaew เป็น Frontend Developer ในกรุงเทพฯ ผมทำงานในครีเอทีฟเอเจนซี 3 ปี พัฒนาเว็บ WordPress และสร้างเครื่องมือด้วย React ให้ทีมที่ดูแลเว็บใช้งานได้ทุกวัน",
    roles: ["Front End Web Developer", "Front End Web Developer · ฝึกงาน"],
    dates: ["ก.ย. 2023 – ก.ย. 2026", "พ.ย. 2022 – มี.ค. 2023"],
    duties: ["พัฒนาแดชบอร์ดด้วย React และ TypeScript ให้ทีมร้านค้าแก้สินค้าได้ทั้งรายชิ้นและเป็นชุดผ่าน CSV พร้อมเชื่อมเครื่องมือแก้หน้าแรกกับ ACF ผ่าน WordPress REST API เพื่อให้ทีมเนื้อหาอัปเดตเว็บเองได้", "พัฒนาเว็บไซต์สำหรับงานสัมมนาและอีเวนต์ด้วย Astro"],
    education: "การศึกษา", degree: "ปริญญาตรี สาขาวิทยาการคอมพิวเตอร์", tools: "เครื่องมือที่ผมใช้",
    projects: "ผลงานที่คัดมา", projectsIntro: "แดชบอร์ดจัดการสต็อก แคมเปญแว่นตา และเว็บไซต์สำหรับอาคารสำนักงาน เอเจนซี และธุรกิจบริการ",
    preview: "พรีวิวโปรเจกต์", live: "เปิดเว็บจริง", desktop: "เดสก์ท็อป", mobile: "มือถือ", close: "ปิด",
    resume: "เรซูเม่ของผม", resumeIntro: "สรุปประสบการณ์ทำงาน ทักษะ และการศึกษา",
    download: "ดาวน์โหลด JPG", open: "เปิด JPG ในแท็บใหม่", imageInfo: "ภาษาอังกฤษ · 1 หน้า",
    name: "ชื่อของคุณ", message: "รายละเอียดตำแหน่งงานหรือโปรเจกต์", send: "เปิดอีเมลร่าง", skip: "ข้ามไปเนื้อหา",
  },
};

export const projects = [
  {
    id: "stockflow",
    name: "StockFlow",
    url: "https://github.com/dell9597/StockFlow",
    repository: true,
    tags: ["Next.js", "TypeScript", "Prisma"],
    en: "An inventory dashboard for tracking sales and low-stock items. The product catalog lets teams search by SKU, edit stock levels and add products to a draft cart.",
    th: "แดชบอร์ดสำหรับติดตามยอดขายและสินค้าที่ใกล้หมด ทีมงานค้นหาสินค้าด้วย SKU แก้ไขจำนวนคงเหลือ และเลือกสินค้าใส่ตะกร้าร่างได้",
  },
  { id: "owndays", name: "OWNDAYS × MELLER", url: "https://owndays-test.netlify.app/", tags: ["Next.js", "Tailwind CSS"], en: "An eyewear campaign demo that brings the collection story, frame lineup and store information into one responsive page.", th: "เดโมหน้าแคมเปญแว่นตาที่รวมเรื่องราวของคอลเลกชัน รุ่นแว่น และข้อมูลร้านค้าไว้ในหน้าเดียว รองรับทั้งมือถือและเดสก์ท็อป" },
  { id: "central", name: "Central Park Offices", url: "https://centralpark-offices.com/", tags: ["WordPress", "GSAP"], en: "A Grade-A office website for Dusit Central Park. Building specifications are grouped into sections that property teams can compare and share.", th: "เว็บอาคารสำนักงานเกรด A ของ Dusit Central Park แบ่งข้อมูลอาคารเป็นหมวดให้ทีมอสังหาฯ เปรียบเทียบและส่งต่อรายละเอียดได้ง่าย" },
  { id: "neighbors", name: "The Neighbors", url: "https://theneighbors.co/about-us/", tags: ["Brand website", "UI"], en: "An agency website that introduces the team’s creative and strategy work through its services, case studies and visual identity.", th: "เว็บไซต์แนะนำเอเจนซีที่นำเสนองานครีเอทีฟและกลยุทธ์ผ่านบริการ กรณีศึกษา และภาพลักษณ์ของทีม" },
  { id: "wash", name: "Wash & Go", url: "https://washandgo.code-clean.com/", tags: ["React", "Mobile UI"], en: "A mobile-first laundry service website that brings franchise information, equipment and contact options together.", th: "เว็บธุรกิจบริการซักรีดที่ออกแบบให้ใช้งานบนมือถือได้สะดวก รวมข้อมูลแฟรนไชส์ เครื่องซักอบผ้า และช่องทางติดต่อ" },
];
