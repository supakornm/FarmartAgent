import Image from "next/image";
import type { MockProduct } from "../products";
import styles from "./ProductGrid.module.css";

export default function ProductGrid({ products }: { products: MockProduct[] }) {
  return (
    <ul className={styles.grid}>
      {products.map((product) => (
        <li key={product.id} className={styles.card}>
          <Image src={product.image} alt={product.name} width={400} height={300} />
          <div className={styles.info}>
            <p className={styles.category}>{product.category}</p>
            <h3>{product.name}</h3>
            <p className={styles.price}>฿{product.price.toLocaleString("en-US")}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
