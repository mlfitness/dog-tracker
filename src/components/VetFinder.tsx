"use client";
import React, { useState, useEffect } from 'react';
import TrackingCard from './TrackingCard';
import dynamic from 'next/dynamic';

// Dynamically import MapComponent with no SSR
const MapComponent = dynamic(() => import('./MapComponent'), {
    ssr: false,
    loading: () => <div className="h-[300px] w-full bg-gray-100 animate-pulse rounded-lg flex items-center justify-center">Loading Map...</div>
});

interface VetContact {
    name: string;
    phone: string;
    address: string;
}

interface SearchResult {
    lat: number;
    lon: number;
    name: string;
    display_name: string;
}

const VetFinder = () => {
    const [contact, setContact] = useState<VetContact | null>(null);
    const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
    const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
    const [loading, setLoading] = useState(false);
    const [showMap, setShowMap] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('doggo_vet_contact');
        if (saved) {
            setContact(JSON.parse(saved));
        }
    }, []);

    const handleEditContact = () => {
        const name = prompt("Clinic Name:", contact?.name || "");
        if (name === null) return;
        const phone = prompt("Phone Number:", contact?.phone || "");
        if (phone === null) return;
        const address = prompt("Address:", contact?.address || "");
        if (address === null) return;

        const newContact = { name, phone, address };
        setContact(newContact);
        localStorage.setItem('doggo_vet_contact', JSON.stringify(newContact));
    };

    const getIcon = (type: string) => type === 'vet' ? '🏥' : '🦷';

    const handleSearch = async (type: 'vet' | 'dentist') => {
        setLoading(true);
        setShowMap(true);

        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(async (position) => {
            const { latitude, longitude } = position.coords;
            setUserLocation([latitude, longitude]);

            const query = type === 'vet' ? 'veterinary' : 'veterinary_dentist'; // Nominatim keywords are tricky, 'veterinary' is good.
            // Using a slightly broader query for OSM: 'veterinary' or 'dentist' (but dentist might give human dentists)
            const q = type === 'vet' ? 'veterinary' : 'veterinarian'; // Stick to veterinary/veterinarian for animals. Specific dog dentist is hard in OSM, usually they are vets.

            try {
                // Using OpenStreetMap Nominatim API
                const response = await fetch(
                    `https://nominatim.openstreetmap.org/search?format=json&q=${q}&limit=5&viewbox=${longitude - 0.1},${latitude + 0.1},${longitude + 0.1},${latitude - 0.1}&bounded=1`
                );
                const data = await response.json();

                const results = data.map((item: any) => ({
                    lat: parseFloat(item.lat),
                    lon: parseFloat(item.lon),
                    name: item.name || item.display_name.split(',')[0],
                    display_name: item.display_name
                }));

                setSearchResults(results);
            } catch (error) {
                console.error("Search failed", error);
                alert("Failed to fetch nearby places.");
            } finally {
                setLoading(false);
            }
        }, () => {
            alert("Unable to retrieve your location");
            setLoading(false);
        });
    };

    return (
        <TrackingCard
            title="Vet & Dentist"
            icon="🏥"
            className="border-green-100 col-span-1 md:col-span-2" // Expand to full width if needed, but grid likely constrains it.
            actionLabel={showMap ? "Hide Map" : "Find Nearby"}
            onAction={() => setShowMap(!showMap)}
        >
            <div className="space-y-4">
                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-2">
                    <button
                        onClick={() => handleSearch('vet')}
                        className="bg-green-50 hover:bg-green-100 text-green-700 font-medium py-2 px-3 rounded-lg text-sm transition-colors text-center flex items-center justify-center gap-2"
                    >
                        🏥 Find Vet
                    </button>
                    <button
                        onClick={() => handleSearch('dentist')} // Note: searching 'veterinarian' again for now as generic fallback or specific query
                        className="bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium py-2 px-3 rounded-lg text-sm transition-colors text-center flex items-center justify-center gap-2"
                    >
                        🦷 Find Dentist
                    </button>
                </div>

                {loading && <div className="text-center text-sm text-gray-500 animate-pulse">Locating...</div>}

                {showMap && userLocation && (
                    <div className="mt-4">
                        <MapComponent
                            center={userLocation}
                            zoom={13}
                            markers={searchResults}
                        />
                        <div className="mt-2 space-y-2">
                            {searchResults.map((res, idx) => (
                                <div key={idx} className="text-xs border-b border-gray-100 pb-1">
                                    <span className="font-semibold">{res.name}</span>
                                </div>
                            ))}
                            {searchResults.length === 0 && !loading && <span className="text-xs text-gray-400">No results found nearby.</span>}
                        </div>
                    </div>
                )}

                <hr className="border-dashed border-gray-200" />

                {/* My Vet Section */}
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <h4 className="font-bold text-gray-700 text-sm">My Primary Vet</h4>
                        <button onClick={handleEditContact} className="text-xs text-primary hover:underline">
                            {contact ? 'Edit' : 'Add Info'}
                        </button>
                    </div>

                    {contact ? (
                        <div className="bg-gray-50 p-3 rounded-lg text-sm space-y-1 border border-gray-100">
                            <p className="font-semibold text-gray-800">{contact.name}</p>
                            <p className="text-gray-600">📞 <a href={`tel:${contact.phone}`} className="hover:underline">{contact.phone}</a></p>
                            <p className="text-gray-500 text-xs">📍 {contact.address}</p>
                        </div>
                    ) : (
                        <div
                            onClick={handleEditContact}
                            className="text-gray-400 text-sm italic border border-dashed border-gray-300 rounded-lg p-3 text-center cursor-pointer hover:bg-gray-50 hover:border-gray-400 transition-all"
                        >
                            + Add primary vet details
                        </div>
                    )}
                </div>
            </div>
        </TrackingCard>
    );
};

export default VetFinder;
