"use client";

import { useState } from "react";
import Button from "../components/Button";
import Dialog from "../components/Dialog";
import EmptyState from "../components/EmptyState";
import styles from "./design.module.css";

type DemoName = "confirm" | "info" | "long";

export function DialogDemo() {
  const [open, setOpen] = useState<DemoName | null>(null);
  const [result, setResult] = useState("ยังไม่ได้เลือก");

  const close = () => setOpen(null);
  const finish = (message: string) => {
    setResult(message);
    close();
  };

  return (
    <>
      <div className={styles.row}>
        <Button onClick={() => setOpen("confirm")}>เปิดแบบยืนยัน</Button>
        <Button variant="secondary" onClick={() => setOpen("info")}>
          เปิดแบบแจ้งข้อมูล
        </Button>
        <Button variant="secondary" onClick={() => setOpen("long")}>
          เปิดแบบเนื้อหายาว
        </Button>
      </div>
      <p role="status" className={styles.note}>
        ผลล่าสุดของแบบยืนยัน: {result}
      </p>

      <Dialog
        open={open === "confirm"}
        onClose={close}
        title="ล้างคำค้นนี้?"
        actions={
          <>
            <Button variant="secondary" onClick={() => finish("เก็บคำค้นไว้")}>
              เก็บไว้
            </Button>
            <Button onClick={() => finish("ล้างคำค้นแล้ว")}>ล้างคำค้น</Button>
          </>
        }
      >
        <p>สินค้าทั้งหมด 6 รายการจะกลับมาแสดงอีกครั้ง</p>
      </Dialog>

      <Dialog
        open={open === "info"}
        onClose={close}
        title="ข้อมูลในหน้านี้เป็นข้อมูลจำลอง"
        actions={<Button onClick={close}>รับทราบ</Button>}
      >
        <p>สินค้า ราคา และโปรโมชันใช้สำหรับดูต้นแบบเท่านั้น ยังสั่งซื้อไม่ได้</p>
      </Dialog>

      <Dialog
        open={open === "long"}
        onClose={close}
        title="วิธีเลือกผักและผลไม้"
        actions={<Button onClick={close}>ปิด</Button>}
      >
        <div className={styles.longText}>
          {[
            "มะม่วง: เลือกผลที่ผิวตึง ขั้วยังสด และมีกลิ่นหอมอ่อน ๆ",
            "กล้วยหอม: ถ้าจะเก็บหลายวัน ให้เลือกหวีที่ปลายยังเขียว",
            "แครอท: เลือกหัวที่แข็ง ผิวเรียบ และไม่มีรอยแตก",
            "มะเขือเทศ: เลือกผลที่สีสม่ำเสมอ จับแล้วแน่นแต่ไม่แข็ง",
            "ข้าวหอมมะลิ: เก็บในภาชนะปิดสนิท และวางให้พ้นความชื้น",
            "ไข่ไก่: เลือกฟองที่เปลือกไม่ร้าว และเก็บในตู้เย็น",
          ].map((tip) => (
            <p key={tip}>{tip} ล้างให้สะอาดก่อนใช้ แยกของสดออกจากของที่พร้อมกิน และใช้ของที่ซื้อมาก่อนให้หมดก่อน</p>
          ))}
        </div>
      </Dialog>
    </>
  );
}

export function EmptyStateDemo() {
  return <EmptyState query="ทุเรียน" onClear={() => {}} />;
}
