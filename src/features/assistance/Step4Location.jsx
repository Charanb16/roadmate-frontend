import React, { useState } from 'react';
import { LocationPickerMap } from '../../components/map/LocationPickerMap';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Locate, MapPin, ArrowRight, ArrowLeft } from 'lucide-react';

export function Step4Location({ location, onLocationChange, onNext, onBack, isSubmitting, problem }) {
  const [landmark, setLandmark] = useState(location.address || '');

  const [geoError, setGeoError] = useState('');

  const useMyLocation = () => {
    if (!navigator.geolocation) return setGeoError('Location is not available. Tap the map instead.');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setGeoError('');
        onLocationChange({ ...location, latitude: coords.latitude, longitude: coords.longitude, accuracy: Math.round(coords.accuracy), confirmed: true });
      },
      () => setGeoError('Could not get your location. Tap the map instead.'),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleMapPin = (lat, lng) => {
    onLocationChange({
      ...location,
      latitude: lat,
      longitude: lng,
      confirmed: true,
      address: `GPS Pin (${lat.toFixed(4)}, ${lng.toFixed(4)})`
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-100 mb-1">Step 4: Where is your vehicle stranded?</h2>
        <p className="text-xs text-slate-400">Roadmate connects you with specialists on city streets, expressways, and remote highways.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LocationPickerMap
            location={location}
            onLocationSelect={handleMapPin}
            className="h-80 w-full rounded-2xl overflow-hidden shadow-xl"
          />
        </div>

        <div className="bg-road-900/80 p-5 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-safety-400" />
              <span>Location Telemetry</span>
            </h4>

            <Button variant="secondary" size="sm" onClick={useMyLocation} leftIcon={<Locate className="w-4 h-4" />}>
              Use my location
            </Button>
            {geoError && <p className="text-xs text-amber-400">{geoError}</p>}

            <Input
              label="Highway Landmark / Street Address"
              placeholder="e.g. NH-16 Anandapuram Toll KM 42"
              value={landmark}
              onChange={(e) => {
                setLandmark(e.target.value);
                onLocationChange({ ...location, address: e.target.value });
              }}
              helperText="Add nearest milestone, toll plaza, bridge, or fuel station."
            />

            <div className="p-3 bg-road-950 rounded-xl border border-slate-800 space-y-1 font-mono text-[11px] text-slate-400">
              <div className="flex justify-between">
                <span>Latitude:</span>
                <span className="text-slate-200 font-semibold">{location.latitude?.toFixed(5)}</span>
              </div>
              <div className="flex justify-between">
                <span>Longitude:</span>
                <span className="text-slate-200 font-semibold">{location.longitude?.toFixed(5)}</span>
              </div>
              <div className="flex justify-between">
                <span>GPS Accuracy:</span>
                <span className="text-emerald-400 font-semibold">{location.accuracy ? `±${location.accuracy} meters` : 'not measured'}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 text-xs text-slate-400 leading-relaxed">
            The nearest free mechanic within <b>8 km</b> gets your request. {problem && <>Fixed price: <b>₹{problem.price}</b>. Parts are extra only if fitted, at the listed prices.</>}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <Button variant="secondary" onClick={onBack} leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back
        </Button>
        <Button
          variant="primary"
          size="lg"
          onClick={onNext}
          disabled={!location.confirmed}
          isLoading={isSubmitting}
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          Request Assistance
        </Button>
      </div>
    </div>
  );
}
