"use client";

import { useCart } from "@/context/CartContext";
import { Food } from "@/types/food";
import Link from "next/link";

export default function CartPage() { b
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <>
      <div className="cart-container">
        <h1 className="cart-title">🛒 Your Cart</h1>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty!</p>
            <Link href="/">← Go back to menu</Link>
          </div>
        ) : (
          <>
            {cart.map((item: Food, index: number) => (
              <div key={`${item.food_id}-${index}`} className="cart-item">
                <div>
                  <h3>{item.food_name}</h3>
                  <p className="price">₹{item.price}</p>
                  <p>{item.category}</p>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.food_id)}
                >
                  Remove
                </button>
              </div>
            ))}
            <p className="cart-total">Total: ₹{total.toFixed(2)}</p>
          </>
        )}
      </div>
    </>
  );
}
