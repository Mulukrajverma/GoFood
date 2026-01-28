import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MyOrder() {
  const [orderData, setOrderData] = useState([]);

  // Fetch orders for the logged-in user
  const fetchMyOrder = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/myOrderData", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: localStorage.getItem("userEmail"),
        }),
      });

      const data = await res.json();
      console.log("Fetched Order Data:", data);

      if (data.orderData && data.orderData.order_data) {
        // Reverse to show latest order first
        setOrderData(data.orderData.order_data.reverse());
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchMyOrder();
  }, []);

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <h3 className="mb-4">My Orders</h3>

        {orderData.length === 0 ? (
          <h4>No Orders Found</h4>
        ) : (
          orderData.map((orderGroup, index) => (
            <div key={index} className="mb-4">
              {/* Order Date */}
              {orderGroup[0].Order_date && (
                <div className="m-auto mt-3">
                  <h5>Order Date: {orderGroup[0].Order_date}</h5>
                  <hr />
                </div>
              )}

              <div className="row">
                {orderGroup.slice(1).map((item, idx) => (
                  <div
                    key={idx}
                    className="col-12 col-md-6 col-lg-3 d-flex justify-content-center"
                  >
                    <div className="card mt-3" style={{ width: "16rem", maxHeight: "360px" }}>
                      <img
                        src={item.img}
                        className="card-img-top"
                        alt={item.name}
                        style={{ height: "120px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5 className="card-title">{item.name}</h5>
                        <div className="container w-100 p-0" style={{ height: "38px" }}>
                          <span className="m-1">Qty: {item.qty}</span>
                          <span className="m-1">Size: {item.size}</span>
                          <div className="d-inline ms-2 h-100 w-20 fs-5">
                            ₹{item.price}/-
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      <Footer />
    </div>
  );
}
