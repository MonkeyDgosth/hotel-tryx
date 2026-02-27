import roomStandard from "@/assets/room-standard.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomSuite from "@/assets/room-suite.jpg";

export interface Room {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  features: string[];
}

export const ROOMS_DATA: Room[] = [
  {
    id: "standard-1",
    name: "Chambre Standard",
    price: 45000,
    description: "Un espace confortable et lumineux, idéal pour un séjour reposant avec tout le nécessaire.",
    image: roomStandard,
    features: ["Wi-Fi gratuit", "Lit double", "Salle de bain privée"],
  },
  {
    id: "deluxe-1",
    name: "Chambre Deluxe",
    price: 85000,
    description: "Élégance et raffinement avec vue panoramique, pour une expérience inoubliable.",
    image: roomDeluxe,
    features: ["Vue panoramique", "Lit king-size", "Minibar", "Room service"],
  },
  {
    id: "suite-1",
    name: "Suite Prestige",
    price: 150000,
    description: "Le summum du luxe. Un espace généreux avec salon privé et prestations haut de gamme.",
    image: roomSuite,
    features: ["Salon privé", "Jacuzzi", "Butler service", "Terrasse"],
  },
  {
    id: "standard-2",
    name: "Chambre Confort",
    price: 50000,
    description: "Une chambre chaleureuse aux tons naturels, parfaite pour une nuit de repos.",
    image: roomStandard,
    features: ["Wi-Fi gratuit", "Lit double", "Climatisation"],
  },
  {
    id: "deluxe-2",
    name: "Chambre Supérieure",
    price: 75000,
    description: "Un espace raffiné avec des finitions soignées et une vue dégagée.",
    image: roomDeluxe,
    features: ["Vue dégagée", "Lit queen-size", "Coffre-fort"],
  },
  {
    id: "suite-2",
    name: "Suite Royale",
    price: 200000,
    description: "Une suite exceptionnelle avec terrasse privée et service personnalisé.",
    image: roomSuite,
    features: ["Terrasse privée", "Jacuzzi", "Salon", "Butler service"],
  },
  {
    id: "standard-3",
    name: "Chambre Zen",
    price: 48000,
    description: "Ambiance apaisante et design épuré pour un séjour serein.",
    image: roomStandard,
    features: ["Wi-Fi gratuit", "Lit double", "Vue jardin"],
  },
  {
    id: "deluxe-3",
    name: "Chambre Premium",
    price: 90000,
    description: "Des prestations haut de gamme dans un cadre élégant et moderne.",
    image: roomDeluxe,
    features: ["Minibar", "Room service", "Lit king-size", "Balcon"],
  },
  {
    id: "suite-3",
    name: "Suite Ambassadeur",
    price: 180000,
    description: "Espace diplomatique avec bureau privé et salon de réception.",
    image: roomSuite,
    features: ["Bureau privé", "Salon", "Minibar premium", "Terrasse"],
  },
  {
    id: "standard-4",
    name: "Chambre Classique",
    price: 42000,
    description: "Le charme intemporel d'une chambre classique, simple et fonctionnelle.",
    image: roomStandard,
    features: ["Wi-Fi gratuit", "Lit double", "Salle de bain privée"],
  },
  {
    id: "deluxe-4",
    name: "Chambre Panorama",
    price: 95000,
    description: "Vue imprenable sur la ville depuis une chambre spacieuse et lumineuse.",
    image: roomDeluxe,
    features: ["Vue panoramique", "Lit king-size", "Minibar", "Balcon"],
  },
  {
    id: "suite-4",
    name: "Suite Impériale",
    price: 250000,
    description: "Le nec plus ultra du luxe avec des prestations d'exception.",
    image: roomSuite,
    features: ["Piscine privée", "Butler 24h", "Salon", "Terrasse panoramique"],
  },
  {
    id: "standard-5",
    name: "Chambre Évasion",
    price: 47000,
    description: "Une parenthèse de calme au cœur de la ville, confort garanti.",
    image: roomStandard,
    features: ["Wi-Fi gratuit", "Lit double", "Climatisation"],
  },
  {
    id: "deluxe-5",
    name: "Chambre Excellence",
    price: 88000,
    description: "Prestations d'excellence dans un espace design et contemporain.",
    image: roomDeluxe,
    features: ["Lit king-size", "Minibar", "Room service", "Coffre-fort"],
  },
  {
    id: "suite-5",
    name: "Suite Horizon",
    price: 170000,
    description: "Toit-terrasse privé avec vue à 360° sur la skyline.",
    image: roomSuite,
    features: ["Toit-terrasse", "Jacuzzi", "Salon privé", "Bar"],
  },
  {
    id: "standard-6",
    name: "Chambre Harmonie",
    price: 46000,
    description: "Un cocon harmonieux pensé pour votre bien-être et votre repos.",
    image: roomStandard,
    features: ["Wi-Fi gratuit", "Lit double", "Vue cour intérieure"],
  },
  {
    id: "deluxe-6",
    name: "Chambre Grand Luxe",
    price: 100000,
    description: "Grand espace, grand confort. Pour ceux qui ne font aucun compromis.",
    image: roomDeluxe,
    features: ["Lit king-size", "Dressing", "Minibar", "Balcon privé"],
  },
  {
    id: "suite-6",
    name: "Suite Présidentielle",
    price: 300000,
    description: "L'ultime expérience d'hospitalité, digne des plus grands chefs d'État.",
    image: roomSuite,
    features: ["3 pièces", "Butler 24h", "Salle à manger", "Terrasse"],
  },
  {
    id: "standard-7",
    name: "Chambre Sérénité",
    price: 44000,
    description: "Un havre de paix avec tout le confort essentiel pour se ressourcer.",
    image: roomStandard,
    features: ["Wi-Fi gratuit", "Lit double", "Douche à l'italienne"],
  },
  {
    id: "deluxe-7",
    name: "Chambre Prestige",
    price: 92000,
    description: "Une chambre de prestige alliant modernité et art de vivre.",
    image: roomDeluxe,
    features: ["Vue panoramique", "Lit king-size", "Minibar", "Salon"],
  },
];
