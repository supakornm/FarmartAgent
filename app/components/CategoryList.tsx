import { products } from "../products";
import styles from "./CategoryList.module.css";

const categories = [...new Set(products.map((product) => product.category))];

export default function CategoryList() {
  return (
    <section aria-labelledby="categories-heading">
      <h2 id="categories-heading">หมวดสินค้า</h2>
      <ul className={styles.list}>
        {categories.map((category) => (
          <li key={category}>
            <strong>{category}</strong>
            <span>
              {products.filter((product) => product.category === category).length} รายการ
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
