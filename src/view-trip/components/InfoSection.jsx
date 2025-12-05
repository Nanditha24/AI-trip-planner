import React, { useEffect, useState } from "react"; // Add useEffect import
import { Button } from "../../components/ui/button";
import { BsFillSendFill } from "react-icons/bs";
import { GetPlaceDetails,PHOTO_REF_URL} from "../../service/GlobalApi";



function InfoSection({ trip }) {

    const[photoUrl,setPhotoUrl]=useState();
    useEffect(() => {
        if (trip) {
            GetPlacePhoto();
        }
    }, [trip]);
    ;
    const GetPlacePhoto = async () => {
        const data = {
            textQuery: trip?.userSelection?.location?.label
        };
        const result = await GetPlaceDetails(data);
        const PhotoUrl=PHOTO_REF_URL.replace('{NAME}',result.data.places[0].photos[6].name);
        setPhotoUrl(PhotoUrl);
        console.log(PhotoUrl);
    }

    return (
        <div>
            <img
                src={photoUrl?photoUrl:'/placeholder.jpg'}
                className="h-[340px] w-full object-cover rounded-xl"
            />

            <div className="flex justify-between items-center">
                <div className="my-5 flex flex-col gap-2">
                    <h2 className="font-bold text-2xl">
                        {trip?.userSelection?.location?.label}
                    </h2>
                    <div className="flex gap-5">
                        <h2 className="p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-md md:text-md">
                            📆 {trip.userSelection?.noOfDays} Day
                        </h2>

                        <h2 className="p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-md md:text-md">
                            💸 {trip.userSelection?.budget} Budget
                        </h2>

                        <h2 className="p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-md md:text-md">
                            🍻 No of Traveler: {trip.userSelection?.traveler}
                        </h2>
                    </div>
                </div>
                <Button>
                    {" "}
                    <BsFillSendFill />
                </Button>
            </div>
        </div>
    );
}

export default InfoSection;



