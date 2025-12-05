import React, { useEffect, useState } from 'react'
import { GetPlaceDetails, PHOTO_REF_URL } from '../../service/GlobalApi';
import { Link } from 'react-router-dom';

function UserTripCardItem({ trip }) {
    const[photoUrl,setPhotoUrl]=useState();
        useEffect(() => {
            if (trip) {
                GetPlacePhoto();
            }
        }, [trip]);
    
        const GetPlacePhoto = async () => {
            const data = {
                textQuery: trip?.userSelection?.location?.label
            };
            const result = await GetPlaceDetails(data);
            console.log(result.data.places[0].photos[1].name);
            const PhotoUrl=PHOTO_REF_URL.replace('{NAME}',result.data.places[0].photos[1].name);
            setPhotoUrl(PhotoUrl);
        }

    return (
        <Link to={'/view-trip/'+trip?.id}>
        <div className='hover:scale-105 transition-all'>
            <img src={photoUrl ? photoUrl : '/placeholder.jpg'}
                className='object-cover rounded-xl w-full  h-40 md:h-36 md:w-52'
            />
            <div>
                <h2 className='font-bold text-lg text-black'>{trip?.userSelection?.location?.label}</h2>
                <h2 className='text-sm text-gray-500 '>{trip?.userSelection?.noOfDays} days trip with {trip?.userSelection?.budget} budget</h2>
            </div>
        </div>
        </Link>

    )
}

export default UserTripCardItem