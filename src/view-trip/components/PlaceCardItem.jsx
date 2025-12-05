import React, { useEffect, useState } from 'react'
import { GetPlaceDetails, PHOTO_REF_URL } from '../../service/GlobalApi';
import { Link } from 'react-router-dom';


function PlaceCardItem({ place }) {

    const [photoUrl, setPhotoUrl] = useState();
    useEffect(() => {
        if (place) {
            GetPlacePhoto();
        }
    }, [place]);

    const GetPlacePhoto = async () => {
        const data = {
            textQuery: place.placeName
        };
        const result = await GetPlaceDetails(data);
        const PhotoUrl = PHOTO_REF_URL.replace('{NAME}', result.data.places[0].photos[1].name);
        setPhotoUrl(PhotoUrl);
        console.log(PhotoUrl);
    }

    return (
        <Link
            to={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                place.placeName + ", " + place.placeAddress
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="relative p-4 border rounded-lg shadow-md flex flex-col md:flex-row items-center transition-transform duration-300 hover:scale-105 hover:shadow-xl"
        >
            <p className="absolute -top-7 left-5 bg-white px-2 py-1 rounded-full shadow text-lg font-normal text-blue-900">
                🕒 Time Slot: {place.timeSlot}
            </p>

            <img
                src={photoUrl ? photoUrl : '/placeholder.jpg'}
                alt={place.placeName}
                className="w-full object-cover h-40 rounded-lg md:h-36 md:w-48"
            />

            <div className="w-full md:w-2/3">
                <h3 className="text-black text-lg font-bold mb-2 ms-4">
                    {place.placeName}
                </h3>
                <p className="text-gray-600 mb-2 ms-4">
                    {place.description}
                </p>
                <p className="text-black text-sm mb-1 ms-4">
                    🎟 : {place.ticketPricingINR > 0 ? `₹${place.ticketPricingINR}` : 'Free entry'}
                </p>
                <p className="text-black text-sm mb-1 ms-4">
                    ⭐ {place.rating} stars
                </p>
            </div>
        </Link>

    )
}

export default PlaceCardItem