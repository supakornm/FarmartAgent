import Image from "next/image";
import Button from "./Button";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.wrap}>
      <div className={styles.banner}>
        <div className={styles.copy}>
          <h1>
            <span>ของสดจากฟาร์ม</span> <span>ถึงครัวคุณ</span>
          </h1>
          <p>
            <span>ผักและผลไม้ตามฤดูกาล</span> <span>ลดสูงสุด 20% ในสัปดาห์นี้</span>
          </p>
          {/* Mock button: intentionally does nothing. */}
          <Button>ดูโปรโมชัน</Button>
        </div>
        <div className={styles.art} aria-hidden="true">
          <Image src="/products/hero.svg" alt="" width={800} height={600} priority />
        </div>
      </div>
      <aside className={styles.promo} aria-label="โปรโมชันพิเศษ">
        <p className={styles.promoTag}>โปรโมชันพิเศษ</p>
        <p className={styles.promoBig}>ลด 20%</p>
        <p>สำหรับผักและผลไม้ทุกชนิด</p>
      </aside>
    </section>
  );
}
