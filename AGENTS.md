# คู่มือสำหรับเอเจนต์

โปรเจ็กต์นี้เป็นพอร์ตโฟลิโอหน้าเดียวของ Dell Theerapat รองรับภาษาอังกฤษและไทย ใช้ Next.js 14 App Router, React 18, TypeScript แบบ strict และ Tailwind CSS 3 เว็บไซต์เผยแพร่เป็นไฟล์ static บน GitHub Pages

## เริ่มพัฒนา

- ใช้ Node.js 20 ให้ตรงกับ CI และรัน `npm ci` เมื่อติดตั้งจาก `package-lock.json`
- รัน `npm run dev` แล้วเปิด `http://localhost:3000/delltheerapat-dev` หาก dev server เลือกพอร์ตอื่น ให้ใช้พอร์ตที่แสดงใน terminal พร้อม path เดิม
- เมื่อแก้โค้ดแอปหรือการตั้งค่า build ให้รัน `npm run build` จากรากโปรเจ็กต์ คำสั่งนี้สร้างเว็บใน `out/` ซึ่งเป็นโฟลเดอร์ที่ `.github/workflows/deploy.yml` นำไปเผยแพร่ แก้ที่ไฟล์ต้นทางเพราะการ build จะสร้างผลลัพธ์ใหม่

## เลือกไฟล์ให้ตรงกับงาน

- **เนื้อหาและภาษา** — แก้ข้อความใน `lib/i18n.ts` ให้คีย์ใน `translations.en` และ `translations.th` ตรงกัน อ่านข้อความผ่าน `translations[lang]` ตามรูปแบบของ section เดิม โดย `app/page.tsx` ถือสถานะภาษากลางและส่ง `lang` ให้แต่ละ section
- **โครงหน้าและเมนู** — แก้ลำดับ section ใน `app/page.tsx` และแก้ UI ของแต่ละส่วนใน `components/` เมื่อเปลี่ยน ID ของ section ให้ค้นหาลิงก์ `#...` ที่อ้างถึงใน Navbar, Footer และปุ่มภายในหน้า เพื่อให้ลิงก์ยังเลื่อนไปถูกตำแหน่ง
- **สไตล์และธีม** — ใช้ Tailwind ใน component และดู utility ที่ใช้ร่วมกันใน `app/globals.css` กับค่า theme ใน `tailwind.config.ts` หากแก้ dark mode ให้ดูทั้งสคริปต์ตั้งธีมก่อนแสดงหน้าใน `app/layout.tsx` และปุ่มสลับธีมใน `components/Navbar.tsx` ทั้งสองส่วนใช้คลาส `dark` บน `<html>` และคีย์ `theme` ใน localStorage
- **SEO และข้อมูลติดต่อ** — `app/layout.tsx` เก็บ metadata, canonical URL และ JSON-LD เมื่อเปลี่ยนข้อมูลเจ้าของเว็บ ให้ตรวจค่าที่แสดงใน `components/ContactSection.tsx` ด้วย ฟอร์มติดต่อเปิดโปรแกรมอีเมลผ่าน `mailto:` พร้อมหัวข้อและเนื้อหาที่เข้ารหัสสำหรับ URL

## ตรวจงานก่อนส่ง

- เมื่อแก้ UI ให้เปิดส่วนที่แก้ทั้งภาษาไทยและอังกฤษบนหน้าจอมือถือและเดสก์ท็อป ตรวจการตัดบรรทัด ปุ่ม และความชัดเจนของข้อความทั้งธีมสว่างและมืด
- เมื่อแก้ส่วนผลงาน ให้ลองเปิดตัวอย่างโปรเจ็กต์ สลับมุมมองเดสก์ท็อปและมือถือ แล้วปิดตัวอย่างกลับมาหน้าหลัก
- เมื่อเพิ่มเส้นทางหรือไฟล์สื่อ ให้ตรวจ URL ภายใต้ `/delltheerapat-dev` ตาม `basePath` และ `assetPrefix` ใน `next.config.js` ออกแบบฟีเจอร์ให้ทำงานได้หลัง static export เพราะ GitHub Pages ให้บริการจากไฟล์ใน `out/`
