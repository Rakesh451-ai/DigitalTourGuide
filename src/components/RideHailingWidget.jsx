import React, { useState } from 'react';
import { Car, Navigation, ExternalLink, ShieldCheck, Clock, MapPin, Zap, CheckCircle } from 'lucide-react';

export default function RideHailingWidget({ spot }) {
  const [selectedService, setSelectedService] = useState('uber'); // 'uber', 'ola', 'rapido'
  const [rideBooked, setRideBooked] = useState(false);
  const [bookedDetails, setBookedDetails] = useState(null);

  const fares = spot?.transportFares || {
    uber: { app: "Uber", mini: 140, sedan: 210, auto: 90, duration: "12 mins" },
    ola: { app: "Ola", mini: 135, prime: 205, auto: 85, duration: "14 mins" },
    rapido: { app: "Rapido", bike: 45, auto: 80, duration: "10 mins" },
    nearestTransit: "Nearest Railway Station (5 km) | City Bus Stop (300m)"
  };

  const handleBookRide = (provider, rideType, price, duration) => {
    setBookedDetails({ provider, rideType, price, duration });
    setRideBooked(true);
  };

  return (
    <div className="glass-card p-6 border-slate-700/80">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge badge-gold">Interlinked Travelling Apps</span>
            <span className="text-xs text-slate-400">• Real-Time Fare Engine</span>
          </div>
          <h3 className="font-serif font-bold text-xl text-white mt-1">
            Book Cab, Auto & Bike Rides to {spot.name}
          </h3>
          <p className="text-xs text-slate-400">
            Compare prices across Ola, Uber & Rapido with direct deep-link booking to monument gates
          </p>
        </div>
      </div>

      {/* Transit Information */}
      <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-xl mb-6 flex items-center gap-3">
        <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg shrink-0">
          <Navigation className="w-5 h-5" />
        </div>
        <div className="text-xs">
          <span className="font-semibold text-slate-200 block">Public Transit & Railway Connectivity:</span>
          <span className="text-slate-400">{fares.nearestTransit}</span>
        </div>
      </div>

      {/* Provider Selector Tabs */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <button
          onClick={() => setSelectedService('uber')}
          className={`p-3.5 rounded-2xl border text-left transition-all ${
            selectedService === 'uber'
              ? 'bg-slate-800 border-amber-500 text-white shadow-lg'
              : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold text-sm text-white">Uber</span>
            <span className="text-[10px] bg-slate-700 px-2 py-0.5 rounded text-slate-300">Cab / Auto</span>
          </div>
          <p className="text-xs text-amber-400 mt-1 font-semibold">Est: {fares.uber.duration}</p>
        </button>

        <button
          onClick={() => setSelectedService('ola')}
          className={`p-3.5 rounded-2xl border text-left transition-all ${
            selectedService === 'ola'
              ? 'bg-slate-800 border-amber-500 text-white shadow-lg'
              : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold text-sm text-white">Ola</span>
            <span className="text-[10px] bg-slate-700 px-2 py-0.5 rounded text-slate-300">Mini / Prime</span>
          </div>
          <p className="text-xs text-amber-400 mt-1 font-semibold">Est: {fares.ola.duration}</p>
        </button>

        <button
          onClick={() => setSelectedService('rapido')}
          className={`p-3.5 rounded-2xl border text-left transition-all ${
            selectedService === 'rapido'
              ? 'bg-slate-800 border-amber-500 text-white shadow-lg'
              : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold text-sm text-white">Rapido</span>
            <span className="text-[10px] bg-slate-700 px-2 py-0.5 rounded text-slate-300">Bike / Auto</span>
          </div>
          <p className="text-xs text-amber-400 mt-1 font-semibold">Est: {fares.rapido.duration}</p>
        </button>
      </div>

      {/* Ride Options Display */}
      <div className="space-y-3">
        {selectedService === 'uber' && (
          <>
            <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-white font-bold text-sm">🛺</div>
                <div>
                  <h5 className="font-semibold text-white text-sm">Uber Auto</h5>
                  <p className="text-xs text-slate-400">{fares.uber.duration} away • 3 seats</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-serif font-bold text-base text-amber-400">₹{fares.uber.auto}</span>
                <button
                  onClick={() => handleBookRide('Uber', 'Auto', fares.uber.auto, fares.uber.duration)}
                  className="btn-primary text-xs py-2 px-3"
                >
                  Book Auto
                </button>
              </div>
            </div>

            <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-white font-bold text-sm">🚗</div>
                <div>
                  <h5 className="font-semibold text-white text-sm">UberGo Mini</h5>
                  <p className="text-xs text-slate-400">{fares.uber.duration} away • AC Hatchback</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-serif font-bold text-base text-amber-400">₹{fares.uber.mini}</span>
                <button
                  onClick={() => handleBookRide('Uber', 'UberGo', fares.uber.mini, fares.uber.duration)}
                  className="btn-primary text-xs py-2 px-3"
                >
                  Book Mini
                </button>
              </div>
            </div>
          </>
        )}

        {selectedService === 'ola' && (
          <>
            <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-white font-bold text-sm">🛺</div>
                <div>
                  <h5 className="font-semibold text-white text-sm">Ola Auto</h5>
                  <p className="text-xs text-slate-400">{fares.ola.duration} away • Doorstep pickup</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-serif font-bold text-base text-amber-400">₹{fares.ola.auto}</span>
                <button
                  onClick={() => handleBookRide('Ola', 'Auto', fares.ola.auto, fares.ola.duration)}
                  className="btn-primary text-xs py-2 px-3"
                >
                  Book Auto
                </button>
              </div>
            </div>

            <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-white font-bold text-sm">🚘</div>
                <div>
                  <h5 className="font-semibold text-white text-sm">Ola Prime Sedan</h5>
                  <p className="text-xs text-slate-400">{fares.ola.duration} away • Top Rated Drivers</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-serif font-bold text-base text-amber-400">₹{fares.ola.prime}</span>
                <button
                  onClick={() => handleBookRide('Ola', 'Prime Sedan', fares.ola.prime, fares.ola.duration)}
                  className="btn-primary text-xs py-2 px-3"
                >
                  Book Sedan
                </button>
              </div>
            </div>
          </>
        )}

        {selectedService === 'rapido' && (
          <>
            <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-white font-bold text-sm">🛵</div>
                <div>
                  <h5 className="font-semibold text-white text-sm">Rapido Bike Taxi</h5>
                  <p className="text-xs text-slate-400">Fastest solo ride • {fares.rapido.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-serif font-bold text-base text-amber-400">₹{fares.rapido.bike}</span>
                <button
                  onClick={() => handleBookRide('Rapido', 'Bike Taxi', fares.rapido.bike, fares.rapido.duration)}
                  className="btn-primary text-xs py-2 px-3"
                >
                  Book Bike
                </button>
              </div>
            </div>

            <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-white font-bold text-sm">🛺</div>
                <div>
                  <h5 className="font-semibold text-white text-sm">Rapido Auto</h5>
                  <p className="text-xs text-slate-400">{fares.rapido.duration} away • Low Fare</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-serif font-bold text-base text-amber-400">₹{fares.rapido.auto}</span>
                <button
                  onClick={() => handleBookRide('Rapido', 'Auto', fares.rapido.auto, fares.rapido.duration)}
                  className="btn-primary text-xs py-2 px-3"
                >
                  Book Auto
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Confirmation Modal */}
      {rideBooked && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-sm p-6 text-center shadow-2xl">
            <CheckCircle className="w-14 h-14 text-emerald-400 mx-auto mb-2 animate-bounce" />
            <h4 className="font-serif font-bold text-lg text-white">Ride Requested!</h4>
            <p className="text-xs text-slate-300 mt-1">
              Opening <b>{bookedDetails?.provider}</b> app to complete pickup for <b>{bookedDetails?.rideType}</b> to {spot.name}.
            </p>
            <div className="mt-3 p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-amber-400">
              Estimated Fare: ₹{bookedDetails?.price} • {bookedDetails?.duration}
            </div>
            <button
              onClick={() => setRideBooked(false)}
              className="mt-5 w-full btn-primary text-xs"
            >
              Done
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
