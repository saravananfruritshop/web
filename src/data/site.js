// WhatsApp number (country code + digits, no +). Empty = WhatsApp opens its contact picker.
export const WA_NUMBER = "919363960246";

export const SITE = {
  name: "Saravanan Fruit",
  addressLines: ["Oddanchatram Bus Stand Near,", "Oddanchatram, Dindigul,", "Tamil Nadu 624619"],
  address: "Oddanchatram Bus Stand Near, Oddanchatram, Dindigul, Tamil Nadu 624619",
  phone: "+91 93639 60246", phoneHref: "tel:+919363960246",
  email: "tamilselvan00540@gmail.com", emailHref: "mailto:tamilselvan00540@gmail.com",
};

// Navbar = sections of the home page, in the order they appear on it.
export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "bananas", label: "Bananas" },
  { id: "fruits", label: "Fresh Fruits" },
  { id: "mangoes", label: "Mangoes" },
  { id: "journey", label: "Our Journey" },
  { id: "wholesale", label: "Wholesale" },
  { id: "contact", label: "Contact" },
];
export const NAV_IDS = NAV.map((n) => n.id);
