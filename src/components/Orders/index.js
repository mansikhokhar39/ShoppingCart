import React, { Component } from "react";
import "./index.css";

class Orders extends Component {
  state = {
    orders: []
  };

  async componentDidMount() {
    const res = await fetch("http://localhost:5000/orders", {
      headers: {
        Authorization: localStorage.getItem("token")
      }
    });

    const data = await res.json();
    this.setState({ orders: data });
  }

  render() {
    const { orders } = this.state;

    return (
      <div className="orders-page">
        <h2>Your Orders 📦</h2>

        {orders.length === 0 && <p>No orders placed yet</p>}

        {orders.map((order) => (
          <div className="order-card" key={order._id}>
            <h4>Order ID: {order._id}</h4>

            {order.items.map((item) => (
              <div className="order-item" key={item._id}>
                <span>{item.itemId.name}</span>
                <span>Qty: {item.quantity}</span>
                <span>₹ {item.itemId.price}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }
}

export default Orders;
