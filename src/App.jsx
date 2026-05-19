// import React from 'react'
// import { Route, Routes } from 'react-router-dom'
// import Login from './components/Login'
// import Home from './components/Home'
// import Products from './components/Products'
// import Cart from './components/Cart'
// import Navbar from './components/Navbar'
// import Protected from './components/Protected'
// import RegisterUser from './components/RegisterUser'
// import Profile from './components/Profile'

// const App = () => {
//   return (

//     <Routes>
//       <Route path="/" element={<Login/>}>Login</Route>
//       <Route path="/home" element={<Protected><Home/></Protected>}></Route>
//       <Route path="/product" element={<Protected><Products/></Protected>}></Route>
//       <Route path="/cart" element={<Protected><Cart/></Protected>}></Route>
//       <Route path="/navbar" element={<Protected><Navbar/></Protected>}></Route>
//       <Route path="/register" element={<RegisterUser/>}></Route>
//       <Route path="/profile" element={<Profile/>}></Route>
//     </Routes>
//   )
// }

// export default App
import React from "react";
import { Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/Home";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Navbar from "./components/Navbar";
import Protected from "./components/Protected";
import RegisterUser from "./components/RegisterUser";
import Profile from "./components/Profile";
import { UserContext } from "./components/UserContext";
import { ProductsProvider } from "./components/ProductsContext";

const App = () => {
  const isLoggedin = JSON.parse(localStorage.getItem("login"));

  return (
    <div>
      <ProductsProvider>
        <Routes>
          <Route path="/" element={<Login />}>
            Login
          </Route>
          <Route
            path="/home"
            element={
              <Protected>
                {/* <Navbar /> */}
                <Home />
              </Protected>
            }
          ></Route>
          <Route
            path="/product"
            element={
              <Protected>
                <Navbar />
                <Products />
              </Protected>
            }
          ></Route>
          <Route
            path="/cart"
            element={
              <Protected>
                <Navbar />
                <Cart />
              </Protected>
            }
          ></Route>
          <Route
            path="/navbar"
            element={
              <Protected>
                <Navbar />
              </Protected>
            }
          ></Route>
          <Route path="/register" element={<RegisterUser />}></Route>
          <Route path="/profile" element={
              <Protected>
                <Profile />
              </Protected>
            }></Route>
        </Routes>
      </ProductsProvider>
    </div>
  );
};

export default App;
