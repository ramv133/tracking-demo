import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Custom vehicle icon
const vehicleIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZGYwYzBjIiB2ZXJzaW9uPSIxLjEiIGlkPSJDYXBhXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHZpZXdCb3g9IjAgMCAzMS40NDUgMzEuNDQ1IiB4bWw6c3BhY2U9InByZXNlcnZlIj48ZyBpZD0iU1ZHUmVwb19iZ0NhcnJpZXIiIHN0cm9rZS13aWR0aD0iMCI+PC9nPjxnIGlkPSJTVkdSZXBvX3RyYWNlckNhcnJpZXIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PC9nPjxnIGlkPSJTVkdSZXBvX2ljb25DYXJyaWVyIj4gPGc+IDxnPiA8cGF0aCBkPSJNNy41OTIsMTYuODZjLTEuNzcsMC0zLjIwMywxLjQzNC0zLjIwMywzLjIwNHMxLjQzNCwzLjIwNCwzLjIwMywzLjIwNGMxLjc2OCwwLDMuMjAzLTEuNDM0LDMuMjAzLTMuMjA0IFM5LjM2LDE2Ljg2LDcuNTkyLDE2Ljg2eiBNNy41OTIsMjEuMDMyYy0wLjUzMiwwLTAuOTY4LTAuNDM0LTAuOTY4LTAuOTY3czAuNDM2LTAuOTY3LDAuOTY4LTAuOTY3IGMwLjUzMSwwLDAuOTY2LDAuNDM0LDAuOTY2LDAuOTY3UzguMTI0LDIxLjAzMiw3LjU5MiwyMS4wMzJ6Ij48L3BhdGg+IDxwYXRoIGQ9Ik0zMC45MTUsMTcuNDM5bC0wLjUyNC00LjI2MmMtMC4xMDMtMC44MTgtMC44MTgtMS40MTgtMS42NDMtMS4zNzNMMjcuNiwxMS44NjhsLTMuNTY0LTMuMjExIGMtMC4zNDQtMC4zMDktMC43ODctMC40NzktMS4yNDktMC40NzlsLTcuMjQxLTAuMDAxYy0xLjYyNSwwLTMuMjAxLDAuNTU1LTQuNDY4LDEuNTczbC00LjA0LDMuMjQ2bC01LjQzMywxLjM1OCBjLTAuNjk4LDAuMTc0LTEuMTg4LDAuODAyLTEuMTg4LDEuNTIxdjEuNTY2QzAuMTg3LDE3LjQ0LDAsMTcuNjI2LDAsMTcuODU2djIuMDcxYzAsMC4yOTUsMC4yMzksMC41MzQsMC41MzQsMC41MzRoMy4wNjcgYy0wLjAxMy0wLjEzMy0wLjA0LTAuMjYtMC4wNC0wLjM5NmMwLTIuMjI3LDEuODA0LTQuMDI5LDQuMDMtNC4wMjlzNC4wMjksMS44MDIsNC4wMjksNC4wMjljMCwwLjEzNy0wLjAyOCwwLjI2NC0wLjA0MSwwLjM5NiBoOC40OTNjLTAuMDEyLTAuMTMzLTAuMDM5LTAuMjYtMC4wMzktMC4zOTZjMC0yLjIyNywxLjgwNC00LjAyOSw0LjAyOS00LjAyOWMyLjIyNywwLDQuMDI4LDEuODAyLDQuMDI4LDQuMDI5IGMwLDAuMTM3LTAuMDI2LDAuMjY0LTAuMDQsMC4zOTZoMi44NjFjMC4yOTUsMCwwLjUzMy0wLjIzOSwwLjUzMy0wLjUzNHYtMS45NTNDMzEuNDQ5LDE3LjY4LDMxLjIxLDE3LjQzOSwzMC45MTUsMTcuNDM5eiBNMjAuMTY4LDEyLjIwMmwtMTAuMTAyLDAuNTExTDEyLDExLjE1OGMxLjA1MS0wLjg0NSwyLjM1Ny0xLjMwNSwzLjcwNi0xLjMwNWg0LjQ2MlYxMi4yMDJ6IE0yMS44NDYsMTIuMTE3VjkuODU0aDAuNjU3IGMwLjIyOCwwLDAuNDQ3LDAuMDg0LDAuNjE2LDAuMjM3bDIuMDYyLDEuODU2TDIxLjg0NiwxMi4xMTd6Ij48L3BhdGg+IDxwYXRoIGQ9Ik0yNC4wNjQsMTYuODZjLTEuNzcsMC0zLjIwMywxLjQzNC0zLjIwMywzLjIwNHMxLjQzNCwzLjIwNCwzLjIwMywzLjIwNGMxLjc2OSwwLDMuMjAzLTEuNDM0LDMuMjAzLTMuMjA0IFMyNS44MzMsMTYuODYsMjQuMDY0LDE2Ljg2eiBNMjQuMDY0LDIxLjAzMmMtMC41MzMsMC0wLjk2Ny0wLjQzNC0wLjk2Ny0wLjk2N3MwLjQzNC0wLjk2NywwLjk2Ny0wLjk2NyBjMC41MzEsMCwwLjk2NywwLjQzNCwwLjk2NywwLjk2N1MyNC41OTYsMjEuMDMyLDI0LjA2NCwyMS4wMzJ6Ij48L3BhdGg+IDwvZz4gPC9nPiA8L2c+PC9zdmc+',
  iconSize: [32, 32],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12],
});

// Predefined route coordinates (simulating a city route)
const routeCoordinates = [
  [40.7128, -74.0060], // New York
  [40.7589, -73.9851], // Times Square
  [40.7614, -73.9776], // Central Park South
  [40.7829, -73.9654], // Upper West Side
  [40.7893, -73.9441], // Upper East Side
  [40.7736, -73.9566], // Central Park North
  [40.7505, -73.9934], // Hell's Kitchen
  [40.7282, -74.0776], // Jersey City
  [40.7128, -74.0060], // Back to start
];

// Component to handle map view updates
function MapController({ center }) {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  
  return null;
}

function VehicleTrackingMap() {
  const [currentPosition, setCurrentPosition] = useState(0);
  const [vehicleData, setVehicleData] = useState({
    lat: routeCoordinates[0][0],
    lng: routeCoordinates[0][1],
    speed: 0,
    heading: 0,
    timestamp: new Date().toLocaleTimeString(),
  });
  const [isTracking, setIsTracking] = useState(false);
  const [visitedPath, setVisitedPath] = useState([routeCoordinates[0]]);
  const intervalRef = useRef(null);

  // Calculate bearing between two points
  const calculateBearing = (start: number[], end: number[]) => {
    const startLat = start[0] * Math.PI / 180;
    const startLng = start[1] * Math.PI / 180;
    const endLat = end[0] * Math.PI / 180;
    const endLng = end[1] * Math.PI / 180;

    const dLng = endLng - startLng;

    const y = Math.sin(dLng) * Math.cos(endLat);
    const x = Math.cos(startLat) * Math.sin(endLat) - Math.sin(startLat) * Math.cos(endLat) * Math.cos(dLng);

    const bearing = Math.atan2(y, x) * 180 / Math.PI;
    return (bearing + 360) % 360;
  };

  // Calculate distance between two points (in km)
  const calculateDistance = (start: number[], end: number[]) => {
    const R = 6371; // Earth's radius in km
    const dLat = (end[0] - start[0]) * Math.PI / 180;
    const dLng = (end[1] - start[1]) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(start[0] * Math.PI / 180) * Math.cos(end[0] * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // Interpolate between two points
  const interpolatePosition = (start: number[], end: number[], progress: number) => {
    const lat = start[0] + (end[0] - start[0]) * progress;
    const lng = start[1] + (end[1] - start[1]) * progress;
    return [lat, lng];
  };

  const startTracking = () => {
    setIsTracking(true);
    let segmentProgress = 0;
    let currentSegment = 0;

    intervalRef.current = setInterval(() => {
      const segmentDuration = 3000; // 3 seconds per segment
      const updateInterval = 100; // Update every 100ms
      const progressIncrement = updateInterval / segmentDuration;

      segmentProgress += progressIncrement;

      if (segmentProgress >= 1) {
        segmentProgress = 0;
        currentSegment = (currentSegment + 1) % (routeCoordinates.length - 1);
      }

      const currentPoint = routeCoordinates[currentSegment];
      const nextPoint = routeCoordinates[currentSegment + 1];
      const interpolatedPosition = interpolatePosition(currentPoint, nextPoint, segmentProgress);

      const speed = Math.random() * 20 + 30; // Random speed between 30-50 km/h
      const heading = calculateBearing(currentPoint, nextPoint);

      setVehicleData({
        lat: interpolatedPosition[0],
        lng: interpolatedPosition[1],
        speed: speed.toFixed(1),
        heading: heading.toFixed(0),
        timestamp: new Date().toLocaleTimeString(),
      });

      setCurrentPosition(currentSegment + segmentProgress);
      
      // Update visited path
      setVisitedPath(prev => {
        const newPath = [...prev];
        if (newPath.length === 0 || 
            calculateDistance(newPath[newPath.length - 1], interpolatedPosition) > 0.05) {
          newPath.push(interpolatedPosition);
        }
        return newPath;
      });
    }, 100);
  };

  const stopTracking = () => {
    setIsTracking(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const resetTracking = () => {
    stopTracking();
    setCurrentPosition(0);
    setVehicleData({
      lat: routeCoordinates[0][0],
      lng: routeCoordinates[0][1],
      speed: 0,
      heading: 0,
      timestamp: new Date().toLocaleTimeString(),
    });
    setVisitedPath([routeCoordinates[0]]);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full h-screen flex flex-col bg-gray-100">
      {/* Control Panel */}
      <div className="bg-white shadow-md p-4 z-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            <button
              onClick={startTracking}
              disabled={isTracking}
              className={`px-4 py-2 rounded-md font-medium ${
                isTracking 
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                  : 'bg-green-500 text-white hover:bg-green-600'
              }`}
            >
              Start Tracking
            </button>
            <button
              onClick={stopTracking}
              disabled={!isTracking}
              className={`px-4 py-2 rounded-md font-medium ${
                !isTracking 
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                  : 'bg-red-500 text-white hover:bg-red-600'
              }`}
            >
              Stop Tracking
            </button>
            <button
              onClick={resetTracking}
              className="px-4 py-2 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600"
            >
              Reset
            </button>
          </div>
          
          {/* Vehicle Status */}
          <div className="flex gap-6 text-sm">
            <div>
              <span className="font-medium">Status:</span>
              <span className={`ml-1 ${isTracking ? 'text-green-600' : 'text-red-600'}`}>
                {isTracking ? 'Active' : 'Inactive'}
              </span>
            </div>
            <div>
              <span className="font-medium">Speed:</span>
              <span className="ml-1">{vehicleData.speed} km/h</span>
            </div>
            <div>
              <span className="font-medium">Heading:</span>
              <span className="ml-1">{vehicleData.heading}°</span>
            </div>
            <div>
              <span className="font-medium">Last Update:</span>
              <span className="ml-1">{vehicleData.timestamp}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div >
        <MapContainer
          center={[vehicleData.lat, vehicleData.lng]}
          zoom={15}
          style={{ height: '700px', width: '1200px' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          <MapController center={[vehicleData.lat, vehicleData.lng]} />
          
          {/* Planned Route */}
          <Polyline
            positions={routeCoordinates}
            color="blue"
            weight={3}
            opacity={0.7}
            dashArray="10, 10"
          />
          
          {/* Visited Path */}
          {visitedPath.length > 1 && (
            <Polyline
              positions={visitedPath}
              color="green"
              weight={4}
              opacity={0.8}
            />
          )}
          
          {/* Vehicle Marker */}
          <Marker
            position={[vehicleData.lat, vehicleData.lng]}
            icon={vehicleIcon}
          >
            <Popup>
              <div className="text-sm">
                <div><strong>Vehicle ID:</strong> VH-001</div>
                <div><strong>Position:</strong> {vehicleData.lat.toFixed(6)}, {vehicleData.lng.toFixed(6)}</div>
                <div><strong>Speed:</strong> {vehicleData.speed} km/h</div>
                <div><strong>Heading:</strong> {vehicleData.heading}°</div>
                <div><strong>Status:</strong> {isTracking ? 'Moving' : 'Stopped'}</div>
                <div><strong>Last Update:</strong> {vehicleData.timestamp}</div>
              </div>
            </Popup>
          </Marker>

          {/* Stopped Vehicle Marker */}
          <Marker
            position={[40.7589, -73.9651]}
            icon={vehicleIcon}
          >
            <Popup>
              <div className="text-sm">
                <div><strong>Vehicle ID:</strong> VH-002</div>
                <div><strong>Position:</strong> {vehicleData.lat.toFixed(6)}, {vehicleData.lng.toFixed(6)}</div>
                <div><strong>Speed:</strong> 0 km/h</div>
                <div><strong>Heading:</strong> 0°</div>
                <div><strong>Status:</strong> Stopped</div>
                <div><strong>Last Update:</strong> {vehicleData.timestamp}</div>
              </div>
            </Popup>
          </Marker>
          
          {/* Route Points */}
          {routeCoordinates.map((coord, index) => (
            <Marker
              key={index}
              position={coord}
              icon={new Icon({
                iconUrl: `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iOCIgY3k9IjgiIHI9IjYiIGZpbGw9IiMzYjgyZjYiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIvPgo8L3N2Zz4K`,
                iconSize: [16, 16],
                iconAnchor: [8, 8],
              })}
            >
              <Popup>
                <div className="text-sm">
                  <div><strong>Waypoint {index + 1}</strong></div>
                  <div>Lat: {coord[0].toFixed(6)}</div>
                  <div>Lng: {coord[1].toFixed(6)}</div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}

export default VehicleTrackingMap;
