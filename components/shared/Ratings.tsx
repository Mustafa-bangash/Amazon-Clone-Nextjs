import Image from "next/image";
import React from "react";
import ratingimg from "../../public/star-icon.png";
const Ratings = ({rating} : {rating:any}) => {
  return (
    <div>
      <div className="flex items-center ">
        <p>{rating.rate}</p>
        {Array(4).fill(1).map((dummyItem ,idx) => <Image key={idx} src={ratingimg} alt="rating" width={20} height={20} />  )}
        <p className="text-[#007185]">{rating.count} rating</p>
      </div>
    </div>
  );
};

export default Ratings;
