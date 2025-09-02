import { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const MapView = () => {
    function LocationMarker() {
        const [position, setPosition] = useState(null)
        const map = useMapEvents({
            click() {
                map.locate();
            },

            locationfound(location: any) {
                setPosition(location.latlng);
                map.flyTo(location.latlng, map.getZoom());
            },
        })

        return position === null ? null : (
            <Marker position={position}>
                <Popup>You are here</Popup>
            </Marker>
        )
    }

  // Ciudad Obregon, Sonora, Mexico: 27.4860° N, 109.9400° W
  return (
    <MapContainer 
        center={[27.486, -109.94]} 
        zoom={13}  
        scrollWheelZoom={true} 
        style={{ height: '700px', width: '1200px' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
      />      
      <LocationMarker />
    </MapContainer>
  );
};

export default MapView;
