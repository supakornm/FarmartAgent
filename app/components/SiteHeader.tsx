import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./SiteHeader.module.css";

const mockMenu = ["สินค้าทั้งหมด", "โปรโมชัน", "เกี่ยวกับเรา"];

type Props = {
  /** Marks the home link as the current page. */
  isHome?: boolean;
  /** Search box. Only the home page has one. */
  children?: ReactNode;
};

export default function SiteHeader({ isHome = false, children }: Props) {
  return (
    <header className={styles.header}>
      <div className={styles.topbar}>
        <p className={styles.logo}>
          <span aria-hidden="true">🌿</span>Farmart
        </p>
        {children}
      </div>
      <nav className={styles.navBar} aria-label="เมนูหลัก">
        <div className={styles.navInner}>
          <Link href="/" prefetch={false} aria-current={isHome ? "page" : undefined}>
            หน้าหลัก
          </Link>
          {/* Mock items: these pages do not exist in the prototype. */}
          {mockMenu.map((item) => (
            <button key={item} type="button">
              {item}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
