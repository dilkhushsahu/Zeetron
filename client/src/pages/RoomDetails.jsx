import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { facilityIcons, roomCommonData, roomsDummyData, assets } from "../assets/assets";
import StarRating from "../components/StarRating";

const RoomDetails = () => {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [mainImage, setMainImage] = useState(null);

  useEffect(() => {
    const selectedRoom = roomsDummyData.find((room) => room._id === id);
    if (selectedRoom) {
      setRoom(selectedRoom);
      setMainImage(selectedRoom.images[0]);
    }
  }, [id]);

  return room && (
    <div className="py-28 md:py-32 px-4 md:px-16 lg:px-24 xl:px-32 text-gray-800">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
        <h1 className="text-3xl md:text-4xl font-playfair">
          {room.hotel.name}{" "}
          <span className="font-inter text-sm text-black-600">({room.roomtype}Double Bed)</span>
        </h1>
        <span className="text-xs font-medium font-inter py-1.5 px-3 text-white bg-orange-500 rounded-full">
          20% OFF
        </span>
      </div>

      {/* Star Rating */}
      <div className="flex items-center gap-1 mt-3">
        <StarRating rating={4} />
        <p className="ml-2 text-sm text-gray-600">200+ reviews</p>
      </div>

      {/* Address */}
      <div className="flex items-center gap-2 text-gray-500 mt-3">
        <img src={assets.locationIcon} alt="location" className="w-4 h-4" />
        <span>{room.hotel.address}</span>
      </div>

      {/* Images */}
      <div className="flex flex-col lg:flex-row gap-6 mt-6">
        <div className="lg:w-1/2 w-full">
          <img
            src={mainImage}
            alt="Main Room"
            className="w-full rounded-xl shadow-lg object-cover"
          />
        </div>
        <div className="grid grid-cols-2 gap-4 lg:w-1/2 w-full">
          {room.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt="Room Thumbnail"
              onClick={() => setMainImage(image)}
              className={`w-full rounded-xl shadow-md object-cover cursor-pointer transition-all duration-200
                ${mainImage === image ? "outline outline-2 outline-orange-500" : ""}`}
            />
          ))}
        </div>
      </div>

      {/* Highlights */}
      <div className="flex flex-col md:flex-row md:justify-between mt-10">
        <div>
          <h2 className="text-2xl md:text-3xl font-playfair mb-3">Experience Luxury like Never Before</h2>
          <div className="flex flex-wrap gap-4">
            {room.amenities.map((item, index) => (
              <div key={index} className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
                <img src={facilityIcons[item]} alt={item} className="w-5 h-5" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-2xl font-semibold mt-6 md:mt-0">${room.pricePerNight}/night</p>
      </div>

      {/* Booking Form */}
      <form className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white shadow-lg p-6 rounded-xl mt-16 max-w-6xl mx-auto">
        <div className="flex flex-wrap md:flex-nowrap gap-6 text-gray-700 w-full md:w-auto">
          <div className="flex flex-col">
            <label htmlFor="checkInDate" className="font-medium">Check-In</label>
            <input type="date" id="checkInDate" className="rounded border border-gray-300 px-3 py-2 mt-1.5" required />
          </div>

          <div className="w-px h-auto bg-gray-300 hidden md:block"></div>

          <div className="flex flex-col">
            <label htmlFor="checkOutDate" className="font-medium">Check-Out</label>
            <input type="date" id="checkOutDate" className="rounded border border-gray-300 px-3 py-2 mt-1.5" required />
          </div>

          <div className="w-px h-auto bg-gray-300 hidden md:block"></div>

          <div className="flex flex-col">
            <label htmlFor="guests" className="font-medium">Guests</label>
            <input type="number" id="guests" placeholder="0" className="w-20 rounded border border-gray-300 px-3 py-2 mt-1.5" required />
          </div>
        </div>

        <button type="submit" className="bg-primary hover:bg-primary-dull text-white rounded-md mt-6 md:mt-0 px-6 py-3 transition-all">
          Check Availability
        </button>
      </form>

      {/* Specifications */}
      <div className="mt-20 space-y-6">
        {roomCommonData.map((spec, index) => (
          <div key={index} className="flex items-start gap-3">
            <img src={spec.icon} alt={spec.title} className="w-6 h-6" />
            <div>
              <p className="font-medium">{spec.title}</p>
              <p className="text-sm text-gray-500">{spec.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Description */}
      <div className="max-w-3xl border-y border-gray-300 my-16 py-10 text-gray-600 leading-relaxed">
        <p>
          Guests will be allocated on the ground floor according to availability. You get a comfortable two-bedroom apartment that has a true city feeling. The price quoted is for two guests. Please update the guest count to see exact pricing for groups.
        </p>
      </div>

      {/* Host Section */}
      <div className="flex flex-col gap-4">
        <div className="flex gap-4 items-center">
          <img src={room.hotel.owner.image} alt="Host" className="h-16 w-16 rounded-full object-cover" />
          <div>
            <p className="text-lg font-semibold">Hosted by {room.hotel.owner.name || "Kunal Sharma"}</p>
            <div className="flex items-center mt-1">
              <StarRating rating={4} />
              <p className="ml-2 text-sm text-gray-500">200+ reviews</p>
            </div>
          </div>

          
        </div>
        <button className="bg-primary hover:bg-primary-dull text-white px-6 py-2 rounded transition-all w-fit">
          Contact Now
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex gap-4 items-center">
          <img src={room.hotel.owner.image} alt="Host" className="h-16 w-16 rounded-full object-cover" />
          <div>
            <p className="text-lg font-semibold">Hosted by {room.hotel.owner.name || "DilKhush Sahu"}</p>
            <div className="flex items-center mt-1">
              <StarRating rating={4} />
              <p className="ml-2 text-sm text-gray-500">200+ reviews</p>
            </div>
          </div>

          
        </div>
        <button className="bg-primary hover:bg-primary-dull text-white px-6 py-2 rounded transition-all w-fit">
          Contact Now
        </button>
        </div>

    </div>
  );
};

export default RoomDetails