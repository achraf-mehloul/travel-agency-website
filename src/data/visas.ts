export type Visa = {
  country: string;
  type: string;
  processing: string;
  documents: string[];
  serviceFee: number;
};

const baseDocs = ["Valid passport", "2 recent photos", "Bank statement"];

export const visas: Visa[] = [
  { country: "France", type: "Schengen Tourist Visa", processing: "15–30 working days", documents: [...baseDocs, "Travel insurance"], serviceFee: 12000 },
  { country: "Turkey", type: "Tourist Visa", processing: "7–10 working days", documents: [...baseDocs, "Hotel booking"], serviceFee: 9500 },
  { country: "United Arab Emirates", type: "30-Day Tourist Visa", processing: "3–5 working days", documents: ["Valid passport", "1 recent photo", "Flight booking"], serviceFee: 28000 },
  { country: "United Kingdom", type: "Standard Visitor Visa", processing: "15–20 working days", documents: [...baseDocs, "Proof of employment"], serviceFee: 15000 },
  { country: "Canada", type: "Visitor Visa", processing: "30–45 working days", documents: [...baseDocs, "Proof of employment"], serviceFee: 18000 },
  { country: "Saudi Arabia", type: "Umrah Visa", processing: "5–7 working days", documents: ["Valid passport", "2 recent photos", "Vaccination certificate"], serviceFee: 25000 },
];

export const visaSteps = [
  { title: "Tell us your destination", text: "Choose the country and visa type that fits your trip." },
  { title: "Bring your documents", text: "We check your file and fill in the application with you." },
  { title: "We follow up", text: "We book the appointment and keep you updated until the answer." },
];
