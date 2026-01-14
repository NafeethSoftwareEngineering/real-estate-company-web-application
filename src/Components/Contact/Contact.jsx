import React from "react";
import { BiMessageSquareDetail } from "react-icons/bi";
import { BiLogoGmail } from "react-icons/bi";
import { FaLocationArrow } from "react-icons/fa6";
import { RiUser5Line } from "react-icons/ri";
import { FaMobile } from "react-icons/fa";
import { useEffect } from "react";
import ScrollReveal from "scrollreveal";
import "./Contact.css";

const Contact = () => {
  useEffect(() => {
    const sr = ScrollReveal();

    sr.reveal(".contact-col:first-child", {
      origin: "left",
      distance: "60px",
      duration: 1000,
    });

    sr.reveal(".contact-col:last-child", {
      origin: "right",
      distance: "60px",
      duration: 1000,
    });

    sr.reveal(".contact-col li", {
      origin: "bottom",
      interval: 150,
      distance: "30px",
    });

    return () => sr.destroy();
  }, []);

  return (
    <div className="contact" id="contact">
      <div className="contact-col">
        <div className="title-contact">
          <div className="logo">
            <RiUser5Line className="react-icon" />
            <span>EstateHorizon</span>
          </div>
          <h3>
            Send us a Message{" "}
            <span>
              <BiMessageSquareDetail />
            </span>
          </h3>
        </div>
        <p>
          Feel free to reach out through contact form or find our contact
          information below. Your feedback, questions, and suggestions are
          important to us as we strive to provide exceptional service to our
          realstate community.
        </p>

        <ul>
          <li>
            {" "}
            <span>
              <BiLogoGmail />
            </span>
            hello@estatehorizon.com
          </li>
          <li>
            <span>
              <FaLocationArrow />
            </span>
            123 Real Estate Blvd, NY{" "}
          </li>
          <li>
            <span>
              <FaMobile />
            </span>
            (800) 123-4567
          </li>
        </ul>
      </div>

      <div className="contact-col">
        <form>
          <label htmlFor="">Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
          />

          <label htmlFor="">Phone Number</label>
          <input
            type="text"
            name="tel"
            placeholder="Enter your phone number"
            required
          />

          <label htmlFor="">Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your Email Address"
            required
          />

          <label htmlFor="">Write your message here</label>
          <textarea
            name="message"
            id=""
            rows="10"
            placeholder="Enter your message"
          ></textarea>
          <button className="btn dark-btn" type="submit">
            Submit now
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
