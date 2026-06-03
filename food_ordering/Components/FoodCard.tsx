"use client";
import { Food } from "@/types/food";

interface Props {
  food: Food;
  addToCart: (food: Food) => void;
}

export default function FoodCard({ food, addToCart }: Props) {
  return (
    <div className="food-card">
      <h3>{food.food_name}</h3>
      <p className="price">₹{food.price}</p>
      <p className="description">{food.description}</p>
      <span className={`category-badge ${food.category === "Veg" ? "veg" : "non-veg"}`}>
        {food.category}
      </span>
      <button className="add-to-cart-btn" onClick={() => addToCart(food)}>
        Add to Cart
      </button>
    </div>
  );
}
