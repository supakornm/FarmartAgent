---
version: alpha
name: Farmart
description: หน้าร้านของสดที่สว่างและเป็นมิตร บนพื้นขาวสะอาด สีเหลืองสดเป็นพื้นที่เรียกสายตา
  (แถบเมนูและ hero) ส่วนสีเขียวเข้มเป็นเสียงของแบรนด์และการกระทำ (โลโก้ ปุ่ม ราคา)
  ตัวอักษร Noto Sans Thai หนาและอ่านง่าย ภาพสินค้าเป็นภาพวาดแบบแบนบนพื้นสีอ่อน
  แยกส่วนด้วยเส้นบางและพื้นสี ไม่ใช้เงา

colors:
  primary: "#17663a"
  primary-dark: "#0d4224"
  accent: "#ffd02e"
  canvas: "#ffffff"
  surface-soft: "#eaf4e6"
  surface-warm: "#fff3c4"
  hairline: "#d5e3d0"
  ink: "#1b2b20"
  muted: "#56665b"
  on-primary: "#ffffff"

typography:
  display-lg:
    fontFamily: "'Noto Sans Thai', sans-serif"
    fontSize: 52px
    fontWeight: 800
    lineHeight: 1.35
    letterSpacing: 0
  display-md:
    fontFamily: "'Noto Sans Thai', sans-serif"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: 0
  wordmark:
    fontFamily: "'Noto Sans Thai', sans-serif"
    fontSize: 24px
    fontWeight: 800
    lineHeight: 1.6
    letterSpacing: 0
  heading-lg:
    fontFamily: "'Noto Sans Thai', sans-serif"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: 0
  heading-md:
    fontFamily: "'Noto Sans Thai', sans-serif"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: 0
  heading-sm:
    fontFamily: "'Noto Sans Thai', sans-serif"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: 0
  price:
    fontFamily: "'Noto Sans Thai', sans-serif"
    fontSize: 22px
    fontWeight: 800
    lineHeight: 1.6
    letterSpacing: 0
  body-lg:
    fontFamily: "'Noto Sans Thai', sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  body-md:
    fontFamily: "'Noto Sans Thai', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  label:
    fontFamily: "'Noto Sans Thai', sans-serif"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: 0
  nav:
    fontFamily: "'Noto Sans Thai', sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: 0
  button:
    fontFamily: "'Noto Sans Thai', sans-serif"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: 0
  caption:
    fontFamily: "'Noto Sans Thai', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  caption-sm:
    fontFamily: "'Noto Sans Thai', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0

rounded:
  none: 0px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px

spacing:
  xs: 4px
  sm: 8px
  md: 12px
  base: 16px
  lg: 20px
  control: 24px
  xl: 40px
  section: 56px

components:
  header:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.wordmark}"
    rounded: "{rounded.none}"
    padding: 16px
  nav-bar:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
    padding: 4px 16px
  nav-item-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary-dark}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
  search-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 0 12px
    height: 48px
  search-category:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.primary-dark}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 0 12px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 0 24px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 0 24px
    height: 48px
  button-secondary-hover:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.primary-dark}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
  dialog:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: 20px
    width: 480px
  dialog-backdrop:
    backgroundColor: "{colors.primary-dark}"
    opacity: 0.6
    rounded: "{rounded.none}"
  hero-banner:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary-dark}"
    typography: "{typography.display-lg}"
    rounded: "{rounded.xl}"
    padding: 40px
  promo-card:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.display-md}"
    rounded: "{rounded.xl}"
    padding: 20px
  category-band:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.primary-dark}"
    typography: "{typography.heading-md}"
    rounded: "{rounded.xl}"
    padding: 20px 16px
  category-tile:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: 16px 12px
  product-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary-dark}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.lg}"
    padding: 16px
  breadcrumb:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
  product-detail:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-lg}"
    rounded: "{rounded.xl}"
    padding: 0
  empty-state:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.primary-dark}"
    typography: "{typography.heading-sm}"
    rounded: "{rounded.lg}"
    padding: 40px 20px
  footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
    padding: 20px 16px 40px
---

> ดูตัวอย่างจริงได้ที่หน้า `/design` ซึ่งอ่าน token จากไฟล์นี้โดยตรง

## Overview

Farmart ควรให้ความรู้สึกเหมือนแผงผักตอนเช้า: สว่าง สด และหาของเจอเร็ว พื้นหน้าเป็นขาวล้วน `{colors.canvas}` เพื่อให้สีของสินค้าเด่นที่สุด แล้วให้สีแบรนด์สองสีแบ่งหน้าที่กันชัดเจน **สีเหลือง `{colors.accent}` บอกว่า "มองตรงนี้"** จึงใช้เป็นพื้นที่ใหญ่ ส่วน **สีเขียว `{colors.primary}` บอกว่า "นี่คือ Farmart" หรือ "กดตรงนี้"** จึงใช้กับโลโก้ ปุ่ม และราคา

หน้านี้มีฟังก์ชันจริงอย่างเดียวคือค้นหาชื่อสินค้า ช่องค้นหาจึงอยู่ใน header ที่ติดขอบบนตลอด และเมื่อเริ่มพิมพ์ hero กับหมวดสินค้าจะหายไป เพื่อให้ผลลัพธ์ขึ้นมาอยู่ใต้ช่องค้นหาทันที

ภาพสินค้าเป็นภาพวาดแบบแบนชุดเดียวกันทั้งหมด วางบนพื้นสีอ่อน ทำให้หน้าดูเป็นชุดเดียวกันแม้สินค้าต่างประเภท

**Key Characteristics:**

- เหลืองเป็นพื้นที่ เขียวเป็นการกระทำ ปุ่มหลักเป็นสีเขียวเสมอ แม้วางอยู่บนพื้นเหลือง
- ไม่ใช้เงาและ gradient แยกชั้นด้วยเส้น `{colors.hairline}` หนา 1px หรือพื้น `{colors.surface-soft}`
- ตัวหนา 700-800 ใช้กับหัวข้อ ราคา และปุ่ม เนื้อความใช้ 400
- มุมโค้งตามขนาดของชิ้นงาน: ปุ่ม `{rounded.md}`, การ์ด `{rounded.lg}`, แผงใหญ่ `{rounded.xl}`
- ภาษาไทยมาก่อน: บรรทัดโปร่งพอสำหรับสระและวรรณยุกต์ และไม่ตัดบรรทัดกลางวลีใน hero

## Colors

สีหลักของแบรนด์คือเหลือง ขาว และเขียวตาม AGENTS.md การเปลี่ยนสีต้องถามเจ้าของงานก่อน ค่าสีในโค้ดอยู่ที่ `app/globals.css`

| Token | CSS variable |
|---|---|
| `{colors.primary}` | `--green` |
| `{colors.primary-dark}` | `--green-dark` |
| `{colors.accent}` | `--yellow` |
| `{colors.canvas}`, `{colors.on-primary}` | `--white` |
| `{colors.surface-soft}` | `--green-pale` |
| `{colors.hairline}` | `--line` |
| `{colors.ink}` | `--ink` |
| `{colors.muted}` | `--muted` |
| `{colors.surface-warm}` | ไม่มี ใช้เฉพาะในไฟล์ SVG |

### Brand & Accent

- **เขียวใบไม้** (`{colors.primary}` — #17663a): สีของแบรนด์และการกระทำ ใช้กับโลโก้ ปุ่มหลัก ราคา การ์ดโปรโมชัน และเส้น focus เข้มพอให้ตัวอักษรขาวอ่านได้สบาย
- **เขียวเข้ม** (`{colors.primary-dark}` — #0d4224): หัวข้อทุกระดับ และสถานะ hover ของปุ่ม ใช้แทนดำเพื่อให้ตัวอักษรอยู่ในตระกูลเดียวกับแบรนด์
- **เหลืองมะม่วง** (`{colors.accent}` — #ffd02e): สีเรียกสายตา ใช้เป็นพื้นแถบเมนู พื้น hero และขอบช่องค้นหา ห้ามใช้เป็นสีตัวอักษรบนพื้นขาวเพราะอ่านไม่ออก ใช้เป็นตัวอักษรได้เฉพาะบนพื้นเขียว

### Surface

- **ขาว** (`{colors.canvas}` — #ffffff): พื้นหน้าและพื้นการ์ด ให้สีสินค้าเป็นจุดเด่น
- **เขียวอ่อน** (`{colors.surface-soft}` — #eaf4e6): แผงหมวดสินค้า ผลลัพธ์ว่าง ตัวเลือกหมวดในช่องค้นหา และพื้นหลังภาพสินค้า ใช้แยกส่วนโดยไม่ต้องใช้เงา
- **เหลืองอ่อน** (`{colors.surface-warm}` — #fff3c4): พื้นหลังภาพสินค้าที่สลับกับเขียวอ่อน เพื่อไม่ให้ตารางสินค้าดูราบเป็นสีเดียว ไม่ใช้กับ UI อื่น

### Hairlines

- **เส้นบาง** (`{colors.hairline}` — #d5e3d0): ขอบการ์ด เส้นใต้ header และเส้นเหนือ footer อมเขียวเล็กน้อยเพื่อไม่ให้ดูเป็นเทาแข็ง

### Text

- **หมึก** (`{colors.ink}` — #1b2b20): เนื้อความและเมนู
- **รอง** (`{colors.muted}` — #56665b): ชื่อหมวด จำนวนรายการ placeholder และ footer คือข้อมูลที่ช่วยเสริมแต่ไม่ควรแย่งสายตาจากชื่อและราคา
- **บนพื้นเขียว** (`{colors.on-primary}` — #ffffff): ตัวอักษรบนปุ่มและการ์ดโปรโมชัน

### Contrast

| คู่สี | อัตราส่วน | WCAG สำหรับตัวอักษร |
|---|---|---|
| on-primary บน primary | 7.0:1 | AAA |
| primary บน canvas | 7.0:1 | AAA |
| primary-dark บน accent | 7.8:1 | AAA |
| ink บน accent | 10.1:1 | AAA |
| muted บน canvas | 6.0:1 | AA |
| accent บน primary | 4.7:1 | AA |
| accent บน canvas | 1.4:1 | ไม่ผ่าน ห้ามใช้กับตัวอักษร |

## Typography

ใช้ **Noto Sans Thai** ตระกูลเดียวทั้งหน้า โหลดผ่าน `next/font/google` ใน `app/layout.tsx` (subset `thai` และ `latin`) เพราะชื่อสินค้ามีไทยและอังกฤษอยู่บรรทัดเดียวกัน ฟอนต์เดียวทำให้น้ำหนักสองภาษาเข้ากัน

| Token | ขนาด / น้ำหนัก / line-height | ใช้กับ |
|---|---|---|
| `{typography.display-lg}` | 52px / 800 / 1.35 | หัวข้อ hero (ย่อลงได้ถึง 30px บนจอเล็ก) |
| `{typography.display-md}` | 36px / 800 / 1.1 | ตัวเลขส่วนลดบนการ์ดโปรโมชัน และราคาในหน้ารายละเอียด |
| `{typography.wordmark}` | 24px / 800 / 1.6 | ชื่อร้านใน header |
| `{typography.heading-lg}` | 32px / 800 / 1.4 | ชื่อสินค้าในหน้ารายละเอียด (ใช้ `{typography.heading-md}` บน mobile) |
| `{typography.heading-md}` | 24px / 700 / 1.4 | หัวข้อแต่ละส่วน |
| `{typography.heading-sm}` | 18px / 700 / 1.4 | ชื่อสินค้า (ใช้ `{typography.label}` บน mobile) และหัวข้อผลลัพธ์ว่าง |
| `{typography.price}` | 22px / 800 / 1.6 | ราคา |
| `{typography.body-lg}` | 18px / 400 / 1.6 | คำโปรยใน hero |
| `{typography.body-md}` | 16px / 400 / 1.6 | เนื้อความทั่วไปและช่องค้นหา |
| `{typography.label}` | 16px / 700 / 1.6 | ชื่อหมวดใน tile ป้ายบนการ์ดโปรโมชัน และชื่อสินค้าบนการ์ดใน mobile |
| `{typography.nav}` | 15px / 600 / 1.6 | เมนู |
| `{typography.button}` | 16px / 700 / 1.6 | ปุ่มและตัวเลือกหมวด |
| `{typography.caption}` | 14px / 400 / 1.6 | จำนวนในหมวดและ footer |
| `{typography.caption-sm}` | 13px / 400 / 1.6 | ชื่อหมวดบนการ์ดสินค้า |

### Principles

- **Line-height ไม่ต่ำกว่า 1.35 สำหรับข้อความไทยหลายบรรทัด** เพราะสระบน สระล่าง และวรรณยุกต์จะชนกัน `{typography.display-md}` ใช้ 1.1 ได้เพราะเป็นข้อความสั้นบรรทัดเดียว
- **ไม่บีบ letter-spacing** ตัวอักษรไทยไม่มีช่องว่างระหว่างคำ การบีบทำให้แยกคำยาก
- **คุมจุดตัดบรรทัด** ใน hero ให้ครอบแต่ละวลีด้วย `span` แบบ `inline-block` เพื่อไม่ให้ขึ้นบรรทัดใหม่กลางวลีเมื่อมีที่พอ
- **ราคาใช้ตัวเลขความกว้างเท่ากัน** (`tabular-nums`) และเป็นข้อความที่ใหญ่ที่สุดบนการ์ด เพราะเป็นสิ่งที่คนเทียบระหว่างสินค้า

### Note on Font Substitutes

Noto Sans Thai เป็นฟอนต์เปิด ไม่ต้องหาตัวแทน ถ้าโหลดไม่ได้จะใช้ `sans-serif` ของเครื่อง

## Layout

### Spacing

- `{spacing.xs}`-`{spacing.sm}`: ระยะภายในกลุ่มข้อความเดียวกัน
- `{spacing.md}`: ช่องไฟระหว่าง tile, แผงใน hero และการ์ดสินค้าบน mobile
- `{spacing.base}`: ขอบซ้ายขวาของหน้า ระยะใต้หัวข้อส่วน และขอบในของการ์ด
- `{spacing.lg}`: ช่องไฟการ์ดสินค้าตั้งแต่ 720px ขึ้นไป และขอบบนล่างของแผง
- `{spacing.control}`: ขอบข้างของปุ่มเท่านั้น
- `{spacing.xl}`: ระยะระหว่างส่วนบน mobile และขอบในของ hero บนจอใหญ่
- `{spacing.section}`: ระยะระหว่างส่วนตั้งแต่ 900px ขึ้นไป

### ใช้ในโค้ด

ห้ามใส่ตัวเลขหรือสีตรง ๆ ใน CSS ของ component ให้ใช้ตัวแปรจาก `app/globals.css`: `--space-*` สำหรับ spacing, `--radius-*` สำหรับ rounded และ `font: var(--type-*)` สำหรับ typography ข้อยกเว้นคือความหนาเส้น 1-3px และ breakpoint ใน media query ซึ่งใช้ตัวแปรไม่ได้

### Grid & Container

- เนื้อหากว้างสูงสุด 1160px จัดกลาง ส่วนพื้นแถบเมนูยืดเต็มจอ
- Hero แบ่ง 2:1 ระหว่างแบนเนอร์กับการ์ดโปรโมชัน เพื่อให้ข้อความหลักชนะเสมอ
- หมวดสินค้า 4 คอลัมน์ และตารางสินค้า 3 คอลัมน์ สินค้า 6 ชิ้นจึงลงพอดี 2 แถว
- ใช้ `minmax(0, 1fr)` กับทุกคอลัมน์ ชื่อยาวจึงไม่ดันหน้าจนเกิด horizontal overflow

### Whitespace

เว้นระยะระหว่างส่วนให้กว้างกว่าระยะภายในส่วนอย่างชัดเจน (56px เทียบกับ 12-20px) ผู้ใช้จะเห็นว่าส่วนไหนจบตรงไหนโดยไม่ต้องมีเส้นคั่น

### Corners

ชิ้นยิ่งใหญ่มุมยิ่งโค้ง: `{rounded.md}` สำหรับปุ่มและช่องค้นหา, `{rounded.lg}` สำหรับ tile การ์ด และผลลัพธ์ว่าง, `{rounded.xl}` สำหรับ hero การ์ดโปรโมชัน และแผงหมวด `{rounded.full}` ใช้เฉพาะวงกลมภาพหมวด ส่วนแถบที่ชิดขอบจอใช้ `{rounded.none}`

## Elevation

ระบบนี้เป็นแบบแบน ไม่มีเงาลอย

| ระดับ | วิธีแสดง | ใช้กับ |
|---|---|---|
| 0 | พื้น `{colors.canvas}` | พื้นหน้า |
| 1 | พื้น `{colors.surface-soft}` ไม่มีขอบ | แผงหมวด ผลลัพธ์ว่าง |
| 2 | พื้น `{colors.canvas}` กับขอบ 1px `{colors.hairline}` | tile หมวด การ์ดสินค้า |
| 3 | พื้น `{colors.canvas}` เหนือฉากหลัง `{colors.primary-dark}` 60% | dialog |
| ติดขอบบน | เส้นล่าง 1px `{colors.hairline}` | header |

เหตุผล: ภาพสินค้ามีสีสดและพื้นหลังของตัวเองอยู่แล้ว ถ้าเพิ่มเงาจะรกและแย่งความสนใจจากสินค้า

## Components

**`header`** — ติดขอบบนเสมอเพื่อให้ค้นหาได้จากทุกตำแหน่ง พื้น `{colors.canvas}` ชื่อร้าน `{colors.primary}` แบบ `{typography.wordmark}` พร้อมสัญลักษณ์ใบไม้ และเส้นล่าง `{colors.hairline}`

**`nav-bar`** — แถบเต็มความกว้างใต้ช่องค้นหา พื้น `{colors.accent}` ตัวอักษร `{colors.ink}` แบบ `{typography.nav}` แต่ละเมนูสูงอย่างน้อย 44px และขึ้นบรรทัดใหม่ได้เมื่อจอแคบ เมนูเป็น mock กดแล้วไม่มีผล

**`nav-item-active`** — หน้าปัจจุบัน ตัวอักษร `{colors.primary-dark}` กับเส้นใต้ 3px สี `{colors.primary}` ใช้ทั้งสีและเส้นเพื่อไม่ให้พึ่งสีอย่างเดียว ระบุด้วย `aria-current="page"`

**`search-bar`** — องค์ประกอบที่สำคัญที่สุดของหน้า สูง 48px พื้น `{colors.canvas}` มุม `{rounded.md}` ขอบ 2px `{colors.accent}` และเปลี่ยนเป็น `{colors.primary}` เมื่อ focus placeholder ใช้ `{colors.muted}` ปุ่ม "ล้าง" สี `{colors.primary}` แสดงเฉพาะเมื่อมีคำค้น

**`search-category`** — ส่วนซ้ายของช่องค้นหา พื้น `{colors.surface-soft}` ตัวอักษร `{colors.primary-dark}` แบบ `{typography.button}` คั่นด้วยเส้น `{colors.hairline}` เป็น mock ห้ามทำให้กรองสินค้าจริงโดยไม่ถามก่อน

**`button-primary`** — การกระทำหลักของส่วนนั้น พื้น `{colors.primary}` ตัวอักษร `{colors.on-primary}` แบบ `{typography.button}` มุม `{rounded.md}` สูง 48px ใช้ไม่เกินหนึ่งปุ่มต่อส่วน

**`button-primary-hover`** — พื้นเปลี่ยนเป็น `{colors.primary-dark}` อย่างอื่นคงเดิม ปุ่มจึงไม่ขยับ

**`button-secondary`** — ทางเลือกรองที่วางคู่กับ `button-primary` เช่น "ยกเลิก" พื้น `{colors.canvas}` ขอบ 1px และตัวอักษร `{colors.primary}` ขนาดและมุมเท่าปุ่มหลัก ต่างกันที่พื้นสีเพื่อให้เห็นชัดว่าปุ่มไหนคือการกระทำหลัก

**`button-secondary-hover`** — พื้นเปลี่ยนเป็น `{colors.surface-soft}` ตัวอักษรเป็น `{colors.primary-dark}`

**`dialog`** — ใช้เมื่อผู้ใช้ต้องอ่านหรือตัดสินใจก่อนทำต่อเท่านั้น ข้อมูลที่ไม่ต้องหยุดผู้ใช้ให้แสดงในหน้าแทน

- **หน้าตา:** พื้น `{colors.canvas}` มุม `{rounded.xl}` ขอบใน `{spacing.lg}` กว้างไม่เกิน 480px และห่างขอบจออย่างน้อย `{spacing.base}` ไม่มีเงา เพราะ `dialog-backdrop` แยกชั้นให้แล้ว
- **เนื้อหา:** หัวข้อ `{typography.heading-md}` สี `{colors.primary-dark}` บอกเรื่องหรือคำถามตรง ๆ เนื้อความ `{typography.body-md}` สี `{colors.ink}` ถ้ายาวเกินจอให้เลื่อนเฉพาะเนื้อความ หัวข้อกับปุ่มต้องเห็นเสมอ
- **ปุ่ม:** ชิดขวา ปุ่มรองมาก่อน ปุ่มหลักอยู่ท้าย มี `button-primary` ได้ปุ่มเดียว และต้องมีปุ่มที่ปิด dialog ได้เสมอ ข้อความบนปุ่มบอกสิ่งที่จะเกิดขึ้น เช่น "ล้างคำค้น" ไม่ใช่ "ตกลง"
- **พฤติกรรม:** ปิดได้ด้วยปุ่ม, Esc หรือกดพื้นหลัง ซึ่งนับเป็นการยกเลิกเสมอ focus อยู่ใน dialog ระหว่างเปิด และกลับไปที่ปุ่มเดิมเมื่อปิด หน้าด้านหลังเลื่อนไม่ได้
- **ห้าม:** เปิดเองตอนโหลดหน้า เปิดซ้อนกัน หรือใช้ทำ login, signup และตะกร้า

**`dialog-backdrop`** — ฉากหลังเต็มจอ สี `{colors.primary-dark}` ความทึบ 60% ใช้เขียวเข้มแทนดำเพื่อให้หน้าที่ถูกบังยังดูเป็น Farmart

**`hero-banner`** — พื้น `{colors.accent}` มุม `{rounded.xl}` หัวข้อ `{typography.display-lg}` สี `{colors.primary-dark}` คำโปรย `{typography.body-lg}` สี `{colors.ink}` ปุ่ม `button-primary` หนึ่งปุ่ม และภาพตะกร้าผักผลไม้พื้นโปร่งใส ไม่มีกรอบรอบภาพ

**`promo-card`** — คู่กับ hero พื้น `{colors.primary}` เพื่อให้ตัดกับแบนเนอร์เหลือง ป้ายเล็กสี `{colors.accent}` ตัวเลขส่วนลด `{typography.display-md}` สี `{colors.on-primary}` เป็นข้อความนิ่ง ไม่มีตัวนับถอยหลัง

**`category-band`** — แผงรองหมวดสินค้า พื้น `{colors.surface-soft}` มุม `{rounded.xl}` หัวข้อ `{typography.heading-md}` แยกส่วนนี้ออกจากตารางสินค้าที่อยู่บนพื้นขาว

**`category-tile`** — พื้น `{colors.canvas}` ขอบ `{colors.hairline}` มุม `{rounded.lg}` จัดกลาง มีวงกลม 88px มุม `{rounded.full}` ที่ภาพสินค้าแรกของหมวดคลุมเต็มวง ชื่อหมวด `{typography.label}` และจำนวน `{typography.caption}` สี `{colors.muted}` แสดงผลอย่างเดียว จึงไม่ทำให้ดูเหมือนปุ่ม

**`product-card`** — พื้น `{colors.canvas}` ขอบ `{colors.hairline}` มุม `{rounded.lg}` ภาพสัดส่วน 4:3 เต็มความกว้างด้านบน ตามด้วยหมวด `{typography.caption-sm}` ชื่อ `{typography.heading-sm}` และราคา `{typography.price}` สี `{colors.primary}` ราคาชิดล่างเสมอเพื่อให้ตรงกันทั้งแถวแม้ชื่อยาวไม่เท่ากัน ห้ามเพิ่มปุ่มหยิบใส่ตะกร้า กดได้ทั้งการ์ดเพื่อไปหน้ารายละเอียด โดยลิงก์อยู่ที่ชื่อสินค้า และชื่อมีเส้นใต้เมื่อ hover

**`breadcrumb`** — บอกตำแหน่งและพากลับหน้าหลักจากหน้ารายละเอียด ตัวอักษร `{typography.caption}` สี `{colors.muted}` ลิงก์สี `{colors.primary}` มีเส้นใต้และสูง 44px หน้าปัจจุบันไม่เป็นลิงก์และใช้ `aria-current="page"`

**`product-detail`** — ภาพ 4:3 มุม `{rounded.xl}` คู่กับข้อมูลสินค้า เรียงเป็นหมวด `{typography.caption}`, ชื่อ `{typography.heading-lg}`, ราคา `{typography.display-md}` สี `{colors.primary}`, คำอธิบาย `{typography.body-lg}` และตารางข้อมูลที่คั่นด้วยเส้น `{colors.hairline}` ตั้งแต่ 720px ขึ้นไปวางสองคอลัมน์เท่ากัน ต่ำกว่านั้นภาพอยู่บน ไม่มีปุ่มซื้อเพราะอยู่นอกขอบเขต

**`empty-state`** — แสดงเมื่อไม่พบสินค้า พื้น `{colors.surface-soft}` มุม `{rounded.lg}` จัดกลาง บอกคำที่ค้น แนะนำวิธีแก้ และมี `button-primary` สำหรับกลับไปดูสินค้าทั้งหมด จึงไม่มีทางตัน

**`footer`** — ข้อความบรรทัดเดียว `{typography.caption}` สี `{colors.muted}` เส้นบน `{colors.hairline}` บอกว่าเป็นหน้าต้นแบบและข้อมูลจำลอง

## Responsive Behavior

| Name | Width | Key Changes |
|---|---|---|
| Mobile | < 720px | โลโก้อยู่เหนือช่องค้นหา; hero เรียงแนวตั้ง; หมวดและสินค้า 2 คอลัมน์; ขอบในการ์ด 12px |
| Tablet | 720-899px | Hero แบ่ง 2:1; หมวด 4 คอลัมน์; สินค้า 3 คอลัมน์ |
| Desktop | ≥ 900px | โลโก้กับช่องค้นหาอยู่แถวเดียวกัน; ระยะระหว่างส่วน 56px |
| Wide | > 1160px | เนื้อหาหยุดที่ 1160px ส่วนพื้นแถบเมนูยืดเต็มจอ |

ตรวจแล้วที่ 320, 375, 390, 768 และ 1440px ไม่มี horizontal overflow

### Touch Targets

- ปุ่ม เมนู และส่วนต่าง ๆ ของช่องค้นหาสูงอย่างน้อย 44px
- ช่องค้นหาและปุ่มใน hero สูง 48px

### Collapsing Strategy

- เมนูขึ้นบรรทัดใหม่แทนการซ่อนใน hamburger เพราะมีเพียง 4 รายการ
- ปุ่มใน dialog แบ่งความกว้างเท่ากันเมื่อจอแคบกว่า 720px เพื่อให้กดง่ายด้วยนิ้วโป้ง
- ตารางลดจำนวนคอลัมน์ ไม่เลื่อนแนวนอนและไม่ใช้ carousel
- หัวข้อ hero ย่อตามความกว้างจอด้วย `clamp(30px, 4.6vw, 52px)`
- ห้ามซ่อนปัญหา overflow ด้วย `overflow-x: hidden` ที่ระดับหน้า ให้แก้ที่ต้นเหตุ

## Known Gaps

- **Dialog:** ยังไม่มีจุดใช้งานในหน้าหลัก มีตัวอย่างเฉพาะที่ `/design`
- **ขอบช่องค้นหา:** สีเหลืองบนพื้นขาวมีคอนทราสต์ต่ำกว่า 3:1 ในสถานะปกติ ควรพิจารณาใช้ขอบเขียว
- **Focus ในช่องค้นหา:** เส้น focus ของตัวเลือกหมวดและปุ่ม "ล้าง" ถูกตัดบางส่วน เพราะช่องค้นหาตั้ง `overflow: hidden`
- **Hover:** ยังไม่มีสำหรับตัวเลือกหมวดและปุ่ม "ล้าง"
- **ยังไม่ได้กำหนด:** motion, สถานะ disabled/loading/error และ dark mode (หน้านี้มีโหมดสว่างเท่านั้น)
- **เนื้อหา:** สินค้า ราคา และโปรโมชันเป็นข้อมูลจำลอง ภาพวาดเป็นภาพชั่วคราว ยังไม่มีแนวทางสำหรับภาพถ่ายจริง
- **นอกขอบเขตโครงการ:** login, signup, ตะกร้า, ชำระเงิน, carousel และ countdown จึงไม่มี component เหล่านี้โดยตั้งใจ
