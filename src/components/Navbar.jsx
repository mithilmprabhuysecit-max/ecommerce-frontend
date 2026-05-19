import React, {
  useContext,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import { Link, useNavigate } from "react-router-dom";
import Home from "./Home";
import Products from "./Products";
import Login from "./Login";
import Cart from "./Cart";
import { ProductsContext } from "./ProductsContext";

const Navbar = () => {
  const { products, searchTerm, setSearchTerm } = useContext(ProductsContext);
  const [suggestions, setSuggestions] = useState([]);
  const [search, setSearch] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const navigate = useNavigate();
  let homeref = useRef();
  let cartref = useRef();
  let proref = useRef();

  let activeFunc = (ref) => {
    clearActive();
    ref.current.classList.add("bg-black");
    ref.current.classList.add("text-white");
    ref.current.classList.add("p-2");
    ref.current.classList.add("rounded-lg");
  };
  let refs = [homeref, cartref, proref];

  let clearActive = () => {
    refs.forEach((e) =>
      e.current.classList.remove("bg-black", "text-white", "rounded-lg", "p-2"),
    );
  };

  const [isLoggedIn, setIsLoggedIn] = useState(
    JSON.parse(localStorage.getItem("login")) || false,
  );

  let btnVal = localStorage.getItem("login");

  let handleLogout = () => {
    btnVal
      ? localStorage.setItem("login", JSON.stringify(false))
      : localStorage.setItem("login", JSON.stringify(true));
  };

  useEffect(() => {
    if (!isTyping || searchTerm.trim() === "") {
      setSuggestions([]);
    } else {
      const filtered = products.filter((p) =>
        p.name.toLowerCase().startsWith(searchTerm.toLowerCase()),
      );
      setSuggestions(filtered);
    }
  }, [searchTerm, products, isTyping]);
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      navigate("/product");
      setSuggestions([]);
    }
  };
  let clickhandler = () => {
    setIsTyping(false);
    setSuggestions([]);

    navigate("/product");
  };
  console.log(!isTyping);

  return (
    <div className="flex justify-between w-1/1 items-center px-6 py-3 bg-gray-100 shadow-md ">
      <div className="flex items-center gap-2">
        <img src="./logo.png" alt="Logo" className="w-17 h-10" />
        <span className="font-bold text-lg text-gray-700">MyShop</span>
      </div>

      <div className="flex gap-6 items-center text-gray-700 font-medium">
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setIsTyping(true);
              setSearchTerm(e.target.value);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search products..."
            className="border px-4 py-2 rounded w-64"
          />
          {searchTerm && (
            <button
              onClick={() => {
                setSearchTerm("");
                setSuggestions([]);
                setIsTyping(false);
              }}
              className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 font-bold text-sm focus:outline-none"
            >
              ✕
            </button>
          )}
          {suggestions.length > 0 && (
            <ul className="absolute bg-white border rounded w-64 mt-1 shadow">
              {suggestions.map((s) => (
                <li
                  key={s.id}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={(e) => {
                    setSearchTerm(s.name);
                    clickhandler();
                  }}
                >
                  {s.name}
                </li>
              ))}
            </ul>
          )}
        </div>
        <Link to="/home">
          <ul className="list-image-none">
            <li ref={homeref} onClick={() => activeFunc(homeref)}>
              Home
            </li>
          </ul>
        </Link>
        <Link to="/product">
          <ul className="list-image-none">
            <li ref={proref} onClick={() => activeFunc(proref)}>
              Products
            </li>
          </ul>
        </Link>
        <Link to="/cart">
          <ul className="list-image-none">
            <li ref={cartref} onClick={() => activeFunc(cartref)}>
              Cart
            </li>
          </ul>
        </Link>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-gray-800 transition"
        >
          <Link to="/">{isLoggedIn ? "Logout" : "Login"}</Link>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
