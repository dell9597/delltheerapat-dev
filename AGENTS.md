# คู่มือสำหรับเอเจนต์

พอร์ตของ Dell Theerapat ใช้ Next.js 14 App Router, React 18, TypeScript แบบ strict และ Tailwind CSS 3 มีหน้า Home, About, Projects และ Resume ทั้งภาษาอังกฤษและไทย และเผยแพร่แบบ static บน GitHub Pages

## เริ่มพัฒนา

- ใช้ Node.js 20 ให้ตรงกับ CI และรัน `npm ci` เมื่อติดตั้งจาก `package-lock.json`
- รัน `npm run dev` แล้วเปิด `http://localhost:3000/delltheerapat-dev/` หาก dev server เลือกพอร์ตอื่น ให้ใช้พอร์ตที่แสดงใน terminal พร้อม path เดิม
- เมื่อแก้โค้ดแอปหรือการตั้งค่า build ให้รัน `npm run build` จากรากโปรเจ็กต์ คำสั่งนี้สร้างเว็บใน `out/` ซึ่งเป็นโฟลเดอร์ที่ `.github/workflows/deploy.yml` นำไปเผยแพร่

## เลือกไฟล์ให้ตรงกับงาน

- แก้ข้อความและรายการโปรเจกต์สองภาษาใน `lib/i18n.ts` ให้คีย์ใน `translations.en` และ `translations.th` ตรงกัน แต่ละหน้าใช้ `usePortfolio()` เพื่ออ่านภาษาปัจจุบัน
- กำหนดเส้นทางใน `app/` และแก้ UI ใน `components/` เมนูหลักและ footer อยู่ใน `components/PortfolioShell.tsx`
- ดูสีและ responsive styles ใน `app/globals.css` กับฟอนต์ใน `app/fonts/` เมื่อแก้ธีมให้ดูทั้งสคริปต์ก่อนแสดงหน้าใน `app/layout.tsx` และปุ่มใน PortfolioShell ธีมสว่างใช้คลาส `light` บน HTML และทั้งสองจุดใช้คีย์ `theme` ใน localStorage
- Root layout เก็บ metadata และ JSON-LD ส่วนฟอร์มใน `components/ContactSection.tsx` เปิดโปรแกรมอีเมลผ่าน `mailto:` พร้อมหัวข้อและเนื้อหาที่เข้ารหัสสำหรับ URL

## ตรวจงานก่อนส่ง

- เปิดส่วนที่แก้ทั้งภาษาไทยและอังกฤษบนมือถือและเดสก์ท็อป ตรวจการตัดบรรทัด ปุ่ม และข้อความทั้งธีมสว่างและมืด
- เมื่อแก้ส่วนผลงาน ให้ตรวจว่าปุ่มของทุกโปรเจกต์เปิดเว็บจริงในแท็บใหม่
- ตรวจ URL ของหน้า ภาพ และ JPG ใต้ `/delltheerapat-dev/` ตาม `basePath` ใน `next.config.js` ลิงก์หน้า About, Projects และ Resume ต้องเปิดโดยตรงจาก static export ได้
