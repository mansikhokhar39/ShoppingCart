import React, { Component } from "react";
import "./index.css";

class Cart extends Component {
  state = {
    cartItems: []
  };

  async componentDidMount() {
    this.fetchCart();
  }

  fetchCart = async () => {
    const res = await fetch("http://localhost:5000/carts", {
      headers: {
        Authorization: localStorage.getItem("token")
      }
    });

    const data = await res.json();
    this.setState({ cartItems: data });
  };

  async increaseQty(cartId) {
    await fetch(`http://localhost:5000/carts/${cartId}/increase`, {
      method: "PUT",
      headers: {
        Authorization: localStorage.getItem("token")
      }
    });

    this.fetchCart();
    document.dispatchEvent(new Event("cartUpdated"));
  }

  async decreaseQty(cartId) {
    await fetch(`http://localhost:5000/carts/${cartId}/decrease`, {
      method: "PUT",
      headers: {
        Authorization: localStorage.getItem("token")
      }
    });

    this.fetchCart();
    document.dispatchEvent(new Event("cartUpdated"));
  }

  async checkout() {
    await fetch("http://localhost:5000/orders", {
      method: "POST",
      headers: {
        Authorization: localStorage.getItem("token")
      }
    });

    document.dispatchEvent(new Event("cartUpdated"));
    this.props.history.push("/items");
  }

  getTotal = () => {
    return this.state.cartItems.reduce((sum, c) => {
      if (typeof c.itemId === "object") {
        return sum + c.itemId.price * c.quantity;
      }
      return sum;
    }, 0);
  };

  render() {
    const { cartItems } = this.state;

    return (
      <div className="cart-page">
        <h2>Your Cart 🛒</h2>

        {cartItems.length === 0 && <p>Your cart is empty</p>}

        {cartItems.map((c) => {
          if (typeof c.itemId !== "object") {
            return null; // 🔒 skip broken data
          }

          return (
            <div className="cart-item" key={c._id}>
              <div>
                <h4>{c.itemId.name}</h4>
                <p>₹ {c.itemId.price}</p>
              </div>

              <div className="qty-controls">
                <button onClick={() => this.decreaseQty(c._id)}>-</button>
                <span>{c.quantity}</span>
                <button onClick={() => this.increaseQty(c._id)}>+</button>
              </div>

              <strong>₹ {c.itemId.price * c.quantity}</strong>
            </div>
          );
        })}

        {cartItems.length > 0 && (
          <div className="cart-total">
            <h3>Total: ₹ {this.getTotal()}</h3>
            <button className="checkout-btn" onClick={() => this.checkout()}>
              Checkout
            </button>
          </div>
        )}
      </div>
    );
  }
}

export default Cart;
