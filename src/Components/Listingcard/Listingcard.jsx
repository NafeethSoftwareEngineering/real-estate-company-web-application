import { CiHeart } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { IoBedOutline } from "react-icons/io5";
import { PiBathtubLight } from "react-icons/pi";
import { CiMicrochip } from "react-icons/ci";

const Listingcard = ({ item }) => {
  return (
    <div className="card">
      <div className="image-box">
        <img src={item.image} alt="" />
        <span className="tag">{item.type}</span>
        <span className="status">{item.status}</span>
        <span className="heart">
          <CiHeart />
        </span>
      </div>

      <div className="card-body">
        <h3>{item.title}</h3>
        <p className="location">
          <span className="locico">
            <IoLocationOutline />
          </span>
          {item.location}
        </p>

        <div className="info">
          <span>
            {" "}
            <IoBedOutline className="icon" /> {item.beds} Beds
          </span>
          <span>
            <PiBathtubLight className="icon" />
            {item.baths} Bath
          </span>
          <span>
            <CiMicrochip className="icon" />
            {item.area} sqft
          </span>
        </div>

        <div className="price">$ {item.price}</div>
      </div>
    </div>
  );
};

export default Listingcard;
