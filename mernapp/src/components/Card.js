import React, { useState } from "react";
import { useDispatchCart } from "./ContextReducer";

export default function Card(props) {
  const dispatch = useDispatchCart();

  const { item, foodName, options, ImgSrc } = props;

  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(Object.keys(options)[0]);

  const handleAddToCart = async () => {
    if (!item || !item._id) {
      console.error("Item is undefined:", item);
      return;
    }

    await dispatch({
      type: "ADD",
      id: item._id,
      name: foodName,
      price: options[size] * qty,
      qty: qty,
      size: size,
      img: ImgSrc,
    });
  };

  return (
    <div className="card mt-3">
      <img src={ImgSrc} className="card-img-top" alt={foodName} />

      <div className="card-body">
        <h5 className="card-title">{foodName}</h5>

        <div className="container w-100">
          <select
            className="m-2 h-100 bg-success rounded"
            onChange={(e) => setQty(e.target.value)}
          >
            {Array.from(Array(6), (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>

          <select
            className="m-2 h-100 bg-success rounded"
            onChange={(e) => setSize(e.target.value)}
          >
            {Object.keys(options).map((key) => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>

          <div className="d-inline h-100 fs-5">
            ₹{options[size] * qty}
          </div>
        </div>

        <hr />

        <button
          className="btn btn-success justify-center ms-2"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
