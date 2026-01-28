import React, { useEffect, useState } from "react";
import Card from "../components/Card";
// import Carousel from '../components/Carousel'
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

import burger from "../components/Images/chad-montano-MqT0asuoIcU-unsplash.jpg";
import pastry from "../components/Images/davide-cantelli-jpkfc5_d-DI-unsplash.jpg";
import barbeque from "../components/Images/shreyak-singh-0j4bisyPo3M-unsplash.jpg";

export default function Home() {
  const [foodCat, setFoodCat] = useState([]);
  const [foodItems, setFoodItems] = useState([]);
  const [search, setSearch] = useState("");
  const loadFoodItems = async () => {
    let response = await fetch("http://localhost:5000/api/auth/foodData", {
      // credentials: 'include',
      // Origin:"http://localhost:3000/login",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    response = await response.json();
    // console.log(response[1][0].CategoryName)
    setFoodItems(response[0]);
    setFoodCat(response[1]);
  };

  useEffect(() => {
    loadFoodItems();
  }, []);

  return (
    <div>
      <div>
        <Navbar />
      </div>
      <div>
        <div
          id="carouselExampleFade"
          className="carousel slide carousel-fade "
          data-bs-ride="carousel"
        >
          <div className="carousel-inner " id="carousel">
            <div class=" carousel-caption  " style={{ zIndex: "9" }}>
              <div className=" d-flex justify-content-center">
                {" "}
                {/* justify-content-center, copy this <form> from navbar for search box */}
                <input
                  className="form-control me-2 w-75 bg-white text-dark"
                  type="search"
                  placeholder="Search in here..."
                  aria-label="Search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                  }}
                />
                <button
                  className="btn text-white bg-danger"
                  onClick={() => {
                    setSearch("");
                  }}
                >
                  X
                </button>
              </div>
            </div>
            <div
              id="carouselExample"
              className="carousel slide"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img
                    src={burger}
                    className="d-block w-100"
                    style={{ filter: "brightness(30%)" }}
                    alt="Burger"
                  />
                </div>

                <div className="carousel-item">
                  <img
                    src={pastry}
                    className="d-block w-100"
                    style={{ filter: "brightness(30%)" }}
                    alt="Pastry"
                  />
                </div>

                <div className="carousel-item">
                  <img
                    src={barbeque}
                    className="d-block w-100"
                    style={{ filter: "brightness(30%)" }}
                    alt="Barbeque"
                  />
                </div>
              </div>
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </div>
      <div className="container">
        {/* Bootstrap is mobile first */}

        {foodCat.length > 0 ? (
          foodCat.map((data) => (
            <div className="row mb-3" key={data._id}>
              <div className="fs-3 m-3">{data.CategoryName}</div>

              <hr
                style={{
                  height: "4px",
                  backgroundImage:
                    "-webkit-linear-gradient(left, rgb(0,255,137), rgb(0,0,0))",
                }}
              />

              {foodItems.length > 0 ? (
                foodItems
                  .filter(
                    (item) =>
                      item.CategoryName === data.CategoryName &&
                      item.name.toLowerCase().includes(search.toLowerCase())
                  )
                  .map((filterItem) => (
                    <div key={filterItem._id}>
                      <Card
                        foodName={filterItem.name} // ok
                        item={filterItem} // ok
                        options={filterItem.options[0]} // ok
                        ImgSrc={filterItem.img} // ok
                      />
                    </div>
                  ))
              ) : (
                <div>No Such Data</div>
              )}
            </div>
          ))
        ) : (
          <h4 className="text-center">No categories found</h4>
        )}
      </div>

      <Footer />
    </div>
  );
}
