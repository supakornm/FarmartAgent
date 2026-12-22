export type MockProduct = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
};

export const products: MockProduct[] = [
  { id: 1, name: "มะม่วงน้ำดอกไม้ Mango", category: "ผลไม้", price: 89, image: "/products/mango.svg" },
  { id: 2, name: "กล้วยหอม Banana", category: "ผลไม้", price: 45, image: "/products/banana.svg" },
  { id: 3, name: "แครอท Carrot", category: "ผัก", price: 35, image: "/products/carrot.svg" },
  { id: 4, name: "มะเขือเทศ Tomato", category: "ผัก", price: 40, image: "/products/tomato.svg" },
  { id: 5, name: "ข้าวหอมมะลิ Jasmine Rice", category: "ข้าวและธัญพืช", price: 189, image: "/products/rice.svg" },
  { id: 6, name: "ไข่ไก่ Eggs", category: "ไข่และนม", price: 79, image: "/products/eggs.svg" },
];

/** Partial, case-insensitive match on the product name only. */
export function searchProducts(query: string): MockProduct[] {
  const term = query.trim().toLowerCase();
  return products.filter((product) => product.name.toLowerCase().includes(term));
}
