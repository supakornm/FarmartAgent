import Image from "next/image";
import type { MockProductDetail } from "../product-details";
import type { MockProduct } from "../products";
import styles from "./ProductDetail.module.css";

type Props = { product: MockProduct; detail: MockProductDetail };

export default function ProductDetail({ product, detail }: Props) {
  const facts = [
    ["แหล่งที่มา", detail.origin],
    ["วิธีเลือก", detail.choosing],
    ["วิธีเก็บ", detail.storage],
  ];

  return (
    <article className={styles.detail}>
      <Image
        className={styles.image}
        src={product.image}
        alt={product.name}
        width={400}
        height={300}
        loading="eager"
      />
      <div>
        <p className={styles.category}>{product.category}</p>
        <h1 className={styles.name}>{product.name}</h1>
        <p className={styles.price}>
          ฿{product.price.toLocaleString("en-US")} <span>/ {detail.unit}</span>
        </p>
        <p className={styles.description}>{detail.description}</p>
        <dl className={styles.facts}>
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
