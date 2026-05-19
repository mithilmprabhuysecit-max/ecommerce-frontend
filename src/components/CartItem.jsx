import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { UserContext } from "./UserContext";
const CartItem = ({ elem, onSubtotalChange,onDelete }) => {
  const {username} = useContext(UserContext)
  
  let [count, setCount] = useState(1);
  const price = elem.price - elem.price * elem.offer;

  useEffect(() => {
    onSubtotalChange(elem.id, price * count);
  }, [count]);

  let handleDecrement = () => {
    if (count > 1) setCount(count - 1);
    else alert("Minimum Quantity is 1");
  };

  let handleIncrement = () => {
    if (count < 5) setCount(count + 1);
    else alert("Maximum Quantity is 5");
  };

// let handleDelete = (item) => {
//   axios.delete(`${import.meta.env.VITE_API_URL}/cart/${item.id}`)
//     .then(() => {
//       setData(prev => prev.filter(cartItem => cartItem.id !== item.id));
//     })
//     .catch(err => console.error(err));
// };


  return (
    <tr className="text-center hover:bg-gray-50">
      <td className="border border-gray-300 p-2">
        <img src={elem.image} alt="" className="w-16 h-16 object-contain mx-auto" />
      </td>
      <td className="border border-gray-300 p-2 font-medium text-gray-700">
        {elem.name}
      </td>
      <td className="border border-gray-300 p-2 text-gray-800">₹{price}</td>
      <td className="border border-gray-300 p-2">
        <div className="flex justify-center items-center gap-2">
          <button
            onClick={handleDecrement}
            className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
          >
            -
          </button>
          <span className="px-2">{count}</span>
          <button
            onClick={handleIncrement}
            className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
          >
            +
          </button>
        </div>
      </td>
      <td className="border border-gray-300 p-2 font-semibold text-gray-800">
        ₹{price * count}
      </td>
      <td className="border border-gray-300 p-2">
        <button
          onClick={() => onDelete(elem.id)}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default CartItem;
