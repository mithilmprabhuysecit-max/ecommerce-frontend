import React, { useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import CartItem from "./CartItem";

import { UserContext } from "./UserContext";

const Cart = () => {
  let [data, setData] = useState([]);
  const [subtotals, setSubtotals] = useState({});
  const [showPopup, setShowPopup] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const { username } = useContext(UserContext);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/cart?userId=${user.email}`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  const onSubtotalChange = (id, subtotal) => {
    setSubtotals((prev) => ({ ...prev, [id]: subtotal }));
  };

  // const grandTotal = Object.values(subtotals).reduce((acc, val) => acc + val, 0);
  const grandTotal = useMemo(() => {
    return Object.values(subtotals).reduce((acc, val) => acc + val, 0);
  }, [subtotals]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/cart/${id}`);
      setData((prev) => prev.filter((item) => item.id !== id));
      setSubtotals((prev) => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });
    } catch (err) {
      console.error("Error deleting item:", err);
    }
  };

  const handleCheckout = async () => {
    try {
      setShowPopup(true);

      setTimeout(async () => {
        for (let item of data) {
          await axios.delete(`${import.meta.env.VITE_API_URL}/cart/${item.id}`);
        }

        setData([]);
        setSubtotals({});
        setShowPopup(false);
      }, 2000);
    } catch (err) {
      console.error("Error during checkout:", err);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-center my-6 text-gray-700">
        Cart Page
      </h1>

      {data.length === 0 ? (
        <div className="text-center text-xl text-gray-600 mt-10">
          Your cart is empty
        </div>
      ) : (
        <div className="w-11/12 mx-auto">
          <table className="border-collapse border border-gray-300 w-full shadow-md rounded-lg">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 p-2">Image</th>
                <th className="border border-gray-300 p-2">Name</th>
                <th className="border border-gray-300 p-2">Price</th>
                <th className="border border-gray-300 p-2">Quantity</th>
                <th className="border border-gray-300 p-2">Final Price</th>
                <th className="border border-gray-300 p-2">Options</th>
              </tr>
            </thead>
            <tbody>
              {data.map((elem) => (
                <CartItem
                  key={elem.id}
                  elem={elem}
                  onSubtotalChange={onSubtotalChange}
                  onDelete={handleDelete}
                />
              ))}
            </tbody>
            <tfoot className="bg-gray-50">
              <tr>
                <td colSpan="4" className="text-right font-bold p-2">
                  Total:
                </td>
                <td className="border border-gray-300 p-2 font-bold text-gray-800">
                  ₹{grandTotal}
                </td>
              </tr>
            </tfoot>
          </table>

          <div className="flex justify-end mt-4">
            <button
              onClick={handleCheckout}
              className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
            >
              CHECKOUT →
            </button>
          </div>
        </div>
      )}

      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <h2 className="text-xl font-bold text-green-600 mb-2">
              Order Successful!
            </h2>
            <p className="text-gray-700">Thank you for your purchase.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
