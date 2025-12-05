import { doc, getDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../../service/firebaseConfig";
import { toast } from "sonner";
// Fix imports to use correct paths
import InfoSection from "../components/InfoSection";
import Hotels from "../components/Hotels";
import PlacesToVisit from "../components/PlacesToVisit.jsx";
import Footer from "../components/Footer";

function ViewTrip() {
    const { tripId } = useParams();
    const [trip, setTrip] = useState([]);

    useEffect(() => {
        tripId && GetTripData();
    }, [tripId]);

    const GetTripData = async () => {
        // Change collection name to match what we're using in CreateTrip
        const docRef = doc(db, "TravelPlanner", tripId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            console.log("Document:", docSnap.data());
            setTrip(docSnap.data());
        } else {
            console.log("No such Document");
            toast("No Trip Found");
        }
    };

    return (
        <div className="p-10 md:px-10 lg:px-44 xl:px-66">
            {/*Information Section */}
            <InfoSection trip={trip} />

            {/* Recommend Hotels*/}
            <Hotels trip={trip} />

            {/* Daily plans*/}
            <PlacesToVisit trip={trip} />

            {/* Footer */}
            <Footer />
        </div>
    );
}

export default ViewTrip;