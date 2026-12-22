import type { Metadata } from "next";
import Button from "../components/Button";
import Breadcrumb from "../components/Breadcrumb";
import CategoryList from "../components/CategoryList";
import Hero from "../components/Hero";
import ProductDetail from "../components/ProductDetail";
import ProductGrid from "../components/ProductGrid";
import SiteHeader from "../components/SiteHeader";
import { productDetails } from "../product-details";
import { products } from "../products";
import { DialogDemo, EmptyStateDemo } from "./Demos";
import styles from "./design.module.css";
import { readDesignTokens } from "./tokens";

export const metadata: Metadata = {
  title: "Design system | Farmart",
  description: "สี ตัวอักษร และ component ของ Farmart",
  robots: { index: false },
};

const contents = [
  ["colors", "สี"],
  ["typography", "ตัวอักษร"],
  ["shape", "มุมและระยะ"],
  ["button", "Button"],
  ["dialog", "Dialog"],
  ["page-parts", "ส่วนของหน้า"],
  ["component-tokens", "Component tokens"],
];

export default function DesignPage() {
  const tokens = readDesignTokens();

  return (
    <main className={styles.page}>
      <header>
        <h1>Farmart design system</h1>
        <p>ค่าทั้งหมดในหน้านี้อ่านจาก DESIGN.md ส่วนตัวอย่างใช้ component เดียวกับหน้าจริง</p>
        <nav aria-label="สารบัญ" className={styles.contents}>
          {contents.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <section id="colors">
        <h2>สี</h2>
        <ul className={styles.swatches}>
          {Object.entries(tokens.colors).map(([name, value]) => (
            <li key={name}>
              <span className={styles.swatch} style={{ background: value }} />
              <strong>{name}</strong>
              <code>{value}</code>
            </li>
          ))}
        </ul>
      </section>

      <section id="typography">
        <h2>ตัวอักษร</h2>
        <ul className={styles.type}>
          {Object.entries(tokens.typography).map(([name, style]) => (
            <li key={name}>
              <p
                style={{
                  fontSize: style.fontSize,
                  fontWeight: style.fontWeight,
                  lineHeight: style.lineHeight,
                }}
              >
                ผักสดจากฟาร์ม Fresh ฿89
              </p>
              <span className={styles.note}>
                <strong>{name}</strong> {style.fontSize} / {style.fontWeight} / {style.lineHeight}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="shape">
        <h2>มุมและระยะ</h2>
        <h3>มุมโค้ง</h3>
        <ul className={styles.samples}>
          {Object.entries(tokens.rounded).map(([name, value]) => (
            <li key={name}>
              <span className={styles.corner} style={{ borderRadius: value }} />
              <strong>{name}</strong>
              <code>{value}</code>
            </li>
          ))}
        </ul>
        <h3>ระยะห่าง</h3>
        <ul className={styles.samples}>
          {Object.entries(tokens.spacing).map(([name, value]) => (
            <li key={name}>
              <span className={styles.space} style={{ width: value }} />
              <strong>{name}</strong>
              <code>{value}</code>
            </li>
          ))}
        </ul>
      </section>

      <section id="button">
        <h2>Button</h2>
        <p>ใช้ปุ่มหลักได้หนึ่งปุ่มต่อส่วน ปุ่มรองใช้กับทางเลือกที่วางคู่กัน</p>
        <div className={styles.row}>
          <Button>ปุ่มหลัก</Button>
          <Button variant="secondary">ปุ่มรอง</Button>
        </div>
      </section>

      <section id="dialog">
        <h2>Dialog</h2>
        <p>ใช้เมื่อผู้ใช้ต้องอ่านหรือตัดสินใจก่อนทำต่อเท่านั้น</p>
        <DialogDemo />
        <ul className={styles.rules}>
          <li>ปิดได้ด้วยปุ่ม, Esc หรือกดพื้นหลัง ซึ่งนับเป็นการยกเลิกเสมอ</li>
          <li>ปุ่มรองมาก่อน ปุ่มหลักอยู่ท้าย และข้อความบนปุ่มบอกสิ่งที่จะเกิดขึ้น</li>
          <li>เนื้อหายาวให้เลื่อนเฉพาะเนื้อความ หัวข้อกับปุ่มต้องเห็นเสมอ</li>
          <li>ห้ามเปิดเองตอนโหลดหน้า และห้ามเปิดซ้อนกัน</li>
        </ul>
      </section>

      <section id="page-parts">
        <h2>ส่วนของหน้า</h2>
        <p>ตัวอย่างสำหรับดูอย่างเดียว กดไม่ได้</p>
        <h3>Header</h3>
        <div inert>
          <SiteHeader />
        </div>
        <h3>Hero และการ์ดโปรโมชัน</h3>
        <div inert>
          <Hero />
        </div>
        <h3>หมวดสินค้า</h3>
        <div inert>
          <CategoryList />
        </div>
        <h3>การ์ดสินค้า</h3>
        <div inert>
          <ProductGrid products={products.slice(0, 3)} />
        </div>
        <h3>Breadcrumb และรายละเอียดสินค้า</h3>
        <div inert>
          <Breadcrumb category={products[0].category} current={products[0].name} />
          <ProductDetail product={products[0]} detail={productDetails[products[0].id]} />
        </div>
        <h3>ผลลัพธ์ว่าง</h3>
        <div inert>
          <EmptyStateDemo />
        </div>
      </section>

      <section id="component-tokens">
        <h2>Component tokens</h2>
        <dl className={styles.specs}>
          {Object.entries(tokens.components).map(([name, props]) => (
            <div key={name}>
              <dt>{name}</dt>
              {Object.entries(props).map(([prop, value]) => (
                <dd key={prop}>
                  {prop}: <code>{value.replace(/[{}]/g, "")}</code>
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
