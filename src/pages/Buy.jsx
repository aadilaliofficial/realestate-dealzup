import { useEffect, useState } from "react";
import axios from "axios";

export default function Buy() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    axios
      .get("https://68b826bcb715405043274639.mockapi.io/api/properties/PropertyListing")
      .then((res) => setProperties(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="px-6 py-10">
      <h2 className="text-2xl font-bold mb-6">Available Properties For Sale</h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <div
            key={property.id}
            className="border rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={property.image}
              alt={property.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{property.name}</h3>
              <p className="text-sm text-gray-600">
                {property.buildingNumber} {property.cardinalDirection},{" "}
                {property.city}, {property.state}, {property.country}
              </p>
              <p className="mt-2 text-sm">
                <span className="font-medium">Owner:</span> {property.ownerName}
              </p>
              <p className="text-sm">
                <span className="font-medium">Contact:</span>{" "}
                {property.contactNumber}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Listed on: {new Date(property.createdAt).toLocaleDateString()}
              </p>

              <button className="mt-4 w-full bg-blue-900 text-white py-2 rounded-lg">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
