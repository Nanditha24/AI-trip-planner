export const SelectTravelsList = [
  {
    id: 1,
    title: "Just Me",
    desc: "A sole travels in exploration",
    icon: "✈️",
    people: "1",
  },
  {
    id: 2,
    title: "A Couple",
    desc: "Two travels in tandem",
    icon: "🥂",
    people: "2 People",
  },
  {
    id: 3,
    title: "Family",
    desc: "A group of fun loving adventure",
    icon: "🏠",
    people: "3 to 5 People",
  },
  {
    id: 4,
    title: "Friends",
    desc: "A bunch of thrill-seekes",
    icon: "🧑‍🤝‍🧑",
    people: "5 to 10 People",
  },
];

export const SelectBudgetOptions = [
  {
    id: 1,
    title: "Cheap",
    desc: "Stay conscious of costs",
    icon: "💴",
  },
  {
    id: 2,
    title: "Moderate",
    desc: "Keep cost on the average side",
    icon: "💰",
  },
  {
    id: 3,
    title: "Luxury",
    desc: "Dont worry about cost",
    icon: "💷",
  },
];

export const AI_PROMPT =
`Generate a travel plan for {location} for {totalDays} days for {traveler} with a {budget} budget. 
The output JSON must strictly follow this structure:

{
  "hotels": [
    {
      "hotelName": "Hotel XYZ",
      "hotelAddress": "123 Street, City, Country",
      "hotelWebsiteUrl": "https://hotelxyz.com",
      "priceRangeINR": "5000-7000",
      "hotelImageUrl": "https://example.com/hotelxyz.jpg",
      "geoCoordinates": { "latitude": 12.3456, "longitude": 78.9101 },
      "rating": 4.5,
      "description": "A luxurious hotel with great views.",
      "officialUrl": "https://booking.com/hotelxyz"
    }
  ],
  "itinerary": {
    "Day 1": [
      {
        "placeName": "Example Place",
        "placeAddress": "456 Road, City, Country",
        "description": "A beautiful tourist attraction.",
        "placeImageUrl": "https://example.com/place.jpg",
        "geoCoordinates": { "latitude": 11.1111, "longitude": 22.2222 },
        "ticketPricingINR": "200",
        "rating": 4.7,
        "travelTimeBetweenLocations": "15 minutes",
        "timeSlot": "9:00 AM - 12:00 PM"
      }
    ]
  }
}

Ensure that:
- The 'hotels' section is an array of hotels.
- The 'itinerary' section follows a 'Day X' format with a list of places.
- Property names match exactly as defined.
- The description should only be a single line `;



