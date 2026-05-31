// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
// import 'leaflet/dist/leaflet.css'
// import L from 'leaflet'

// // Fix default marker icon broken in Vite
// delete L.Icon.Default.prototype._getIconUrl
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
//   iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
//   shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
// })

// export default function SalonMap({ salons = [], center = [17.1289, 80.3536], zoom = 13 }) {
//   const validSalons = salons.filter(s => s.latitude && s.longitude)

//   // If single salon passed as object
//   const mapCenter = validSalons.length === 1
//     ? [parseFloat(validSalons[0].latitude), parseFloat(validSalons[0].longitude)]
//     : center

//   return (
//     <MapContainer
//       center={mapCenter}
//       zoom={zoom}
//       style={{ height: '400px', width: '100%', borderRadius: '12px' }}
//     >
//       <TileLayer
//         attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//       />
//       {validSalons.map(salon => (
//         <Marker
//           key={salon.id}
//           position={[parseFloat(salon.latitude), parseFloat(salon.longitude)]}
//         >
//           <Popup>
//             <div>
//               <p className="font-semibold">{salon.name}</p>
//               <p className="text-xs text-gray-500">{salon.address}</p>
//               {salon.rating > 0 && (
//                 <p className="text-xs text-yellow-600">★ {parseFloat(salon.rating).toFixed(1)}</p>
//               )}
//             </div>
//           </Popup>
//         </Marker>
//       ))}
//     </MapContainer>
//   )
// }










import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

export default function SalonMap({ salons = [], center = [17.1289, 80.3536], zoom = 12 }) {
  const valid  = salons.filter(s => s.latitude && s.longitude)
  const mapCenter = valid.length === 1
    ? [parseFloat(valid[0].latitude), parseFloat(valid[0].longitude)]
    : center

  return (
    <MapContainer center={mapCenter} zoom={zoom} style={{ height:'100%', minHeight:300, width:'100%' }}>
      <TileLayer
        attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {valid.map(s => (
        <Marker key={s.id} position={[parseFloat(s.latitude), parseFloat(s.longitude)]}>
          <Popup>
            <strong>{s.name}</strong><br />
            <small>{s.address}</small><br />
            {s.rating > 0 && <small>★ {parseFloat(s.rating).toFixed(1)}</small>}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}