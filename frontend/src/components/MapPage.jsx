import React, { useEffect, useRef } from "react";
import L from "leaflet";
import axios from "axios";
import "leaflet/dist/leaflet.css";

function MapPage() {
  const mapRef = useRef(null);

  useEffect(() => {
    const map = L.map(mapRef.current).setView([30.7333, 76.7794], 8);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
    }).addTo(map);

    axios.get("http://localhost:8080/user") // adjust route
      .then(async (res) => {
        const addresses = res.data.map(u => u.address);

        let coords = [];

        for (let addr of addresses) {
          try {
            const geo = await axios.get(
              `https://nominatim.openstreetmap.org/search`,
              {
                params: {
                  q: addr,
                  format: "json",
                },
              }
            );

            if (geo.data.length > 0) {
              const lat = parseFloat(geo.data[0].lat);
              const lon = parseFloat(geo.data[0].lon);
              coords.push([lon, lat]);

              L.marker([lat, lon]).addTo(map);
            }
          } catch (err) {
            console.log(err);
          }
        }

        // Draw route using OSRM
        if (coords.length > 1) {
          const coordString = coords.map(c => c.join(",")).join(";");

          const route = await axios.get(
            `https://router.project-osrm.org/route/v1/driving/${coordString}?overview=full&geometries=geojson`
          );

          const routeCoords = route.data.routes[0].geometry.coordinates;

          const latlngs = routeCoords.map(c => [c[1], c[0]]);

          L.polyline(latlngs, { weight: 5 }).addTo(map);
          
        }
        console.log("COORDS:", coords);
      })
      .catch(err => console.log(err));

  }, []);

  return <div ref={mapRef} style={{ height: "90vh", width: "100%" }} />;
}

export default MapPage;