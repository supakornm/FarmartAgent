import Image from "next/image";
import { products } from "../products";
import styles from "./CategoryList.module.css";

/** One tile per category, using the first product in that category as its icon. */
const categories = [...new Set(products.map((product) => product.category))].map(
  (category) => {
    const items = products.filter((product) => product.category === category);
    return { name: category, count: items.length, icon: items[0].image };
  },
);

export default function CategoryList() {
  return (
    <section className={styles.band} aria-labelledby="categories-heading">
      <h2 id="categories-heading">หมวดสินค้า</h2>
      <ul className={styles.list}>
        {categories.map((category) => (
          <li key={category.name} className={styles.tile}>
            <span className={styles.icon}>
              <Image src={category.icon} alt="" width={400} height={300} />
            </span>
            <strong>{category.name}</strong>
            <span className={styles.count}>{category.count} รายการ</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
