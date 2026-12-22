"use client";

import { useRef, useState } from "react";
import { products, searchProducts } from "../products";
import CategoryList from "./CategoryList";
import EmptyState from "./EmptyState";
import Hero from "./Hero";
import ProductGrid from "./ProductGrid";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import styles from "./Storefront.module.css";

export default function Storefront() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const term = query.trim();
  const isSearching = term !== "";
  const results = searchProducts(query);

  function clearSearch() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <>
      <SiteHeader isHome>
        <form
          role="search"
          className={styles.search}
          onSubmit={(event) => event.preventDefault()}
        >
          {/* Mock selector: shown for layout only, it does not filter yet. */}
          <button type="button" className={styles.catSelect}>
            ทุกหมวดหมู่ ▾
          </button>
          <input
            ref={inputRef}
            type="text"
            enterKeyHint="search"
            autoComplete="off"
            aria-label="ค้นหาชื่อสินค้า"
            placeholder="ค้นหาชื่อสินค้า เช่น มะม่วง"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query !== "" && (
            <button
              type="button"
              className={styles.clear}
              aria-label="ล้างคำค้นหา"
              onClick={clearSearch}
            >
              ล้าง
            </button>
          )}
        </form>
      </SiteHeader>

      <main className={styles.main}>
        {/* Hidden while searching so results sit right below the search box. */}
        {!isSearching && (
          <>
            <Hero />
            <CategoryList />
          </>
        )}

        <section aria-labelledby="products-heading">
          <div className={styles.productsHead}>
            <h2 id="products-heading">
              {isSearching ? `ผลการค้นหา “${term}”` : "สินค้าทั้งหมด"}
            </h2>
            <p role="status">
              {isSearching
                ? `พบ ${results.length} จาก ${products.length} รายการ`
                : `${results.length} รายการ`}
            </p>
          </div>
          {results.length > 0 ? (
            <ProductGrid products={results} />
          ) : (
            <EmptyState query={term} onClear={clearSearch} />
          )}
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
