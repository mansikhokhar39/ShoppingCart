import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import "./index.css";

class Navbar extends Component {
  state = {
    cartCount: 0
  };

  componentDidMount() {
    this.fetchCartCount();

    // 🔔 Cart update listener
    document.addEventListener("cartUpdated", this.fetchCartCount);
  }

  componentWillUnmount() {
    document.removeEventListener("cartUpdated", this.fetchCartCount);
  }

  fetchCartCount = async () => {
    const res = await fetch("http://localhost:5000/carts", {
      headers: {
        Authorization: localStorage.getItem("token")
      }
    });

    const data = await res.json();
    this.setState({ cartCount: data.length });
  };

  logout = async () => {
    await fetch("http://localhost:5000/users/logout", {
      method: "POST",
      headers: {
        Authorization: localStorage.getItem("token")
      }
    });

    localStorage.removeItem("token");
    this.props.history.push("/");
  };

  render() {
    return (
      <nav className="navbar">
        <h2
          className="logo"
          onClick={() => this.props.history.push("/items")}
        >
          ShopEasy
        </h2>

        <div className="nav-right">
          {/* 🛒 CART ICON */}
          <div
            className="cart-icon"
            onClick={() => this.props.history.push("/cart")}
          >
            🛒
            {this.state.cartCount > 0 && (
              <span className="cart-count">{this.state.cartCount}</span>
            )}
          </div>

          <button
                className="logout-btn"
                onClick={() => this.props.history.push("/orders")}
                >
                Orders
        </button>


          <button className="logout-btn" onClick={this.logout}>
            Logout
          </button>
        </div>
      </nav>
    );
  }
}

export default withRouter(Navbar);
