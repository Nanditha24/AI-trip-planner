import { collection, getDocs, query, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { useNavigation } from 'react-router-dom';
import { db } from '../service/firebaseConfig';
import UserTripCardItem from './components/UserTripCardItem';

function MyTrips() {

    const navigation = useNavigation();
    const [userTrips, setUserTrips] = useState([]);

    useEffect(() => {
        GetuserTrips();
    }, []);

    const GetuserTrips = async () => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user) {
            navigation('/');
            return;
        }

        // Only fetch the data if userTrips is empty to avoid redundant fetch
        if (userTrips.length === 0) {
            const q = query(collection(db, 'TravelPlanner'), where('userEmail', '==', user?.email));
            const querySnapshot = await getDocs(q);

            const trips = [];
            querySnapshot.forEach((doc) => {
                console.log(doc.id, " => ", doc.data());
                trips.push(doc.data());
            });

            // Set the state with the fetched data
            setUserTrips(trips);
        }
    }

    return (
        <div className='sm:px-10 md:px-32 lg:px-56 xl:px-10 px-5 mt-10 mb-10'> {/* Added mb-10 */}
            <h2 className='font-bold text-3xl mb-10'>
                My Trips
            </h2>

            <div className='grid grid-cols-2 mt-3 md:grid-cols-4 gap-5 gap-y-7'>
                {userTrips.map((trip, index) => (
                    <UserTripCardItem key={index} trip={trip} />
                ))}
            </div>
        </div>
    );
}

export default MyTrips;
