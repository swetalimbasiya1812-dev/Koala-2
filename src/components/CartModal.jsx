import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { IoClose } from "react-icons/io5";
import { FiTrash2 } from "react-icons/fi";
import { useCart } from "./cartContext";

function CartModal({ onClose }) {
  const { cartItems, removeFromCart, updateQty } = useCart();
  const [show, setShow] = useState(false);
const navigate=useNavigate();
  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setShow(false);
    navigate("/")
    setTimeout(onClose, 300);
  };

  const totalPrice = cartItems.reduce((total, item) => {
    const price = parseFloat(item.price.replace(/[^\d.]/g, ""));
    return total + price * item.qty;
  }, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div onClick={handleClose} className="absolute inset-0 bg-black/40" />

      <div
        className={`relative w-full max-w-md h-full bg-white shadow-2xl transform transition-transform duration-300
        ${show ? "translate-x-0" : "translate-x-full"}`}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-2xl text-gray-500"
        >
          <IoClose />
        </button>

        <div className="flex flex-col h-full p-6">
          <h2 className="text-lg font-semibold mb-4 border-b pb-3">
            In your cart ({cartItems.length})
          </h2>

          {cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <p className="text-lg font-medium">Your cart is empty</p>
              <p className="text-sm text-gray-500 mt-1">
                Add items to continue shopping
              </p>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto space-y-4">
              {cartItems.map((item, index) => {
                const unitPrice = parseFloat(
                  item.price.replace(/[^\d.]/g, "")
                );
                const totalItemPrice = unitPrice * item.qty;
                return (
                  <div key={index} className="flex gap-4 pb-4 border-b">
                    <img
                      src={Array.isArray(item.img) ? item.img[item.activeImage] : item.img}
                      alt={item.title}
                      className="w-24 h-24 rounded-md object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-gray-500">{item.size}</p>
                      <p className="mt-1 font-semibold">
                        ${totalItemPrice.toLocaleString()}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() =>
                            updateQty(index, Math.max(1, item.qty - 1))
                          }
                          className="w-8 h-8 bg-gray-200 rounded-md"
                        >
                          −
                        </button>
                        <span className="w-8 text-center">{item.qty}</span>
                        <button
                          onClick={() => updateQty(index, item.qty + 1)}
                          className="w-8 h-8 bg-gray-200 rounded-md"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeFromCart(index)}
                          className="ml-2 text-gray-500 hover:text-red-500"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-auto border-t pt-4">
            <div className="flex justify-between mb-4">
              <span className="font-medium">Total</span>
              <span className="font-semibold">${totalPrice.toLocaleString()}</span>
            </div>

            <button className="w-full py-3 bg-[#5a5f4e] hover:bg-[#6b705c] text-white font-medium rounded-full transition">
              Secure checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartModal;
