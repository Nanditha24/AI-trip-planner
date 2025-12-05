import React from "react";
import { Link } from "react-router-dom";
import PlaceCardItem from "./PlaceCardItem";

function PlacesToVisit({ trip }) {
    if (!trip?.tripData?.itinerary) {
        return <div>Loading...</div>;
    }

    
    const days = Object.keys(trip.tripData.itinerary).sort((a, b) => {
        
        const dayA = parseInt(a.match(/\d+/)[0]);
        const dayB = parseInt(b.match(/\d+/)[0]);
        
        return dayA - dayB;
    });

    return (
        <div className="mt-10">
            <h2 className="font-bold text-xl mb-7">Places to Visit</h2>
            {days.map((day, index) => {
                const places = trip.tripData.itinerary[day];
                const dayNumber = day.match(/\d+/); // Extract the number of the day

                return (
                    <div key={index} className="mb-6">
                        <h2 className="font-semibold text-lg mb-8">
                            {"Day " + (dayNumber ? dayNumber[0] : "")}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                            {places.map((place, i) => (
                                <PlaceCardItem key={i} place={place} />
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default PlacesToVisit;
