import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "../../components/Breadcrumb";
import ProductDetail from "../../components/ProductDetail";
import ProductGrid from "../../components/ProductGrid";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import { productDetails } from "../../product-details";
import { products } from "../../products";
import styles from "./page.module.css";

type Props = PageProps<"/products/[id]">;

export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

async function findProduct(params: Props["params"]) {
  const { id } = await params;
  return products.find((product) => String(product.id) === id) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await findProduct(params);
  return {
    title: `${product.name} | Farmart`,
    description: productDetails[product.id].description,
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await findProduct(params);
  const others = products.filter((other) => other.id !== product.id);
  // Same category first, then fill up with the rest.
  const related = [
    ...others.filter((other) => other.category === product.category),
    ...others.filter((other) => other.category !== product.category),
  ].slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main className={styles.main}>
        <div>
          <Breadcrumb category={product.category} current={product.name} />
          <ProductDetail product={product} detail={productDetails[product.id]} />
        </div>
        <section className={styles.related} aria-labelledby="related-heading">
          <h2 id="related-heading">สินค้าอื่นในร้าน</h2>
          <ProductGrid products={related} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
