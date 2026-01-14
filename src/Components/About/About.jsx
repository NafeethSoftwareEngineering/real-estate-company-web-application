import React from "react";
import "./About.css";
import new1 from "../../assets/about.jpg";
import ScrollReveal from "scrollreveal";
import { useEffect } from "react";

const About = () => {
  useEffect(() => {
    const sr = ScrollReveal();

    sr.reveal(".why-left", {
      origin: "left",
      distance: "60px",
      duration: 1000,
    });

    sr.reveal(".why-right", {
      origin: "right",
      distance: "60px",
      duration: 1000,
    });

    sr.reveal(".why-item", {
      origin: "bottom",
      distance: "40px",
      duration: 800,
      interval: 150,
    });

    return () => sr.destroy();
  }, []);

  return (
    <section className="why-section" id="about">
      <div className="why-section-inner">
        <div className="why-card">
          <div className="why-left">
            <div className="why-image-wrapper">
              <img src={new1} alt="" className="img-why" />
              <div className="why-testimonial">
                <div className="why-stars">★★★★★</div>
                <p className="why-quote">
                  "Best agency we've ever worked with."
                </p>
                <p className="why-author"> — The Andersons</p>
              </div>
            </div>
          </div>

          <div className="why-right">
            <h2 className="why-title">Why Choose EstateHorizon?</h2>
            <div className="why-item">
              <div className="why-number">1</div>
              <div>
                <h3 className="why-item-title">Wide Ranging Properties</h3>
                <p className="why-item-text">
                  From cozy condos to luxury villas, we have something for every
                  lifestyle.
                </p>
              </div>
            </div>
            <div className="why-item">
              <div className="why-number">2</div>
              <div>
                <h3 className="why-item-title">Trusted Agents</h3>
                <p className="why-item-text">
                  Our team of professionals is dedicated to finding you the best
                  deal.
                </p>
              </div>
            </div>
            <div className="why-item">
              <div className="why-number">3</div>
              <div>
                <h3 className="why-item-title">Transparent Process</h3>
                <p className="why-item-text">
                  No hidden fees or surprises. We guide you through every step.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
