import axios from "axios";

const BASE_URL = 'https://places.googleapis.com/v1/places:searchText';

const config = {
    headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': 'AIzaSyCDFKunWlWF17hUG5MzjZiN7Tp-F3-lkTI',
        // Update: Use a comma-separated string for the field mask
        'X-Goog-FieldMask': [
            'places.photos',
            'places.displayName',
            'places.id'
        ]
    }
};

// Ensure your request body includes the required "query" field.
export const GetPlaceDetails = (data) => axios.post(BASE_URL, data, config);
export const PHOTO_REF_URL = 'https://places.googleapis.com/v1/{NAME}/media?maxHeightPx=600&maxWidthPx=600&key=' + 'AIzaSyCDFKunWlWF17hUG5MzjZiN7Tp-F3-lkTIEY';