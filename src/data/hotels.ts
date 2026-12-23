export type Hotel = {
  name: string;
  city: string;
  image: string;
  stars: number;
  perks: string[];
  pricePerNight: number;
};

export const hotels: Hotel[] = [
  { name: "Bosphorus Terrace Hotel", city: "Istanbul, Turkey", image: "/images/hotel-istanbul.jpg", stars: 4, perks: ["Breakfast included", "Old city view"], pricePerNight: 18500 },
  { name: "Marina Skyline Hotel", city: "Dubai, UAE", image: "/images/hotel-dubai.jpg", stars: 5, perks: ["Breakfast included", "Airport transfer"], pricePerNight: 34000 },
  { name: "El Bahia Bay Resort", city: "Algiers, Algeria", image: "/images/hotel-algiers.jpg", stars: 4, perks: ["Sea view", "Swimming pool"], pricePerNight: 21000 },
  { name: "Lagoon Pearl Villas", city: "Malé Atoll, Maldives", image: "/images/hotel-maldives.jpg", stars: 5, perks: ["All inclusive", "Private deck"], pricePerNight: 72000 },
];
