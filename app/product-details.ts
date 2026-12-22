/** Mock detail copy, keyed by product id. Kept apart so the home page does not load it. */
export type MockProductDetail = {
  unit: string;
  description: string;
  origin: string;
  choosing: string;
  storage: string;
};

export const productDetails: Record<number, MockProductDetail> = {
  1: {
    unit: "1 กก.",
    description: "มะม่วงสุกเนื้อเนียน รสหวาน กินสดหรือคู่กับข้าวเหนียวมูน",
    origin: "ฉะเชิงเทรา",
    choosing: "ผิวตึง สีเหลืองสม่ำเสมอ มีกลิ่นหอมที่ขั้ว",
    storage: "ถ้ายังไม่สุกให้วางนอกตู้เย็น เมื่อสุกแล้วจึงแช่เย็น",
  },
  2: {
    unit: "1 หวี",
    description: "กล้วยหอมผลใหญ่ เนื้อนุ่ม กินง่ายเป็นมื้อเช้าหรือของว่าง",
    origin: "ปทุมธานี",
    choosing: "ถ้าจะเก็บหลายวัน ให้เลือกหวีที่ปลายยังเขียว",
    storage: "แขวนหรือวางในที่ร่ม ไม่ต้องแช่เย็นจนกว่าจะสุก",
  },
  3: {
    unit: "500 กรัม",
    description: "แครอทเนื้อกรอบ รสหวานอ่อน ใช้ได้ทั้งผัด ต้ม และสลัด",
    origin: "เชียงใหม่",
    choosing: "หัวแข็ง ผิวเรียบ ไม่มีรอยแตก",
    storage: "ตัดใบออก ใส่ถุงแล้วแช่ช่องผัก",
  },
  4: {
    unit: "500 กรัม",
    description: "มะเขือเทศผลแน่น เนื้อฉ่ำ เปรี้ยวอมหวาน เหมาะกับสลัดและซอส",
    origin: "นครราชสีมา",
    choosing: "สีสม่ำเสมอ จับแล้วแน่นแต่ไม่แข็ง",
    storage: "วางนอกตู้เย็นให้พ้นแดด ถ้าสุกจัดให้แช่เย็น",
  },
  5: {
    unit: "5 กก.",
    description: "ข้าวหอมมะลิเม็ดเรียวยาว หุงแล้วนุ่มและมีกลิ่นหอม",
    origin: "สุรินทร์",
    choosing: "เม็ดเต็ม แตกหักน้อย ไม่มีกลิ่นอับ",
    storage: "เก็บในภาชนะปิดสนิท ให้พ้นความชื้น",
  },
  6: {
    unit: "10 ฟอง",
    description: "ไข่ไก่สดสำหรับทุกวัน ใช้ได้ทั้งต้ม ทอด และทำขนม",
    origin: "นครนายก",
    choosing: "เปลือกสะอาด ไม่มีรอยร้าว",
    storage: "แช่ตู้เย็นโดยหันด้านแหลมลง",
  },
};
