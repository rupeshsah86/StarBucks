// src/lib/data.ts

export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  calories: number;
  flavor_notes: string[];
  temperature: "hot" | "cold";
  imageUrl: string;
  isSeasonal: boolean;
};

export const products: Product[] = [
  {
    id: "prod_001",
    name: "Caramel Macchiato",
    category: "Hot Coffees",
    description: "Freshly steamed milk with vanilla-flavored syrup marked with espresso and topped with a caramel drizzle for an oh-so-sweet finish.",
    price: 4.95,
    calories: 250,
    flavor_notes: ["sweet", "caramel", "vanilla"],
    temperature: "hot",
    imageUrl: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=800&auto=format&fit=crop",
    isSeasonal: false
  },
  {
    id: "prod_002",
    name: "Iced Brown Sugar Oatmilk Shaken Espresso",
    category: "Cold Coffees",
    description: "First we shake Starbucks Blonde espresso, brown sugar and cinnamon together, and then top it off with oatmilk and ice for a cool lift.",
    price: 5.45,
    calories: 120,
    flavor_notes: ["sweet", "cinnamon", "oat"],
    temperature: "cold",
    imageUrl: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop",
    isSeasonal: false
  },
  {
    id: "prod_003",
    name: "Matcha Tea Latte",
    category: "Hot Teas",
    description: "Smooth and creamy matcha sweetened just right and served with steamed milk.",
    price: 4.75,
    calories: 240,
    flavor_notes: ["earthy", "sweet", "creamy"],
    temperature: "hot",
    imageUrl: "https://images.unsplash.com/photo-1536514072410-5019a3c69182?q=80&w=800&auto=format&fit=crop",
    isSeasonal: false
  },
  {
    id: "prod_004",
    name: "Pumpkin Spice Latte",
    category: "Hot Coffees",
    description: "Our signature espresso and steamed milk with the celebrated flavor combination of pumpkin, cinnamon, nutmeg and clove.",
    price: 5.95,
    calories: 390,
    flavor_notes: ["pumpkin", "spice", "sweet"],
    temperature: "hot",
    imageUrl: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?q=80&w=800&auto=format&fit=crop",
    isSeasonal: true
  },
  {
    id: "prod_005",
    name: "Vanilla Bean Crème Frappuccino®",
    category: "Frappuccino",
    description: "This rich and creamy blend of vanilla bean, milk and ice topped with whipped cream takes vanilla flavor to another level.",
    price: 4.95,
    calories: 380,
    flavor_notes: ["vanilla", "sweet", "creamy"],
    temperature: "cold",
    imageUrl: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop",
    isSeasonal: false
  },
  {
    id: "prod_006",
    name: "Bacon, Gouda & Egg Sandwich",
    category: "Hot Breakfast",
    description: "Sizzling applewood-smoked bacon, parmesan-crusted frittata and melted aged Gouda on an artisan roll.",
    price: 4.45,
    calories: 360,
    flavor_notes: ["savory", "cheesy", "smoky"],
    temperature: "hot",
    imageUrl: "https://images.unsplash.com/photo-1628191010210-a59de33e5941?q=80&w=800&auto=format&fit=crop",
    isSeasonal: false
  }
];

export type Store = {
  id: string;
  name: string;
  address: string;
  distance: number; // in miles
  isOpen: boolean;
  closesAt: string;
  features: string[];
};

export const stores: Store[] = [
  {
    id: "store_001",
    name: "Downtown Main St.",
    address: "123 Main St, Cityville",
    distance: 0.8,
    isOpen: true,
    closesAt: "9:00 PM",
    features: ["Drive-Thru", "Mobile Order", "Oven"]
  },
  {
    id: "store_002",
    name: "University Campus",
    address: "456 College Ave, Cityville",
    distance: 2.1,
    isOpen: true,
    closesAt: "10:00 PM",
    features: ["Mobile Order", "Oven"]
  },
  {
    id: "store_003",
    name: "Westside Pavilion",
    address: "789 West Blvd, Cityville",
    distance: 4.5,
    isOpen: false,
    closesAt: "8:00 PM",
    features: ["Drive-Thru", "Mobile Order"]
  }
];
