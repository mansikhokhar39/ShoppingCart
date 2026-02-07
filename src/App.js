import React, { Component } from "react";
import { Switch, Route, Redirect } from "react-router-dom";
import Login from "./components/Login";
import Items from "./components/Items";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart"; // 
import Orders from "./components/Orders"; //
import "./App.css";

class App extends Component {
  isLoggedIn = () => {
    return Boolean(localStorage.getItem("token"));
  };

  render() {
    return (
      <div className="app">
        {this.isLoggedIn() && <Navbar />}

        <Switch>
          <Route exact path="/">
            {this.isLoggedIn() ? <Redirect to="/items" /> : <Login />}
          </Route>

          <Route path="/items">
            {this.isLoggedIn() ? <Items /> : <Redirect to="/" />}
          </Route>

        
          <Route path="/cart">
            {this.isLoggedIn() ? <Cart /> : <Redirect to="/" />}
          </Route>

          <Route path="/orders">
            {this.isLoggedIn() ? <Orders /> : <Redirect to="/" />}
          </Route>

        </Switch>
      </div>
    );
  }
}

export default App;
