import React, { useEffect } from "react";
import "./Hero.css";
import { IoLocationOutline } from "react-icons/io5";
import { IoHomeOutline } from "react-icons/io5";
import { IoPricetagsOutline } from "react-icons/io5";
import { IoSearchOutline } from "react-icons/io5";
import ScrollReveal from "scrollreveal";

const Hero = () => {
  useEffect(() => {
    const sr = ScrollReveal();

    sr.reveal(".badge", {
      origin: "top",
      distance: "30px",
      duration: 800,
    });

    sr.reveal(".hero-content h1", {
      origin: "left",
      distance: "60px",
      duration: 1000,
      delay: 200,
    });

    sr.reveal(".hero-content p", {
      origin: "right",
      distance: "60px",
      duration: 1000,
      delay: 400,
    });

    sr.reveal(".search-item", {
      origin: "bottom",
      distance: "40px",
      duration: 900,
      interval: 150,
    });

    sr.reveal(".search-btn", {
      scale: 0.9,
      duration: 800,
      delay: 700,
    });

    return () => sr.destroy();
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <span className="badge">No - 01 Real Estate Agency 2025</span>

        <h1>
          Find your place <br />
          <span>of Future</span>
        </h1>

        <p>
          We have more than 5,000 homes waiting for you. Browse our exclusive
          listings and find the perfect match.
        </p>

        <div className="search-box">
          <div className="search-item">
            <span>
              <IoLocationOutline />
            </span>
            <div className="search-title">
              <label>Location :</label>
              <select>
                <option>All Locations</option>
                <option>Chennai</option>
                <option>Bangalore</option>
              </select>
            </div>
          </div>

          <div className="search-item">
            <span>
              <IoHomeOutline />
            </span>
            <div className="search-title">
              <label>Type :</label>
              <select>
                <option>Any Status</option>
                <option>Rent</option>
                <option>Sale</option>
              </select>
            </div>
          </div>

          <div className="search-item">
            <span>
              <IoPricetagsOutline />
            </span>
            <div className="search-title">
              <label>Max price :</label>
              <select>
                <option>No Limit</option>
                <option>50,000</option>
                <option>1,00,000</option>
              </select>
            </div>
          </div>

          <button className="search-btn">
            <IoSearchOutline className="search-btn-icon" />
            Search
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
