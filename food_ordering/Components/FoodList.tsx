"use client";

import { useState } from "react";
import FoodCard from "./FoodCard";
import SearchBar from "./SearchBar";
import { Food } from "@/types/food";
import { useCart } from "@/context/CartContext";

export default function FoodList({ foods }: { foods: Food[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const { cart, addToCart } = useCart();

  let filteredFoods = foods.filter((food) =>
    food.food_name.toLowerCase().includes(search.toLowerCase())
  );

  if (category !== "All") {
    filteredFoods = filteredFoods.filter((food) => food.category === category);
  }

  if (sort === "low") filteredFoods.sort((a, b) => a.price - b.price);
  if (sort === "high") filteredFoods.sort((a, b) => b.price - a.price);

  return (
    <>
      <div className="filters-row">
        <SearchBar search={search} setSearch={setSearch} />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Veg">Veg</option>
          <option value="Non-Veg">Non-Veg</option>
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort by Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>

        <span className="cart-count">🛒 Cart: {cart.length} items</span>
      </div>

      <div className="food-grid">
        {filteredFoods.length === 0 ? (
          <p>No food items found.</p>
        ) : (
          filteredFoods.map((food) => (
            <FoodCard key={food.food_id} food={food} addToCart={addToCart} />
          ))
        )}
      </div>
    </>
  );
}
