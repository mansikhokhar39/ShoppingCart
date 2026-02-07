import React, { Component } from "react";
import "./index.css";

class Items extends Component {
  state = {
    items: [],
    currentPage: 1,
    itemsPerPage: 8
  };

  // 🔹 items fetch (async/await)
  async componentDidMount() {
    const res = await fetch("http://localhost:5000/items");
    const data = await res.json();
    this.setState({ items: data });
  }

  // 🔹 add to cart (NO .then)
  async addToCart(itemId) {
  await fetch("http://localhost:5000/carts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: localStorage.getItem("token")
    },
    body: JSON.stringify({ itemId })
  });

  // 🔔 Navbar ko batana ki cart update hui
  document.dispatchEvent(new Event("cartUpdated"));

  alert("Item added to cart");
}


  // 🔹 pagination controls
  nextPage = () => {
    const totalPages = Math.ceil(
      this.state.items.length / this.state.itemsPerPage
    );

    if (this.state.currentPage < totalPages) {
      this.setState({ currentPage: this.state.currentPage + 1 });
    }
  };

  prevPage = () => {
    if (this.state.currentPage > 1) {
      this.setState({ currentPage: this.state.currentPage - 1 });
    }
  };

  render() {
    const { items, currentPage, itemsPerPage } = this.state;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const visibleItems = items.slice(startIndex, endIndex);

    return (
      <div className="items-page">
        <h2>Welcome to ShopEasy 🛍️</h2>
        <p className="subtitle">Select items to add to your cart</p>

        <div className="items-grid">
          {visibleItems.map((item) => (
            <div className="item-card" key={item._id}>
              <h3>{item.name}</h3>
              <p>₹ {item.price}</p>

              <button onClick={() => this.addToCart(item._id)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* 🔹 Pagination UI */}
        <div className="pagination">
          <button onClick={this.prevPage}>Previous</button>
          <span>Page {currentPage}</span>
          <button onClick={this.nextPage}>Next</button>
        </div>
      </div>
    );
  }
}

export default Items;
