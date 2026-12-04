import {databaseSleep} from "@/helpers/sleep";

export type Product = {
  id: number
  name: string
  catalogNumber: string
  price: number
  availability: string
};

const catalog: Omit<Product, "id">[] = [
  {name: "ピリ辛ポテト", catalogNumber: "SNK-1001", price: 200, availability: "セール中"},
  {name: "岩塩せんべい", catalogNumber: "SNK-1002", price: 400, availability: "終売"},
  {name: "フルーツゼリー", catalogNumber: "SNK-1003", price: 300, availability: "セール中"},
  {name: "チョコバケツ", catalogNumber: "SNK-1004", price: 1000, availability: "セール中"},
  {name: "しあわせビスケット", catalogNumber: "SNK-1005", price: 600, availability: "セール中"},
]

const products: Product[] = Array.from({length: 15}, (_, index) => {
  const item = catalog[index % catalog.length]
  return {
    id: index + 1,
    name: item.name,
    catalogNumber: `${item.catalogNumber}-${String(index + 1).padStart(2, "0")}`,
    price: item.price,
    availability: item.availability,
  }
})

export async function allProducts(): Promise<Product[]> {
  await databaseSleep()
  return products
}
