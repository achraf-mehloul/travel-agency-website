export type Trip = {
  operator: string;
  date: string;
  from: { time: string; place: string };
  to: { time: string; place: string };
  duration: string;
  note: string;
  price: number;
};

export const flights: Trip[] = [
  { operator: "Air Algérie", date: "Sat, 16 Jan 2027", from: { time: "08:45", place: "Algiers (ALG)" }, to: { time: "14:10", place: "Istanbul (IST)" }, duration: "3h 25m", note: "Non-stop", price: 62000 },
  { operator: "Turkish Airlines", date: "Sat, 16 Jan 2027", from: { time: "15:20", place: "Algiers (ALG)" }, to: { time: "20:45", place: "Istanbul (IST)" }, duration: "3h 25m", note: "Non-stop", price: 68500 },
  { operator: "Air Algérie", date: "Sun, 17 Jan 2027", from: { time: "07:10", place: "Algiers (ALG)" }, to: { time: "09:25", place: "Paris (CDG)" }, duration: "2h 15m", note: "Non-stop", price: 48500 },
  { operator: "Emirates", date: "Sun, 17 Jan 2027", from: { time: "14:40", place: "Algiers (ALG)" }, to: { time: "00:15", place: "Dubai (DXB)" }, duration: "6h 35m", note: "Non-stop", price: 115000 },
  { operator: "Tunisair", date: "Mon, 18 Jan 2027", from: { time: "11:30", place: "Algiers (ALG)" }, to: { time: "12:45", place: "Tunis (TUN)" }, duration: "1h 15m", note: "Non-stop", price: 28000 },
  { operator: "EgyptAir", date: "Mon, 18 Jan 2027", from: { time: "16:05", place: "Algiers (ALG)" }, to: { time: "20:50", place: "Cairo (CAI)" }, duration: "3h 45m", note: "Non-stop", price: 74000 },
];

export const ferries: Trip[] = [
  { operator: "Algérie Ferries", date: "Sat, 16 Jan 2027", from: { time: "12:00", place: "Algiers" }, to: { time: "08:00", place: "Marseille" }, duration: "20h", note: "Seat or cabin", price: 32000 },
  { operator: "Corsica Linea", date: "Sun, 17 Jan 2027", from: { time: "16:00", place: "Algiers" }, to: { time: "13:00", place: "Marseille" }, duration: "21h", note: "Cabin included", price: 36000 },
  { operator: "Algérie Ferries", date: "Mon, 18 Jan 2027", from: { time: "18:00", place: "Oran" }, to: { time: "06:00", place: "Alicante" }, duration: "12h", note: "Seat or cabin", price: 27500 },
  { operator: "Trasmed", date: "Tue, 19 Jan 2027", from: { time: "21:00", place: "Oran" }, to: { time: "06:00", place: "Almería" }, duration: "9h", note: "Seat", price: 26000 },
  { operator: "Algérie Ferries", date: "Wed, 20 Jan 2027", from: { time: "10:00", place: "Skikda" }, to: { time: "08:00", place: "Marseille" }, duration: "22h", note: "Seat or cabin", price: 31000 },
  { operator: "Algérie Ferries", date: "Thu, 21 Jan 2027", from: { time: "11:00", place: "Béjaïa" }, to: { time: "08:00", place: "Marseille" }, duration: "21h", note: "Seat or cabin", price: 30500 },
];

/** Popular flight destinations shown as photo cards, with the lowest fare from Algiers. */
export const flightRoutes = [
  { city: "Istanbul", country: "Turkey", image: "/images/card-istanbul.jpg", price: 62000 },
  { city: "Dubai", country: "United Arab Emirates", image: "/images/card-dubai.jpg", price: 115000 },
  { city: "Cairo", country: "Egypt", image: "/images/card-egypt.jpg", price: 74000 },
  { city: "Bangkok", country: "Thailand", image: "/images/card-thailand.jpg", price: 138000 },
];
