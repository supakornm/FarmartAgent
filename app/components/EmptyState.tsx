import Button from "./Button";
import styles from "./EmptyState.module.css";

type Props = { query: string; onClear: () => void };

export default function EmptyState({ query, onClear }: Props) {
  return (
    <div className={styles.empty}>
      <h3>ไม่พบสินค้าที่ตรงกับ “{query}”</h3>
      <p>ลองพิมพ์ชื่อให้สั้นลง หรือล้างคำค้นเพื่อดูสินค้าทั้งหมด</p>
      <Button onClick={onClear}>แสดงสินค้าทั้งหมด</Button>
    </div>
  );
}
