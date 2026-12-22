# AGENTS.md — Farmart
## Project
- ทำต้นแบบเว็บร้าน Farmart มี 3 หน้า: หน้าหลัก `/`, รายละเอียดสินค้า `/products/[id]` และ design system `/design`
- Stack: Next.js; ค้นหาบน client
- ขอบเขตหน้าหลัก: header/search/navigation, hero, หมวดสินค้า, product grid
- ขอบเขตหน้ารายละเอียดสินค้า: breadcrumb, ข้อมูลสินค้า, สินค้าอื่นในร้าน
- `/design` ใช้ดู token และ component เท่านั้น ไม่มีลิงก์จากหน้าร้าน
- ใช้สินค้า mock 6 รายการ; ไม่มี API/backend/database
- รองรับ desktop/mobile; ไม่มี horizontal overflow
- อ้างอิง [PLAN.md](PLAN.md) สำหรับหน้าหลัก (AC1-AC4) และ [DESIGN.md](DESIGN.md) สำหรับ UI ทุกหน้า
## Business rules
- ฟังก์ชันที่ใช้งานจริงมีเพียงการค้นหาในหน้าหลัก และการเปิดดูรายละเอียดสินค้า
- ค้นหาตามบางส่วนของชื่อสินค้าแบบไม่แยกตัวพิมพ์เล็ก/ใหญ่
- กรองบน client จาก mock; แสดงจำนวนผลลัพธ์และ empty state
- ล้างคำค้นแล้วต้องกลับมาแสดงสินค้าทั้งหมด 6 รายการ
- สินค้าแต่ละชิ้นต้องมี id, name, category, price และ image
- ห้ามเพิ่ม login, signup, cart/checkout, payment, admin หรือ transaction
- ห้ามทำ API/backend/database, carousel/countdown และฟังก์ชัน mock ให้ใช้งานจริง
- สีหลัก: เหลือง, ขาว และเขียว
## Design system
- อ่าน [DESIGN.md](DESIGN.md) ก่อนสร้างหรือแก้ UI ทุกครั้ง
- ใช้ component ใน `app/components` ก่อน เพิ่มใหม่เฉพาะเมื่อจำเป็น
- ห้าม hardcode สีหรือขนาดใน CSS ให้ใช้ตัวแปรจาก `app/globals.css` (ข้อยกเว้นอยู่ใน DESIGN.md)
- เมื่อเพิ่มหรือแก้ component ให้อัปเดต DESIGN.md และตัวอย่างที่ `/design` ด้วย ถ้าแก้ token ให้แก้ `app/globals.css` ให้ตรงกัน
## Glossary
- หน้าหลัก — Home / หน้า `/`
- การค้นหา — Search
- หมวดสินค้า — Category
- สินค้า — Product
- ตารางแสดงสินค้า — ProductGrid
- สินค้าจำลอง — MockProduct
- โปรโมชันหลัก — Hero
- ผลลัพธ์ว่าง — EmptyState
- รายละเอียดสินค้า — ProductDetail / หน้า `/products/[id]`
- กล่องโต้ตอบ — Dialog
## Commands
- ติดตั้ง dependencies: `npm install`
- รัน dev: `npm run dev` (http://localhost:3000)
- Build: `npm run build`; รัน production: `npm start`
- Lint: `npm run lint`
- ยังไม่มีคำสั่งทดสอบอัตโนมัติ
## Done means
- ครบ AC1-AC4 และรองรับ desktop/mobile โดยไม่มี horizontal overflow
- แสดง mock 6 รายการตามโครงข้อมูลและค้นหาได้ถูกต้องตาม FR-03
- ไม่มี API/backend/database หรือฟังก์ชันนอกขอบเขต
- UI ตรงตาม DESIGN.md ไม่มีค่า hardcode และใช้ได้ที่จอกว้าง 375px
- มีหลักฐานตรวจ AC1-AC4 และโค้ดเปิดหน้าแรกได้
## Ask first
- ถ้าต้องเพิ่มฟังก์ชันนอกเหนือการค้นหา หรือเพิ่มหน้า/ระบบใหม่
- ถ้าต้องเปลี่ยนสี รูปแบบ responsive หรือขยายข้อมูล mock
- ถ้าต้องเพิ่ม/เปลี่ยนสินค้า คำค้นหา หรือเกณฑ์รับงาน
## Git
- Commit ละ 1 เรื่อง
- ข้อความ commit ใช้รูปแบบ `type(scope): summary`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
