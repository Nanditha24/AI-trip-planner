import React from "react";
import { Link } from "react-router-dom";
import HotelCardItem from "./HotelCardItem";

function Hotels({ trip }) {
    const hotels = trip?.tripData?.hotels;

    if (!hotels || hotels.length === 0) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2 className="font-bold text-xl mb-9 mt-4">Recommended Hotels</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                {hotels.map((hotel, index) => (
                    <HotelCardItem  hotel={hotel} />
                ))}
            </div>
        </div>
    );
}

export default Hotels;
