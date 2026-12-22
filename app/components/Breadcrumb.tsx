import Link from "next/link";
import styles from "./Breadcrumb.module.css";

type Props = { category: string; current: string };

export default function Breadcrumb({ category, current }: Props) {
  return (
    <nav aria-label="ตำแหน่งของหน้านี้">
      <ol className={styles.list}>
        <li>
          <Link href="/">หน้าหลัก</Link>
        </li>
        <li>{category}</li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
