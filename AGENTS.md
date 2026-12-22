# AGENTS.md — Farmart
## Project
- ทำต้นแบบหน้าแรก 1 หน้าสำหรับร้าน Farmart
- Stack: Next.js; ค้นหาบน client
- ขอบเขต: header/search/navigation, hero, หมวดสินค้า, product grid
- ใช้สินค้า mock 6 รายการ; ไม่มี API/backend/database
- รองรับ desktop/mobile; ไม่มี horizontal overflow
- อ้างอิง [PLAN.md](/Users/supakornmasiri/.copilot/chats/98c31d65-d78e-4d29-9d18-b8b8e3d19bf2/PLAN.md)
## Business rules
- หน้าหลักเดิมมีเพียงหน้าเดียวและมีฟังก์ชันค้นหาเท่านั้น
- ค้นหาตามบางส่วนของชื่อสินค้าแบบไม่แยกตัวพิมพ์เล็ก/ใหญ่
- กรองบน client จาก mock; แสดงจำนวนผลลัพธ์และ empty state
- ล้างคำค้นแล้วต้องกลับมาแสดงสินค้าทั้งหมด 6 รายการ
- สินค้าแต่ละชิ้นต้องมี id, name, category, price และ image
- ห้ามเพิ่ม login, signup, cart/checkout, payment, admin หรือ transaction
- ห้ามทำ API/backend/database, carousel/countdown และฟังก์ชัน mock ให้ใช้งานจริง
- สีหลัก: เหลือง, ขาว และเขียว
## Glossary
- หน้าหลัก — Home / หน้า `/`
- การค้นหา — Search
- หมวดสินค้า — Category
- สินค้า — Product
- ตารางแสดงสินค้า — ProductGrid
- สินค้าจำลอง — MockProduct
- โปรโมชันหลัก — Hero
- ผลลัพธ์ว่าง — EmptyState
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
