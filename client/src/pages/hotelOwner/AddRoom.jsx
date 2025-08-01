import React, { useState } from "react";
import Title from "../../components/Title";
import { assets } from "../../assets/assets";

const AddRoom = () => {
    const [images, setImages] = useState({
        1: null,
        2: null,
        3: null,
        4: null,
    });

    const [inputs, setInputs] = useState({
        roomType: '',
        pricePerNight: 0,
        amenities: {
            'Free WiFi': false,
            'Free Breakfast': false,
            'Room Service': false,
            'Mountain View': false,
            'Pool Access': false,
        }
    });

    return (
        <div className="w-full flex justify-center bg-white">
            <form className="w-full max-w-3xl px-6 sm:px-10 py-10 mb-32">
                <Title
                    align="left"
                    font="outfit"
                    Title="Add Room"
                    subTitle="Fill in the details carefully and accurate room details, pricing, and amenities, to enhance the user booking experience."
                />

                {/* Upload Area */}
                <p className="text-gray-800 mt-10">Images</p>
                <div className="grid grid-cols-2 sm:flex gap-4 my-2 flex-wrap">
                    {Object.keys(images).map((key) => (
                        <label htmlFor={`roomImage${key}`} key={key}>
                            <img
                                className="max-h-24 w-32 object-cover border border-gray-300 cursor-pointer opacity-80"
                                src={images[key] ? URL.createObjectURL(images[key]) : assets.uploadArea}
                                alt=""
                            />
                            <input
                                type="file"
                                accept="image/*"
                                id={`roomImage${key}`}
                                hidden
                                onChange={(e) =>
                                    setImages({ ...images, [key]: e.target.files[0] })
                                }
                            />
                        </label>
                    ))}
                </div>

                {/* Room Type and Price */}
                <div className="w-full flex max-sm:flex-col sm:gap-6 mt-6">
                    <div className="flex-1 max-w-sm">
                        <p className="text-gray-800">Room Type</p>
                        <select
                            value={inputs.roomType}
                            onChange={(e) =>
                                setInputs({ ...inputs, roomType: e.target.value })
                            }
                            className="border opacity-70 border-gray-300 mt-1 rounded p-2 w-full"
                        >
                            <option value="">Select Room Type</option>
                            <option value="Single Bed">Single Bed</option>
                            <option value="Double Bed">Double Bed</option>
                            <option value="Luxury Room">Luxury Room</option>
                            <option value="Family Suite">Family Suite</option>
                        </select>
                    </div>

                    <div className="mt-4 sm:mt-0">
                        <p className="text-gray-800">Price <span className="text-xs">/night</span></p>
                        <input
                            type="number"
                            placeholder="0"
                            className="border border-gray-300 mt-1 rounded p-2 w-24"
                            value={inputs.pricePerNight}
                            onChange={(e) =>
                                setInputs({ ...inputs, pricePerNight: e.target.value })
                            }
                        />
                    </div>
                </div>

                {/* Amenities */}
                <p className="text-gray-800 mt-6">Amenities</p>
                <div className="grid grid-cols-2 gap-y-2 text-gray-500 mt-2 max-w-md">
                    {Object.keys(inputs.amenities).map((amenity, index) => (
                        <label key={index} className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                checked={inputs.amenities[amenity]}
                                onChange={() =>
                                    setInputs({
                                        ...inputs,
                                        amenities: {
                                            ...inputs.amenities,
                                            [amenity]: !inputs.amenities[amenity],
                                        },
                                    })
                                }
                            />
                            <span>{amenity}</span>
                        </label>
                    ))}
                </div>

                {/* Add Room Button */}
                <div className="mt-10">
                    <button
                        type="submit"
                        className="bg-primary text-white px-10 py-3 rounded shadow-md hover:shadow-lg transition duration-300"
                    >
                        Add Room
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddRoom;
