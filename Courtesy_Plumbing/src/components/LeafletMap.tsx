import { useEffect, useState } from "react";
import { MapContainer, TileLayer, useMap, Marker } from "react-leaflet";
import type L from "leaflet";
import { DeploymentZone } from "../types";

// Component to handle map movement
const MapController = ({ activeZone }: { activeZone: DeploymentZone | null }) => {
    const map = useMap();

    useEffect(() => {
        if (!map) return;

        if (activeZone) {
            map.flyTo(activeZone.coordinates, 13, {
                animate: true,
                duration: 0.8,
            });
        } else {
            map.flyTo([34.09, -117.8903], 14, {
                animate: true,
                duration: 0.8,
            });
        }
    }, [activeZone, map]);

    return null;
};

interface LeafletMapProps {
    activeZone: DeploymentZone | null;
}

const LeafletMap = ({ activeZone }: LeafletMapProps) => {
    const [isMounted, setIsMounted] = useState(false);
    const [leafletLib, setLeafletLib] = useState<typeof L | null>(null);

    useEffect(() => {
        setIsMounted(true);
        // Dynamically import Leaflet to ensure it only runs on client
        import("leaflet").then((lib) => {
            setLeafletLib(lib);
        });
    }, []);

    // Only render when client-side and Leaflet is loaded
    if (!isMounted || !leafletLib) {
        return <div className="w-full h-full bg-[#cad2d3] animate-pulse" />;
    }

    const hqIcon = leafletLib.divIcon({
        className: 'custom-hq-icon',
        html: `<div class="relative flex items-center justify-center w-6 h-6">
                 <span class="absolute inline-flex h-full w-full rounded-full opacity-30 animate-ping" style="background-color: #D2122E"></span>
                 <span class="relative inline-flex rounded-full h-3 w-3 border-2 border-white" style="background-color: #D2122E"></span>
               </div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });

    return (
        <>
            <MapContainer
                key="courtesy-plumbing-map"
                center={[34.09, -117.8903]}
                zoom={14}
                scrollWheelZoom={false}
                zoomControl={false}
                dragging={true}
                style={{ height: "100%", width: "100%", background: "#cad2d3" }}
                className="leaflet-map-standard"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.google.com/maps">Google Maps</a> style'
                    url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
                />
                <MapController activeZone={activeZone} />

                {/* Permanent Marker for HQ */}
                <Marker position={[34.09, -117.8903]} icon={hqIcon} />
            </MapContainer>

            {/* Global styles for this specific map instance */}
            <style jsx global>{`
        /* Standard Google Maps style - no heavy filters */
        .leaflet-map-standard .leaflet-tile-pane {
           filter: saturate(100%);
        }
        
        .leaflet-control-container {
          display: none;
        }
      `}</style>
        </>
    );
};

export default LeafletMap;
