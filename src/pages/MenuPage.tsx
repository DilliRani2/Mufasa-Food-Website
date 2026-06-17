import { Button } from "@/components/ui/button";
import { Phone, MapPin } from "lucide-react";
import { useState } from "react";
import imgEggs from "@/assets/menu/eggs.jpg";
import imgMunches from "@/assets/menu/munches.jpg";
import imgSandwich from "@/assets/menu/sandwich.jpg";
import imgWraps from "@/assets/menu/wraps.jpg";
import imgPizza from "@/assets/menu/pizza.jpg";
import imgPasta from "@/assets/menu/pasta.jpg";
import imgCalzone from "@/assets/menu/calzone.jpg";
import imgRice from "@/assets/menu/rice.jpg";
import imgNoodles from "@/assets/menu/noodles.jpg";
import imgSizzler from "@/assets/menu/sizzler.jpg";
import imgLocal from "@/assets/menu/local.jpg";
import imgPlatter from "@/assets/menu/platter.jpg";
import imgSoup from "@/assets/menu/soup.jpg";
import imgHotBev from "@/assets/menu/hot-bev.jpg";
import imgColdBev from "@/assets/menu/cold-bev.jpg";
import imgSides from "@/assets/menu/sides.jpg";
import SEO from "@/components/SEO";

// Eager-load all per-item images and map by slug
const itemImageModules = import.meta.glob("@/assets/menu/items/*.jpg", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const itemImages: Record<string, string> = Object.fromEntries(
  Object.entries(itemImageModules).map(([path, url]) => {
    const slug = path.split("/").pop()!.replace(/\.jpg$/, "");
    return [slug, url];
  })
);

const categoryImages: Record<string, string> = {
  "Eggs to Order": imgEggs,
  Munches: imgMunches,
  "Sandwich / Burger": imgSandwich,
  "Rolls / Wraps": imgWraps,
  Pizza: imgPizza,
  Pasta: imgPasta,
  "Calzone – Baked Sandwich": imgCalzone,
  "Rice & Noodles": imgRice,
  "Fried Rice & Noodles": imgNoodles,
  "Sizzler / BBQ / Grills": imgSizzler,
  Sides: imgSides,
  "Hint of Locals": imgLocal,
  "Edaikazhinadu Paatti Special": imgLocal,
  "Combo / Platter": imgPlatter,
  "Soup / Salad": imgSoup,
  "Hot Beverage": imgHotBev,
  "Cold Beverage": imgColdBev,
};

// Map exact menu item names to image slugs in src/assets/menu/items/
const itemImageMap: Record<string, string> = {
  // Eggs
  "Bread Omelette": "bread-omelette",
  "Mozzarella Cheese Bread Omelette": "mozzarella-bread-omelette",
  "Masala Omelette": "masala-omelette",
  "Chicken Omelette": "chicken-omelette",
  "Cheese Omelette": "cheese-omelette",
  "Mushroom Omelette": "mushroom-omelette",
  "Egg Burjia / Podimas": "egg-burjia",
  "Scrambled Egg & Toast": "scrambled-egg-toast",
  "French Toast": "french-toast",
  "Garlic Bread": "garlic-bread",
  // Munches
  "Egg Fritters": "egg-fritters",
  "Jalapeno Nachos": "jalapeno-nachos",
  "Corn n Vegetable Taco": "corn-taco",
  "Smoked Chicken Taco": "chicken-taco",
  "Double Cheese Prawn n Chicken Taco": "prawn-chicken-taco",
  "Peri Peri French Fries": "peri-fries",
  "Cheese Balls": "cheese-balls",
  "Vegetable Momo": "veg-momo",
  "Chicken Momo": "chicken-momo",
  // Sandwich / Burger
  "American Corn Sandwich": "corn-sandwich",
  "Mushroom Sandwich": "mushroom-sandwich",
  "Paneer Sandwich": "paneer-sandwich",
  "Omelette & Double Cheese Sandwich": "omelette-cheese-sandwich",
  "Chicken, Egg n Double Cheese Sandwich": "chicken-egg-cheese-sandwich",
  "BBQ Chicken Sandwich": "bbq-chicken-sandwich",
  "Prawn Sandwich": "prawn-sandwich",
  "Cheesy Paneer Burger": "paneer-burger",
  "BBQ Chicken & Cheese Burger": "bbq-chicken-burger",
  // Wraps
  "Paneer & Vegetable Wrap": "paneer-wrap",
  "Mushroom Black Pepper Wrap": "mushroom-wrap",
  "American Corn Wrap": "corn-wrap",
  "Triple Egg Wraps": "egg-wrap",
  "Smoked Chicken & Egg Wrap": "chicken-egg-wrap",
  "Dupleix Prawn & Egg Wrap": "prawn-egg-wrap",
  // Pizza
  "Margarita Pizza": "margarita-pizza",
  "Indian Cheese Pizza": "indian-cheese-pizza",
  "Mushroom Pizza": "mushroom-pizza",
  "American Corn Pizza": "corn-pizza",
  "BBQ Chicken Pizza": "bbq-chicken-pizza",
  "Dupleix Prawn Pizza": "prawn-pizza",
  "Mixed Vegetable Pizza": "mixed-veg-pizza",
  "Mixed Pizza – Non Veg": "mixed-nonveg-pizza",
  // Pasta
  "Creamy Mushroom Pasta": "creamy-mushroom-pasta",
  "Tangy Vegetable Pasta": "tangy-veg-pasta",
  "Curried Paneer Pasta": "curried-paneer-pasta",
  "Creamy Chicken Pasta": "creamy-chicken-pasta",
  "Tangy Chicken Pasta": "tangy-chicken-pasta",
  "Curried Chicken & Egg Pasta": "curried-chicken-egg-pasta",
  "Curried Prawn & Egg Pasta": "curried-prawn-egg-pasta",
  // Calzone
  "Garden Fresh Calzone": "garden-calzone",
  "Paneer Makhani Calzone": "paneer-calzone",
  "Smoked Chicken Calzone": "smoked-chicken-calzone",
  "Prawn Calzone": "prawn-calzone",
  // Rice & Noodles
  "Vegetable Rice": "veg-rice",
  "Chilli Garlic Rice": "chilli-garlic-rice",
  "Egg Fried Rice": "egg-fried-rice",
  "Chicken Dum Biryani": "chicken-biryani",
  "Tandoori Chicken Biryani": "tandoori-biryani",
  "Smoky Chicken Rice": "smoky-chicken-rice",
  "Chilli Garlic Chicken Rice": "chilli-garlic-chicken-rice",
  "Ita-nese Prawn Rice": "italian-prawn-rice",
  "Mixed Rice (Egg, Prawn, Chicken)": "mixed-rice",
  "Vegetable Noodle": "veg-noodle",
  "Chilli Garlic Noodle": "chilli-garlic-noodle",
  "Egg Fried Noodle": "egg-noodle",
  "Smoky Chicken Noodle": "smoky-chicken-noodle",
  "Chilli Garlic Chicken Noodle": "chilli-garlic-chicken-noodle",
  "Ita-nese Prawn Noodle": "italian-prawn-noodle",
  // Fried Rice & Noodles
  "Butter Tossed Mixed Vegetable Fried Rice": "butter-veg-rice",
  "Chilli Garlic Vegetable Fried Rice": "chilli-garlic-veg-rice",
  "Triple Egg Rice": "triple-egg-rice",
  "Butter Tossed Chicken Fried Rice": "butter-chicken-rice",
  "Szechwan Chicken Rice": "szechwan-chicken-rice",
  "Butter Tossed Mixed Vegetable Noodle": "butter-veg-noodle",
  "Chilli Garlic Mixed Vegetable Noodle": "chilli-garlic-veg-noodle",
  "Triple Egg Noodle": "triple-egg-noodle",
  "Butter Tossed Chicken Noodle": "butter-chicken-noodle",
  "Szechwan Chicken Noodle": "szechwan-chicken-noodle",
  "Mixed Noodle (Egg, Prawn, Chicken)": "mixed-noodle",
  // Sizzler / BBQ / Grills
  "Paneer Shashlik": "paneer-shashlik",
  "Chicken Kalimirchi Hariyali (Half/Full)": "kalimirchi-hariyali",
  "Persian Chicken (Half/Full)": "persian-chicken",
  "Cheesy Chicken Sizzler": "cheesy-chicken-sizzler",
  "Fresh Catch Fish": "fish-fry",
  "Paneer & Vegetable Skewers Sizzler": "paneer-veg-sizzler",
  "Alampara Chicken Hariyali": "alampara-hariyali",
  "Persian Chicken Char Grilled": "persian-chargrilled",
  "Nawab Doste Chicken Sizzler": "nawab-chicken-sizzler",
  // Sides
  "Prawns – Chilli/Manchurian/Szechwan": "chilli-prawns",
  "Chicken – Chilli/Manchurian/Szechwan": "chilli-chicken",
  "Paneer – Chilli/Manchurian/Szechwan": "chilli-paneer",
  "Mushroom – Chilli/Manchurian/Szechwan": "chilli-mushroom",
  "Chilli Prawns": "chilli-prawns",
  "Smoked Chilli Chicken": "smoked-chilli-chicken",
  "Hunan Chicken": "hunan-chicken",
  "Chilli Gobi / Manjurian": "chilli-gobi",
  "Hunan Mushroom / Manjurian": "hunan-mushroom",
  "Smoked Chilli Paneer": "smoked-chilli-paneer",
  "Butter Jeera Rice": "jeera-rice",
  Phulka: "phulka",
  "Garlic Naan": "garlic-naan",
  "Methi Paratha": "methi-paratha",
  "Malabar Parotta": "parotta",
  // Locals
  "Pepper Prawns": "pepper-prawns",
  "Curry Leaf Prawns": "curry-leaf-prawns",
  "Sutta Kozhi Masala": "sutta-kozhi-masala",
  "Pepper Chicken": "pepper-chicken",
  "Mushroom Pepper Thokku": "mushroom-pepper",
  "Paneer Shimla Mirch Masala": "paneer-shimla",
  // Paatti Special
  "Karuveppilai Eral": "karuveppilai-eral",
  "Nandu Poondu Milagu Perattal": "nandu-poondu",
  "Naattu Kozhi Kozhambu": "naattu-kozhi",
  "Meen Kozhambu (Fresh Catch)": "meen-kozhambu",
  "Sutta Kozhi Kozhambu": "sutta-kozhi-kozhambu",
  // Combo / Platter
  "Sample Platter (for 2)": "maspa-platter",
  "Ita-nese Platter (for 2)": "italian-platter",
  "Jumbo Platter": "jumbo-platter",
  "Moti Mahal Platter (for 2)": "moti-mahal-platter",
  // Soup / Salad
  "Vegetable Ita-nese Soup": "veg-soup",
  "Smoky Chicken Cilantro Soup": "chicken-soup",
  "Tom Ka Prawn Soup": "tom-ka-prawn",
  "Garden Fresh Veg Salad with Mozzarella": "veg-salad",
  // Hot Beverage
  "Tea / Black Tea": "tea",
  "Naattu Sarkarai Tea / Masala": "masala-tea",
  "Sukku Coffee": "sukku-coffee",
  "Filter Coffee": "filter-coffee",
  "Black Coffee": "black-coffee",
  "Horlicks / Boost / Bournvita": "horlicks",
  "Hot Chocolate": "hot-chocolate",
  "Lemon / Green / Herbal Tea": "green-tea",
  Sulaimani: "sulaimani",
  // Cold Beverage
  "Alphonso Mango Shake": "mango-shake",
  "Rich Chocolate Shake": "choco-shake",
  "Strawberry Shake": "strawberry-shake",
  "Fresh Lime Juice": "lime-juice",
  "Mint Lime Cooler": "mint-lime",
  "Lime Soda (Sweet/Salt)": "lime-soda",
  "Masala Fresh Lime Soda": "masala-lime",
  "Nannari Sarbath": "nannari",
  "Blue Mojito": "blue-mojito",
  "Mint Mojito": "mint-mojito",
  "Green Apple Mojito": "apple-mojito",
  "Iced Tea": "iced-tea",
  "Seasonal Fresh Fruit Juice": "fruit-juice",
  "Cold Coffee": "cold-coffee",
};

const menuCategories = [
  {
    name: "Eggs to Order",
    items: [
      { name: "Bread Omelette", price: "₹60" },
      { name: "Mozzarella Cheese Bread Omelette", price: "₹80" },
      { name: "Masala Omelette", price: "₹40" },
      { name: "Chicken Omelette", price: "₹90" },
      { name: "Cheese Omelette", price: "₹90" },
      { name: "Mushroom Omelette", price: "₹90" },
      { name: "Egg Burjia / Podimas", price: "₹120" },
      { name: "Scrambled Egg & Toast", price: "₹120" },
      { name: "French Toast", price: "₹120" },
      { name: "Garlic Bread", price: "₹90" },
    ],
  },
  {
    name: "Munches",
    items: [
      { name: "Egg Fritters", price: "₹150" },
      { name: "Jalapeno Nachos", price: "₹120" },
      { name: "Corn n Vegetable Taco", price: "₹150" },
      { name: "Smoked Chicken Taco", price: "₹150" },
      { name: "Double Cheese Prawn n Chicken Taco", price: "₹220" },
      { name: "Peri Peri French Fries", price: "₹120" },
      { name: "Cheese Balls", price: "₹120" },
      { name: "Vegetable Momo", price: "₹120" },
      { name: "Chicken Momo", price: "₹120" },
    ],
  },
  {
    name: "Sandwich / Burger",
    items: [
      { name: "American Corn Sandwich", price: "₹120" },
      { name: "Mushroom Sandwich", price: "₹120" },
      { name: "Paneer Sandwich", price: "₹120" },
      { name: "Omelette & Double Cheese Sandwich", price: "₹120" },
      { name: "Chicken, Egg n Double Cheese Sandwich", price: "₹180" },
      { name: "BBQ Chicken Sandwich", price: "₹120" },
      { name: "Prawn Sandwich", price: "₹150" },
      { name: "Cheesy Paneer Burger", price: "₹180" },
      { name: "BBQ Chicken & Cheese Burger", price: "₹180" },
    ],
  },
  {
    name: "Rolls / Wraps",
    items: [
      { name: "Paneer & Vegetable Wrap", price: "₹120" },
      { name: "Mushroom Black Pepper Wrap", price: "₹120" },
      { name: "American Corn Wrap", price: "₹120" },
      { name: "Triple Egg Wraps", price: "₹120" },
      { name: "Smoked Chicken & Egg Wrap", price: "₹120" },
      { name: "Dupleix Prawn & Egg Wrap", price: "₹150" },
    ],
  },
  {
    name: "Pizza",
    items: [
      { name: "Margarita Pizza", price: "₹150" },
      { name: "Indian Cheese Pizza", price: "₹180" },
      { name: "Mushroom Pizza", price: "₹180" },
      { name: "American Corn Pizza", price: "₹180" },
      { name: "BBQ Chicken Pizza", price: "₹180" },
      { name: "Dupleix Prawn Pizza", price: "₹220" },
      { name: "Mixed Vegetable Pizza", price: "₹250" },
      { name: "Mixed Pizza – Non Veg", price: "₹250" },
    ],
  },
  {
    name: "Pasta",
    items: [
      { name: "Creamy Mushroom Pasta", price: "₹150" },
      { name: "Tangy Vegetable Pasta", price: "₹150" },
      { name: "Curried Paneer Pasta", price: "₹150" },
      { name: "Creamy Chicken Pasta", price: "₹180" },
      { name: "Tangy Chicken Pasta", price: "₹180" },
      { name: "Curried Chicken & Egg Pasta", price: "₹180" },
      { name: "Curried Prawn & Egg Pasta", price: "₹220" },
    ],
  },
  {
    name: "Calzone – Baked Sandwich",
    items: [
      { name: "Garden Fresh Calzone", price: "₹100" },
      { name: "Paneer Makhani Calzone", price: "₹150" },
      { name: "Smoked Chicken Calzone", price: "₹150" },
      { name: "Prawn Calzone", price: "₹180" },
    ],
  },
  {
    name: "Rice & Noodles",
    items: [
      { name: "Vegetable Rice", price: "₹100" },
      { name: "Chilli Garlic Rice", price: "₹120" },
      { name: "Egg Fried Rice", price: "₹120" },
      { name: "Chicken Dum Biryani", price: "₹150" },
      { name: "Tandoori Chicken Biryani", price: "₹150" },
      { name: "Smoky Chicken Rice", price: "₹150" },
      { name: "Chilli Garlic Chicken Rice", price: "₹180" },
      { name: "Ita-nese Prawn Rice", price: "₹180" },
      { name: "Mixed Rice (Egg, Prawn, Chicken)", price: "₹220" },
      { name: "Vegetable Noodle", price: "₹100" },
      { name: "Chilli Garlic Noodle", price: "₹120" },
      { name: "Egg Fried Noodle", price: "₹120" },
      { name: "Smoky Chicken Noodle", price: "₹150" },
      { name: "Chilli Garlic Chicken Noodle", price: "₹180" },
      { name: "Ita-nese Prawn Noodle", price: "₹180" },
    ],
  },
  {
    name: "Fried Rice & Noodles",
    items: [
      { name: "Butter Tossed Mixed Vegetable Fried Rice", price: "₹220" },
      { name: "Chilli Garlic Vegetable Fried Rice", price: "₹180" },
      { name: "Triple Egg Rice", price: "₹150" },
      { name: "Butter Tossed Chicken Fried Rice", price: "₹220" },
      { name: "Smoky Chicken Rice", price: "₹220" },
      { name: "Szechwan Chicken Rice", price: "₹220" },
      { name: "Ita-nese Prawn Rice", price: "₹250" },
      { name: "Mixed Rice (Egg, Prawn, Chicken)", price: "₹280" },
      { name: "Butter Tossed Mixed Vegetable Noodle", price: "₹220" },
      { name: "Chilli Garlic Mixed Vegetable Noodle", price: "₹180" },
      { name: "Triple Egg Noodle", price: "₹150" },
      { name: "Butter Tossed Chicken Noodle", price: "₹220" },
      { name: "Smoky Chicken Noodle", price: "₹220" },
      { name: "Szechwan Chicken Noodle", price: "₹220" },
      { name: "Ita-nese Prawn Noodle", price: "₹250" },
      { name: "Mixed Noodle (Egg, Prawn, Chicken)", price: "₹280" },
    ],
  },
  {
    name: "Sizzler / BBQ / Grills",
    items: [
      { name: "Paneer Shashlik", price: "₹280" },
      { name: "Chicken Kalimirchi Hariyali (Half/Full)", price: "₹275 / ₹550" },
      { name: "Persian Chicken (Half/Full)", price: "₹250 / ₹500" },
      { name: "Cheesy Chicken Sizzler", price: "₹375" },
      { name: "Fresh Catch Fish", price: "₹220" },
      { name: "Paneer & Vegetable Skewers Sizzler", price: "₹220" },
      { name: "Alampara Chicken Hariyali", price: "₹150" },
      { name: "Persian Chicken Char Grilled", price: "₹150" },
      { name: "Nawab Doste Chicken Sizzler", price: "₹220" },
    ],
  },
  {
    name: "Sides",
    items: [
      { name: "Prawns – Chilli/Manchurian/Szechwan", price: "₹350" },
      { name: "Chicken – Chilli/Manchurian/Szechwan", price: "₹220" },
      { name: "Paneer – Chilli/Manchurian/Szechwan", price: "₹220" },
      { name: "Mushroom – Chilli/Manchurian/Szechwan", price: "₹220" },
      { name: "Chilli Prawns", price: "₹350" },
      { name: "Smoked Chilli Chicken", price: "₹180" },
      { name: "Hunan Chicken", price: "₹220" },
      { name: "Chilli Gobi / Manjurian", price: "₹150" },
      { name: "Hunan Mushroom / Manjurian", price: "₹180" },
      { name: "Smoked Chilli Paneer", price: "₹180" },
      { name: "Butter Jeera Rice", price: "₹180" },
      { name: "Phulka", price: "₹20" },
      { name: "Garlic Naan", price: "₹80" },
      { name: "Methi Paratha", price: "₹80" },
      { name: "Malabar Parotta", price: "₹40" },
    ],
  },
  {
    name: "Hint of Locals",
    items: [
      { name: "Pepper Prawns", price: "₹400" },
      { name: "Curry Leaf Prawns", price: "₹400" },
      { name: "Sutta Kozhi Masala", price: "₹220" },
      { name: "Pepper Chicken", price: "₹220" },
      { name: "Mushroom Pepper Thokku", price: "₹220" },
      { name: "Paneer Shimla Mirch Masala", price: "₹220" },
    ],
  },
  {
    name: "Edaikazhinadu Paatti Special",
    items: [
      { name: "Karuveppilai Eral", price: "₹350" },
      { name: "Nandu Poondu Milagu Perattal", price: "₹350" },
      { name: "Naattu Kozhi Kozhambu", price: "₹350" },
      { name: "Meen Kozhambu (Fresh Catch)", price: "₹250" },
      { name: "Sutta Kozhi Kozhambu", price: "₹220" },
    ],
  },
  {
    name: "Combo / Platter",
    items: [
      { name: "Sample Platter (for 2)", price: "₹790" },
      { name: "Ita-nese Platter (for 2)", price: "₹690" },
      { name: "Jumbo Platter", price: "₹1200" },
      { name: "Moti Mahal Platter (for 2)", price: "₹790" },
    ],
  },
  {
    name: "Soup / Salad",
    items: [
      { name: "Vegetable Ita-nese Soup", price: "₹90" },
      { name: "Smoky Chicken Cilantro Soup", price: "₹120" },
      { name: "Tom Ka Prawn Soup", price: "₹150" },
      { name: "Garden Fresh Veg Salad with Mozzarella", price: "₹120" },
    ],
  },
  {
    name: "Hot Beverage",
    items: [
      { name: "Tea / Black Tea", price: "₹20" },
      { name: "Naattu Sarkarai Tea / Masala", price: "₹30" },
      { name: "Sukku Coffee", price: "₹30" },
      { name: "Filter Coffee", price: "₹40" },
      { name: "Black Coffee", price: "₹20" },
      { name: "Horlicks / Boost / Bournvita", price: "₹40" },
      { name: "Hot Chocolate", price: "₹60" },
      { name: "Lemon / Green / Herbal Tea", price: "₹25" },
      { name: "Sulaimani", price: "₹30" },
    ],
  },
  {
    name: "Cold Beverage",
    items: [
      { name: "Alphonso Mango Shake", price: "₹120" },
      { name: "Rich Chocolate Shake", price: "₹120" },
      { name: "Strawberry Shake", price: "₹120" },
      { name: "Fresh Lime Juice", price: "₹30" },
      { name: "Mint Lime Cooler", price: "₹40" },
      { name: "Lime Soda (Sweet/Salt)", price: "₹40" },
      { name: "Masala Fresh Lime Soda", price: "₹50" },
      { name: "Nannari Sarbath", price: "₹60" },
      { name: "Blue Mojito", price: "₹80" },
      { name: "Mint Mojito", price: "₹80" },
      { name: "Green Apple Mojito", price: "₹80" },
      { name: "Iced Tea", price: "₹80" },
      { name: "Seasonal Fresh Fruit Juice", price: "₹80" },
      { name: "Cold Coffee", price: "₹90" },
    ],
  },
];

const MenuItemCard = ({
  item,
  categoryName,
}: {
  item: { name: string; price: string };
  categoryName: string;
}) => {
  const slug = itemImageMap[item.name];
  const imgSrc =
    (slug && itemImages[slug]) || categoryImages[categoryName] || imgPlatter;

  return (
    <div className="group bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1.5 hover:border-primary/40 transition-all duration-500 ease-out">
      {/* Image with hover overlay */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={imgSrc}
          alt={item.name}
          loading="lazy"
          decoding="async"
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          width={800}
          height={608}
          className="w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
        />
        {/* Always-on subtle gradient + name reveal on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/15 to-transparent opacity-60 group-hover:opacity-95 transition-opacity duration-500" />
        <div className="absolute inset-x-0 bottom-0 p-3 flex items-end">
          <span className="text-background font-display font-semibold text-sm md:text-base leading-tight drop-shadow-md translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
            {item.name}
          </span>
        </div>
      </div>

      {/* Card content */}
      <div className="p-3 transition-colors duration-300 group-hover:bg-primary/5">
        <h3 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors duration-300">
          {item.name}
        </h3>
        <p className="text-primary font-bold text-sm">{item.price}</p>
      </div>
    </div>
  );
};

const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState<string>(menuCategories[0].name);

  const handleJump = (name: string) => {
    setActiveCategory(name);
    const el = document.getElementById(`cat-${name.replace(/\s+/g, "-")}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="container py-12">
      <SEO
        title="Menu — Mufasa Food"
        description="Explore a curated menu of fresh favorites, comforting classics, and daily specials at Mufasa Food."
        path="/menu"
      />
      <div className="text-center mb-2">
        <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase">
          Fresh Favorites · Mufasa Food
        </span>
      </div>
      <h1 className="text-4xl md:text-5xl font-display font-bold text-center mb-3">Our Menu</h1>
      <p className="text-muted-foreground text-center mb-8">Freshly prepared, always delicious</p>

      {/* Sticky category tabs */}
      <div className="sticky top-16 z-30 -mx-4 px-4 py-3 bg-background/90 backdrop-blur-md border-y border-border mb-10">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {menuCategories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => handleJump(cat.name)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                activeCategory === cat.name
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-foreground border-border hover:border-primary"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {menuCategories.map((cat) => (
        <section
          key={cat.name}
          id={`cat-${cat.name.replace(/\s+/g, "-")}`}
          className="mb-14 scroll-mt-32"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px flex-1 bg-border" />
            <h2 className="text-2xl md:text-3xl font-display font-bold text-primary text-center">
              {cat.name}
            </h2>
            <span className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {cat.items.map((item) => (
              <MenuItemCard key={item.name} item={item} categoryName={cat.name} />
            ))}
          </div>
        </section>
      ))}

      <div className="text-center mt-8 p-8 bg-card rounded-2xl border border-border">
        <p className="text-lg text-muted-foreground mb-4">Come dine with us and discover something fresh.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button variant="hero" size="lg" asChild>
            <a href="mailto:contact@mufasafood.com">
              <Phone className="h-5 w-5" /> Email Us
            </a>
          </Button>
          <Button variant="hero-outline" size="lg" asChild>
            <a href="tel:+15552345678">
              <Phone className="h-5 w-5" /> Call Now
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
