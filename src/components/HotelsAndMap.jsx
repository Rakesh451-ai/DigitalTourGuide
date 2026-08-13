import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Hotel, Star, Navigation, ExternalLink, CheckCircle, Wifi, Coffee, Sparkles, X } from 'lucide-react';
import L from 'leaflet';
import confetti from 'canvas-confetti';

export default function HotelsAndMap({ spot }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [selectedHotelForBooking, setSelectedHotelForBooking] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const hotels = spot?.hotels || [];
  const spotCoords = spot?.coords || { lat: 27.1751, lng: 78.0421 };

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Destroy previous instance if re-rendering
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
    }

    // Custom Icons
    const monumentIcon = L.divIcon({
      className: 'custom-monument-marker',
      html: `<div style="background-color:#e5b238; color:#0f172a; border:2px solid #fff; border-radius:50%; width:32px; height:32px; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:16px; box-shadow:0 0 15px rgba(229,178,56,0.8);">🏛️</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });

    const hotelIcon = L.divIcon({
      className: 'custom-hotel-marker',
      html: `<div style="background-color:#3b82f6; color:#fff; border:2px solid #fff; border-radius:50%; width:28px; height:28px; display:flex; align-items:center; justify-content:center; font-size:14px; box-shadow:0 0 10px rgba(59,130,246,0.8);">🏨</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

    const map = L.map(mapContainerRef.current, {
      center: [spotCoords.lat, spotCoords.lng],
      zoom: 14,
      zoomControl: true
    });

    // Dark Map Tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
      maxZoom: 19
    }).addTo(map);

    // Add Monument Marker
    L.marker([spotCoords.lat, spotCoords.lng], { icon: monumentIcon })
      .addTo(map)
      .bindPopup(`<b>${spot.name}</b><br/>${spot.location}`)
      .openPopup();

    // Add Hotels Markers
    hotels.forEach(h => {
      if (h.coords) {
        L.marker([h.coords.lat, h.coords.lng], { icon: hotelIcon })
          .addTo(map)
          .bindPopup(`<b>${h.name}</b><br/>₹${h.pricePerNight}/night • ${h.distance}`);
      }
    });

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [spot]);

  const handleBookHotel = () => {
    setBookingSuccess(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="glass-card p-6 border-slate-700/80 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge badge-gold">Interactive Map & Stays</span>
            <span className="text-xs text-slate-400">• GPS Verified Locations</span>
          </div>
          <h3 className="font-serif font-bold text-xl text-white mt-1">
            Nearby Stays & Mapping Location for {spot.name}
          </h3>
          <p className="text-xs text-slate-400">
            View heritage hotels, budget stays, and open directly in Google Maps for live navigation
          </p>
        </div>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${spotCoords.lat},${spotCoords.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline text-xs text-amber-400 border-amber-500/40 hover:bg-amber-500/10 flex items-center gap-2 self-start sm:self-auto"
        >
          <Navigation className="w-4 h-4" /> Open in Google Maps <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Map Element */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-xl">
        <div ref={mapContainerRef} className="w-full h-80 z-10" />
      </div>

      {/* Hotel Cards List */}
      <div>
        <h4 className="text-sm font-serif font-bold text-white mb-4 flex items-center gap-2">
          <Hotel className="w-4 h-4 text-amber-400" /> Premium & Heritage Stays Near Monument
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hotels.map(h => (
            <div
              key={h.id}
              className="bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 rounded-2xl overflow-hidden flex flex-col justify-between transition-all group"
            >
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={h.image}
                    alt={h.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur px-2.5 py-1 rounded-full text-xs font-bold text-amber-400 border border-amber-500/30 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {h.rating}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-slate-950/90 backdrop-blur px-2.5 py-1 rounded-lg text-[11px] text-slate-300 font-semibold border border-slate-700 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-amber-400" /> {h.distance}
                  </div>
                </div>

                <div className="p-4">
                  <h5 className="font-serif font-bold text-base text-white group-hover:text-amber-400 transition-colors">
                    {h.name}
                  </h5>
                  <p className="text-xs text-slate-400 mt-1">{h.address}</p>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {h.amenities.map((am, idx) => (
                      <span key={idx} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700">
                        {am}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price & Book */}
              <div className="p-4 pt-0 flex items-center justify-between border-t border-slate-800/80 mt-2">
                <div>
                  <span className="text-[10px] text-slate-400">Starting from</span>
                  <div className="text-base font-extrabold text-amber-400 font-serif">
                    ₹{h.pricePerNight.toLocaleString()} <span className="text-xs font-sans text-slate-400">/ night</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedHotelForBooking(h);
                    setBookingSuccess(false);
                  }}
                  className="btn-primary text-xs py-2 px-4"
                >
                  Reserve Room
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Hotel Booking Modal */}
      {selectedHotelForBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-md p-6 relative shadow-2xl">
            <button
              onClick={() => setSelectedHotelForBooking(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {!bookingSuccess ? (
              <div>
                <h3 className="font-serif font-bold text-xl text-white mb-1">
                  Book Room at {selectedHotelForBooking.name}
                </h3>
                <p className="text-xs text-slate-400 mb-4">{selectedHotelForBooking.distance}</p>

                <div className="space-y-3 mb-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Check-in Date</label>
                    <input type="date" defaultValue="2026-08-14" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Check-out Date</label>
                    <input type="date" defaultValue="2026-08-16" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white" />
                  </div>

                  <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between text-xs">
                    <span className="text-slate-400">Total Price (2 Nights + Tax):</span>
                    <span className="font-serif font-bold text-amber-400 text-sm">
                      ₹{(selectedHotelForBooking.pricePerNight * 2 * 1.12).toLocaleString()}
                    </span>
                  </div>
                </div>

                <button onClick={handleBookHotel} className="w-full btn-primary text-xs py-3">
                  Confirm Instant Stay Reservation
                </button>
              </div>
            ) : (
              <div className="text-center py-4">
                <CheckCircle className="w-14 h-14 text-emerald-400 mx-auto mb-3 animate-bounce" />
                <h3 className="font-serif font-bold text-xl text-white">Hotel Reserved Successfully!</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Reservation confirmed at <b>{selectedHotelForBooking.name}</b>. Booking details sent via SMS & WhatsApp.
                </p>
                <button
                  onClick={() => setSelectedHotelForBooking(null)}
                  className="mt-5 w-full btn-primary text-xs"
                >
                  Close
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
