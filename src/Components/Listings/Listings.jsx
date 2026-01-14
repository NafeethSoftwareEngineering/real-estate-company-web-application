import Listingcard from "../Listingcard/Listingcard";
import { IoIosArrowRoundForward } from "react-icons/io";
import ScrollReveal from "scrollreveal";
import "./Listings.css";
import img1 from "../../assets/1 (1).jpg";
import img2 from "../../assets/1 (2).jpg";
import img3 from "../../assets/1 (3).jpg";
import img4 from "../../assets/1 (4).jpg";
import img5 from "../../assets/hourse (1).jpg";
import img6 from "../../assets/hourse (2).jpg";
import img7 from "../../assets/hourse (3).jpg";
import img8 from "../../assets/hourse (4).jpg";
import img9 from "../../assets/hourse (5).jpg";
import img10 from "../../assets/hourse (6).jpg";
import img11 from "../../assets/hourse1.jpg";
import img12 from "../../assets/hourse2.jpg";
import img13 from "../../assets/hourse3.jpg";
import img14 from "../../assets/hourse4.jpg";
import img15 from "../../assets/hourse5.jpg";
import img16 from "../../assets/house (1).jpg";
import img17 from "../../assets/house (2).jpg";
import img18 from "../../assets/house.jpg";
import { useEffect } from "react";

const data = [
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img1,
  },
  {
    id: 2,
    title: "Urban Loft Penthouse",
    location: "New York, NY",
    beds: 2,
    baths: 2,
    area: 1800,
    price: "8,500 / month",
    type: "Apart",
    status: "For Rent",
    image: img2,
  },
  {
    id: 3,
    title: "Seaside Villa Retreat",
    location: "Malibu, CA",
    beds: 5,
    baths: 5,
    area: 4500,
    price: "4,200,000",
    type: "Villa",
    status: "For Sale",
    image: img3,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img4,
  },
  {
    id: 2,
    title: "Urban Loft Penthouse",
    location: "New York, NY",
    beds: 2,
    baths: 2,
    area: 1800,
    price: "8,500 / month",
    type: "Apart",
    status: "For Rent",
    image: img5,
  },
  {
    id: 3,
    title: "Seaside Villa Retreat",
    location: "Malibu, CA",
    beds: 5,
    baths: 5,
    area: 4500,
    price: "4,200,000",
    type: "Villa",
    status: "For Sale",
    image: img6,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img7,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img8,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img9,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img10,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img11,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img12,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img13,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img14,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img15,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img16,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img17,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img18,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img12,
  },
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Beverly Hills, CA",
    beds: 4,
    baths: 3.5,
    area: 3200,
    price: "2,500,000",
    type: "House",
    status: "For Sale",
    image: img5,
  },
];

const Listings = () => {
  useEffect(() => {
    const sr = ScrollReveal();

    sr.reveal(".header", {
      distance: "40px",
      origin: "top",
      duration: 900,
      easing: "ease-in-out",
    });

    sr.reveal(".grid .card", {
      distance: "60px",
      origin: "right",
      duration: 1000,
      interval: 120,
      easing: "ease-out",
    });

    sr.reveal(".expolore", {
      distance: "30px",
      origin: "bottom",
      duration: 800,
    });

    return () => sr.destroy();
  }, []);
  return (
    <div className="listings" id="listings">
      <div className="header">
        <div className="left">
          <h5>EXCLUSIVE LISTINGS</h5>
          <h2>Discover Your Dream Home</h2>
        </div>

        <div className="right">
          <span className="span1">Sort by : Recommended</span>
          <span className="span2">Map view</span>
        </div>
      </div>

      <div className="grid">
        {data.map((item) => {
          return <Listingcard key={item.id} item={item} />;
        })}
      </div>

      <div className="expolore">
        <span className="expolore-btn">
          {" "}
          Explore <IoIosArrowRoundForward />
        </span>
      </div>
    </div>
  );
};

export default Listings;
