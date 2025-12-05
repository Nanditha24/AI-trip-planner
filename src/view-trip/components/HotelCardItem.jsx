import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { GetPlaceDetails, PHOTO_REF_URL } from '../../service/GlobalApi';

function HotelCardItem({ hotel }) {

    const [photoUrl, setPhotoUrl] = useState();

    useEffect(() => {
        if (hotel) {
            GetPlacePhoto();
        }
    }, [hotel]);

    const GetPlacePhoto = async () => {
        try {
            const data = {
                textQuery: hotel.hotelName,
            };
            const result = await GetPlaceDetails(data);

            if (result?.data?.places?.[0]?.photos?.[1]?.name) {
                const photoName = result.data.places[0].photos[0].name;
                const photoUrl = PHOTO_REF_URL.replace('{NAME}', photoName);
                setPhotoUrl(photoUrl);
                console.log(photoUrl);
            } else {
                console.error("Photo not found in API response");
                setPhotoUrl('/placeholder.jpg'); // Fallback image
            }
        } catch (error) {
            console.error("Error fetching place photo:", error.message);
            setPhotoUrl('/placeholder.jpg'); // Fallback image
        }
    };

    return (
        <Link
            to={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                hotel.hotelName + "," + hotel.hotelAddress
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="relative p-4 border rounded-lg shadow-md flex flex-col md:flex-row items-center transition-transform duration-300 hover:scale-105 hover:shadow-xl"
        >
            <p className="absolute -top-4 left-4 bg-white px-3 py-1 rounded-full shadow text-lg font-semibold text-black">
                🏨 Hotel
            </p>
            <img
                src={photoUrl ? photoUrl : '/placeholder.jpg'}
                alt={hotel.HotelName}
                className="w-full md:w-1/2 h-36 object-cover rounded-lg md:mr-4"
            />
            <div className="w-full md:w-2/3">
                <h3 className="text-black text-lg font-semibold mb-2">{hotel.hotelName}</h3>
                <p className="text-gray-600 mb-2">{hotel.description}</p>

                <p className="text-black mb-1">
                    Price 💰: ₹{hotel.priceRangeINR}
                </p>

                <p className="text-black text-sm mb-1">
                    ⭐ {hotel.rating} stars
                </p>
                <p className="text-gray-500 text-sm mt-2">{hotel.hotelAddress}</p>
            </div>
        </Link>
    )
}

export default HotelCardItem