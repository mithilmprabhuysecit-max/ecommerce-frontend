import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
const [selectedSearch, setSelectedSearch] = useState(""); 
const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/products`)
      .then((resp) => setProducts(resp.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    // <ProductsContext.Provider value={{ products, searchTerm, setSearchTerm }}>
    //   {children}
    // </ProductsContext.Provider>
    <ProductsContext.Provider
      value={{
    products,
    searchTerm,
    setSearchTerm,
    selectedSearch,
    setSelectedSearch,
    selectedCategory,
    setSelectedCategory
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
};
