import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <h1>
          <span>ของสดจากฟาร์ม</span> <span>ถึงครัวคุณ</span>
        </h1>
        <p>
          <span>ผักและผลไม้ตามฤดูกาล</span> <span>ลดสูงสุด 20% ในสัปดาห์นี้</span>
        </p>
        {/* Mock button: intentionally does nothing. */}
        <button type="button">ดูโปรโมชัน</button>
      </div>
      <div className={styles.art} aria-hidden="true">
        {["mango", "tomato", "carrot", "banana"].map((name) => (
          <Image
            key={name}
            src={`/products/${name}.svg`}
            alt=""
            width={400}
            height={300}
            loading="eager"
          />
        ))}
      </div>
    </section>
  );
}
