export type Destination = {
  name: string;
  description: string;
  /** Full-screen background shown when this destination is selected. */
  image: string;
  /** Looping background video, stored locally in /public/videos. */
  video: string;
  place: { title: string; image: string; rating: number };
};

export const destinations: Destination[] = [
  {
    name: "Indonesia",
    description:
      "As the largest archipelagic country in the world, Indonesia is blessed with many different peoples, cultures, traditions, foods, landscapes and more than 17,000 islands melted beautifully into one.",
    image: "/images/bg-indonesia.jpg",
    video: "/videos/indonesia.mp4",
    place: { title: "Broken Beach, Bali", image: "/images/card-bali.jpg", rating: 5 },
  },
  {
    name: "Turkey",
    description:
      "Where two continents meet: float over the valleys of Cappadocia, wander the bazaars of Istanbul and relax on the turquoise coast, all within a short flight from Algiers.",
    image: "/images/bg-turkey.jpg",
    video: "/videos/turkey.mp4",
    place: { title: "Blue Mosque, Istanbul", image: "/images/card-istanbul.jpg", rating: 5 },
  },
  {
    name: "Maldives",
    description:
      "Crystal lagoons, overwater villas and endless white sand. The Maldives is the ultimate escape for honeymoons, family holidays and anyone who needs to slow down.",
    image: "/images/bg-maldives.jpg",
    video: "/videos/maldives.mp4",
    place: { title: "Overwater Villas, Malé Atoll", image: "/images/card-maldives.jpg", rating: 5 },
  },
  {
    name: "Egypt",
    description:
      "Stand before the pyramids of Giza, cruise the Nile at sunset and dive the Red Sea. Five thousand years of history are waiting to be explored.",
    image: "/images/bg-egypt.jpg",
    video: "/videos/egypt.mp4",
    place: { title: "Pyramids of Giza, Cairo", image: "/images/card-egypt.jpg", rating: 4 },
  },
  {
    name: "Thailand",
    description:
      "Golden temples, floating markets and limestone islands rising from emerald water. Thailand mixes lively cities with some of the most relaxing beaches in Asia.",
    image: "/images/bg-thailand.jpg",
    video: "/videos/thailand.mp4",
    place: { title: "Buddha Temple, Thailand", image: "/images/card-thailand.jpg", rating: 4 },
  },
  {
    name: "Dubai",
    description:
      "A city of record-breaking towers, desert safaris and world-class shopping. Dubai is a favourite for family holidays and quick city breaks alike.",
    image: "/images/bg-uae.jpg",
    video: "/videos/dubai.mp4",
    place: { title: "Burj Khalifa, Dubai", image: "/images/card-dubai.jpg", rating: 4 },
  },
];
