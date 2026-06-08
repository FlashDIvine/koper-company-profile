import { Product } from "@/types";

export interface MenuProduct extends Product {
  isBestSeller?: boolean;
}

export const products: MenuProduct[] = [
  {
    id: "es-kopi-susu-koper",
    name: "Es Kopi Susu KOPER",
    description: "Kopi susu dengan rasa manis yang pas khas KOPER.",
    price: 15000,
    formattedPrice: "Rp 15.000",
    image: "/products/es-kopi-susu.png",
    isBestSeller: true
  },
  {
    id: "kopi-hitam-original",
    name: "Kopi Hitam Original",
    description: "Kopi hitam murni dari biji kopi pilihan dengan rasa yang kuat.",
    price: 12000,
    formattedPrice: "Rp 12.000",
    image: "/products/kopi-hitam.png"
  },
  {
    id: "kopi-susu-gula-aren",
    name: "Kopi Susu Gula Aren",
    description: "Es kopi susu manis gula aren yang legendaris.",
    price: 20000,
    formattedPrice: "Rp 20.000",
    image: "/products/kopi-susu-gula-aren.png"
  }
];
