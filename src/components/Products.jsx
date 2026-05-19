// import React, { act, useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import Navbar from "./Navbar";

// const Products = () => {
//   let [res, setRes] = useState([]);
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [selectedCategory, setSelectedCategory] = useState("All");

//   const user = JSON.parse(localStorage.getItem("user"));
//   let navigate = useNavigate();
//   useEffect(() => {
//     axios
//       .get("http://localhost:4000/products")
//       .then((resp) => setRes(resp.data))
//       .catch((err) => console.log(err));
//   }, []);

//   let AddToCart = (item) => {
//     const cartItem = { ...item, userId: user.email };
//     axios
//       .post("http://localhost:5000/cart", cartItem)
//       .then(() => navigate("/cart"))
//       .catch((err) => console.error(err));
//   };
//   useEffect(() => {
//     console.log(selectedCategory);
//   }, [selectedCategory]);

//   return (
//     <div>
//       <h1 className="text-2xl font-bold text-center my-6 text-gray-700">
//         Products Page
//       </h1>
//       <div className="text-right p-3 pr-4 ">

//         <select
//           name=""
//           id=""
//           onChange={(e) => setSelectedCategory(e.target.value)}
//           className="border border-black"
//         >
//           <option value="All">All</option>
//           <option value="Electronics">Electronics</option>
//           <option value="Clothing">Clothing</option>
//           <option value="HomeAppliances">HomeAppliances</option>
//           <option value="Sports">Sports</option>
//           <option value="Books">Books</option>
//           <option value="Furniture">Furniture</option>
//           <option value="Toys">Toys</option>
//         </select>
//       </div>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6">
//         {res
//           .filter(
//             (elem) =>
//               selectedCategory === "All" || elem.category === selectedCategory,
//           )
//           .map((elem) => (
//             <div
//               key={elem.id}
//               className="bg-gray-50 border rounded-lg shadow-sm p-4 flex flex-col items-center hover:shadow-md transition"
//             >
//               <img
//                 src={elem.image}
//                 alt={elem.name}
//                 className="w-32 h-32 object-contain mb-4"
//               />
//               <h3 className="text-lg font-semibold text-gray-800 mb-2">
//                 {elem.name}
//               </h3>

//               <div className="flex items-center gap-2 mb-2">
//                 <p className="text-lg font-bold text-gray-900">
//                   ₹{elem.price - elem.price * elem.offer}
//                 </p>
//                 <p className="line-through text-gray-400">₹{elem.price}</p>
//                 <span className="text-sm text-green-600">
//                   {elem.offer * 100}% off
//                 </span>
//               </div>

//               <div className="flex gap-2">
//                 <button
//                   onClick={() => setSelectedProduct(elem)}
//                   className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800 transition"
//                 >
//                   View Info
//                 </button>
//               </div>
//             </div>
//           ))}
//       </div>
//       {selectedProduct && (
//         <div className="fixed inset-0 bg-white bg-opacity-70 flex items-center justify-center z-50">
//           <div className="bg-white border border-gray-200 rounded-2xl shadow-xl w-96 transform transition-all scale-100 animate-fadeIn">
//             <img
//               src={selectedProduct.image}
//               alt={selectedProduct.name}
//               className="w-full h-48 object-contain rounded-t-2xl bg-gradient-to-r from-blue-50 to-indigo-50"
//             />

//             <div className="p-6">
//               <h2 className="text-2xl font-bold text-gray-800 mb-2">
//                 {selectedProduct.name}
//               </h2>

//               <div className="flex items-center gap-2 mb-2">
//                 <p className="text-lg font-bold text-gray-900">
//                   ₹
//                   {selectedProduct.price -
//                     selectedProduct.price * selectedProduct.offer}
//                 </p>
//                 <p className="line-through text-gray-400">
//                   ₹{selectedProduct.price}
//                 </p>
//                 <span className="text-sm text-green-600">
//                   {selectedProduct.offer * 100}% off
//                 </span>
//               </div>

//               <p className="text-gray-600 mb-4">
//                 {selectedProduct.description}
//               </p>

//               <div className="flex gap-3">
//                 <button
//                   onClick={() => setSelectedProduct(null)}
//                   className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200 transition"
//                 >
//                   Close
//                 </button>
//                 <button
//                   onClick={() => AddToCart(selectedProduct)}
//                   className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
//                 >
//                   Add to Cart
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Products;

import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { ProductsContext } from "./ProductsContext";

const Products = () => {
  const { products, searchTerm } = useContext(ProductsContext); // from context
  const [res, setRes] = useState([]); // local state for fetched products
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const user = JSON.parse(localStorage.getItem("user"));
  let navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/products`)
      .then((resp) => setRes(resp.data))
      .catch((err) => console.log(err));
  }, []);

  const AddToCart = (item) => {
    const cartItem = { ...item, userId: user.email };
    axios
      .post(`${import.meta.env.VITE_API_URL}/cart`, cartItem)
      .then(() => navigate("/cart"))
      .catch((err) => console.error(err));
  };

  const filteredProducts = res.filter((p) => {
    const categoryMatch =
      selectedCategory === "All" || p.category === selectedCategory;

    const searchMatch =
      searchTerm === "" ||
      searchTerm === "All" ||
      p.name.toLowerCase().includes(searchTerm.toLowerCase());

    return categoryMatch && searchMatch;
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-center my-6 text-gray-700">
        Products Page
      </h1>

      <div className="text-right p-3 pr-4">
        <select
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border border-black"
        >
          <option value="All">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="HomeAppliances">HomeAppliances</option>
          <option value="Sports">Sports</option>
          <option value="Books">Books</option>
          <option value="Furniture">Furniture</option>
          <option value="Toys">Toys</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6">
        {filteredProducts.map((elem) => (
          <div
            key={elem.id}
            className="bg-gray-50 border rounded-lg shadow-sm p-4 flex flex-col items-center hover:shadow-md transition"
          >
            <img
              src={elem.image}
              alt={elem.name}
              className="w-32 h-32 object-contain mb-4"
            />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {elem.name}
            </h3>

            <div className="flex items-center gap-2 mb-2">
              <p className="text-lg font-bold text-gray-900">
                ₹{elem.price - elem.price * elem.offer}
              </p>
              <p className="line-through text-gray-400">₹{elem.price}</p>
              <span className="text-sm text-green-600">
                {elem.offer * 100}% off
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setSelectedProduct(elem)}
                className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800 transition"
              >
                View Info
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="fixed inset-0 bg-white bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-xl w-96 transform transition-all scale-100 animate-fadeIn">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-48 object-contain rounded-t-2xl  from-blue-50 to-indigo-50"
            />

            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {selectedProduct.name}
              </h2>

              <div className="flex items-center gap-2 mb-2">
                <p className="text-lg font-bold text-gray-900">
                  ₹
                  {selectedProduct.price -
                    selectedProduct.price * selectedProduct.offer}
                </p>
                <p className="line-through text-gray-400">
                  ₹{selectedProduct.price}
                </p>
                <span className="text-sm text-green-600">
                  {selectedProduct.offer * 100}% off
                </span>
              </div>

              <p className="text-gray-600 mb-4">
                {selectedProduct.description}
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200 transition"
                >
                  Close
                </button>
                <button
                  onClick={() => AddToCart(selectedProduct)}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
