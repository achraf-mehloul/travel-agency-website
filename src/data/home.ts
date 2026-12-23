import bgEgypt from "@/assets/bg-egypt.jpg.asset.json";
import bgIndonesia from "@/assets/bg-indonesia.jpg.asset.json";
import bgMaldives from "@/assets/bg-maldives.jpg.asset.json";
import bgTurkey from "@/assets/bg-turkey.jpg.asset.json";
import cardBali from "@/assets/card-bali.jpg.asset.json";
import cardDubai from "@/assets/card-dubai.jpg.asset.json";
import cardIstanbul from "@/assets/card-istanbul.jpg.asset.json";
import cardThailand from "@/assets/card-thailand.jpg.asset.json";

export type Destination = {
  name: string;
  description: string;
  image: string;
  priceFrom: number;
};

export type Place = {
  title: string;
  image: string;
  rating: number;
  priceFrom: number;
};

export const destinations: Destination[] = [
  {
    name: "Indonesia",
    description:
      "As the largest archipelagic country in the world, Indonesia is blessed with many different peoples, cultures, traditions, foods, landscapes and more than 17,000 islands melted beautifully into one.",
    image: bgIndonesia.url,
    priceFrom: 245000,
  },
  {
    name: "Turkey",
    description:
      "Where two continents meet: float over the valleys of Cappadocia, wander the bazaars of Istanbul and relax on the turquoise coast, all within a short flight from Algiers.",
    image: bgTurkey.url,
    priceFrom: 98000,
  },
  {
    name: "Maldives",
    description:
      "Crystal lagoons, overwater villas and endless white sand. The Maldives is the ultimate escape for honeymoons, family holidays and anyone who needs to slow down.",
    image: bgMaldives.url,
    priceFrom: 385000,
  },
  {
    name: "Egypt",
    description:
      "Stand before the pyramids of Giza, cruise the Nile at sunset and dive the Red Sea. Five thousand years of history are waiting to be explored.",
    image: bgEgypt.url,
    priceFrom: 112000,
  },
];

export const places: Place[] = [
  { title: "Buddha Temple, Thailand", image: cardThailand.url, rating: 4, priceFrom: 189000 },
  { title: "Broken Beach, Bali", image: cardBali.url, rating: 5, priceFrom: 245000 },
  { title: "Blue Mosque, Istanbul", image: cardIstanbul.url, rating: 5, priceFrom: 98000 },
  { title: "Burj Khalifa, Dubai", image: cardDubai.url, rating: 4, priceFrom: 135000 },
];
