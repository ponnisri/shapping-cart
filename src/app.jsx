import { useState } from "react";

function ShoppingCart() {
  const [stock, setStock] = useState([
    { id: 1, name: "Jeans", quantity: 2 },
    { id: 2, name: "T-Shirt", quantity: 3 },
    { id: 3, name: "Jacket", quantity: 1 },
    { id: 4, name: "Shoes", quantity: 2 },
  ]);

  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    if (item.quantity === 0) return;

    // Reduce stock
    setStock(
      stock.map((product) =>
        product.id === item.id
          ? { ...product, quantity: product.quantity - 1 }
          : product
      )
    );

    // Add to cart
    setCart([...cart, item.name]);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🛒 Shopping Cart - Clothing Store</h2>

      <div style={{ display: "flex", gap: "40px" }}>
        {/* Stock Section */}
        <div>
          <h3>Stock</h3>
          {stock.map((item) => (
            <button
              key={item.id}
              onClick={() => addToCart(item)}
              disabled={item.quantity === 0}
              style={{
                display: "block",
                marginBottom: "10px",
                padding: "8px",
                cursor: "pointer",
              }}
            >
              {item.name} : {item.quantity}
            </button>
          ))}
        </div>

        {/* Cart Section */}
        <div>
          <h3>Shopping Cart</h3>
          {cart.length === 0 ? (
            <p>No items in cart</p>
          ) : (
            <ul>
              {cart.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default ShoppingCart;
