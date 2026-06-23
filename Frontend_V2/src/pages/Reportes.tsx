import { useState } from 'react';
import { FileText, MapPin, X } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { useAuth } from '../AuthContext';

// Fix for default marker icons in Leaflet with bundlers
try {
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  });
} catch (e) {
  console.log('Leaflet icon fix skipped');
}

const MapClickHandler = ({ onLocationSelected }: { onLocationSelected: (lat: number, lng: number) => void }) => {
  useMapEvents({
    click(e) {
      onLocationSelected(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

export const Reportes = () => {
  const { addNotification } = useAuth();
  const [reportesDummy, setReportesDummy] = useState([
    { id: 1, lat: -33.4489, lng: -70.6693, titulo: 'Perrito perdido', tipo: 'Perdido', estado: 'Activo' },
    { id: 2, lat: -33.4589, lng: -70.6793, titulo: 'Gato encontrado', tipo: 'Encontrado', estado: 'Resuelto' }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
    const [nuevoReporte, setNuevoReporte] = useState({
      titulo: '',
      tipo: 'Perdido',
      lat: -33.4489,
      lng: -70.6693,
      nombre: '',
      color: '',
      raza: '',
      edad: '',
      image: null as File | null,
    });

  const handleSaveReport = () => {
    const newReport = {
      id: Date.now(),
      lat: nuevoReporte.lat,
      lng: nuevoReporte.lng,
      titulo: nuevoReporte.titulo || (nuevoReporte.tipo === 'Perdido' ? 'Mascota Perdida' : 'Mascota Encontrada'),
      tipo: nuevoReporte.tipo,
      estado: 'Activo',
      // extra fields for later use
      nombre: nuevoReporte.nombre,
      color: nuevoReporte.color,
      raza: nuevoReporte.raza,
      edad: nuevoReporte.edad,
      imageName: nuevoReporte.image?.name ?? '',
    };
    
    addNotification({
      text: `Nuevo reporte: ${newReport.titulo}.`,
      type: 'info'
    });

    setReportesDummy([...reportesDummy, newReport]);
    setIsModalOpen(false);
    // Reset form
    setNuevoReporte({
      titulo: '',
      tipo: 'Perdido',
      lat: -33.4489,
      lng: -70.6693,
      nombre: '',
      color: '',
      raza: '',
      edad: '',
      image: null,
    });
  };

  return (
    <div className="animate-fade-in" style={{ marginTop: '3rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ padding: '0.75rem', background: 'rgba(255, 0, 127, 0.1)', borderRadius: '12px', color: 'var(--color-secondary)' }}>
          <FileText size={28} />
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: '2rem' }}>Reportes de Mascotas</h1>
          <p style={{ margin: 0 }}>Visualiza y gestiona los reportes de mascotas perdidas y encontradas.</p>
        </div>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr', gap: '2rem' }}>
        <div className="surface" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MapPin size={20} color="var(--color-primary)" /> Mapa de Geolocalización
            </h3>
            <button
              className="btn btn-primary"
              style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
              onClick={() => setIsModalOpen(true)}
            >
              + Nuevo Reporte
            </button>
          </div>

          <div style={{ height: '400px', width: '100%', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
            <MapContainer center={[-33.4489, -70.6693]} zoom={11} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {reportesDummy.map((repo) => (
                <Marker key={repo.id} position={[repo.lat, repo.lng]}>
                  <Popup>
                    <strong style={{ color: '#000' }}>{repo.titulo}</strong><br />
                    <span style={{ color: repo.tipo === 'Perdido' ? 'red' : 'green' }}>{repo.tipo}</span>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>

        <div className="surface" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText size={20} color="var(--color-primary)" /> Mis Reportes
          </h3>
          {reportesDummy.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>La lista detallada de reportes aparecerá aquí.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {reportesDummy.map((repo) => (
                <div key={repo.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.2rem', border: '1px solid var(--color-border)', borderRadius: '12px', background: 'rgba(255,255,255,0.02)' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <h4 style={{ margin: 0, fontSize: '1.1rem', color: '#fff' }}>{repo.titulo}</h4>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', background: repo.tipo === 'Perdido' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)', color: repo.tipo === 'Perdido' ? 'var(--color-danger)' : 'var(--color-success)' }}>
                        {repo.tipo}
                      </span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', background: repo.estado === 'Activo' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(156, 163, 175, 0.1)', color: repo.estado === 'Activo' ? 'var(--color-secondary)' : 'var(--color-text-muted)' }}>
                        {repo.estado}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal para crear nuevo reporte */}
   {isModalOpen && (
  <div className="surface animate-fade-in" style={{ width: '90%', maxWidth: '600px', padding: '2rem', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
    <button onClick={() => setIsModalOpen(false)} style={{ position: 'absolute', right: '1.5rem', top: '1.5rem', background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer' }}>
      <X size={24} />
    </button>
    <h2 style={{ marginTop: 0, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <FileText size={24} color="var(--color-primary)" /> Crear Nuevo Reporte
    </h2>
    <div className="form-group">
      <label className="form-label">Título del reporte</label>
      <input type="text" className="form-input" placeholder="Ej. Perrito blanco perdido en Providencia" value={nuevoReporte.titulo} onChange={(e) => setNuevoReporte({ ...nuevoReporte, titulo: e.target.value })} />
    </div>
    <div className="form-group">
      <label className="form-label">Tipo de Reporte</label>
      <select className="form-input" value={nuevoReporte.tipo} onChange={(e) => setNuevoReporte({ ...nuevoReporte, tipo: e.target.value })}>
        <option value="Perdido">Mascota Perdida</option>
        <option value="Encontrado">Mascota Encontrada</option>
      </select>
    </div>
    {/* Conditional fields based on report type */}
    {nuevoReporte.tipo === 'Perdido' && (
      <>
        <div className="form-group">
          <label className="form-label">Nombre de la mascota</label>
          <input type="text" className="form-input" value={nuevoReporte.nombre} onChange={(e) => setNuevoReporte({ ...nuevoReporte, nombre: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Edad</label>
          <input type="number" className="form-input" min="0" value={nuevoReporte.edad} onChange={(e) => setNuevoReporte({ ...nuevoReporte, edad: e.target.value })} />
        </div>
      </>
    )}
    {/* Campos comunes */}
    <div className="form-group">
      <label className="form-label">Color</label>
      <input type="text" className="form-input" value={nuevoReporte.color} onChange={(e) => setNuevoReporte({ ...nuevoReporte, color: e.target.value })} />
    </div>
    <div className="form-group">
      <label className="form-label">Raza</label>
      <input type="text" className="form-input" value={nuevoReporte.raza} onChange={(e) => setNuevoReporte({ ...nuevoReporte, raza: e.target.value })} />
    </div>
    <div className="form-group">
      <label className="form-label">Imagen del animal</label>
      <input type="file" accept="image/*" className="form-input" onChange={(e) => setNuevoReporte({ ...nuevoReporte, image: e.target.files?.[0] ?? null })} />
    </div>
    <div className="form-group" style={{ marginBottom: '1.5rem' }}>
      <label className="form-label">Ubicación (Haz clic en el mapa para marcar el punto y generar el radio de 5km)</label>
      <div style={{ height: '300px', width: '100%', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
        <MapContainer center={[-33.4489, -70.6693]} zoom={12} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <MapClickHandler onLocationSelected={(lat, lng) => setNuevoReporte({ ...nuevoReporte, lat, lng })} />
          {nuevoReporte.lat && nuevoReporte.lng && (
            <>
              <Marker position={[nuevoReporte.lat, nuevoReporte.lng]} />
              <Circle center={[nuevoReporte.lat, nuevoReporte.lng]} radius={5000} pathOptions={{ color: 'var(--color-primary)', fillColor: 'var(--color-primary)', fillOpacity: 0.2 }} />
            </>
          )}
        </MapContainer>
      </div>
    </div>
    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
      <button className="btn" style={{ background: 'transparent', border: '1px solid var(--color-border)', color: 'var(--color-text)' }} onClick={() => setIsModalOpen(false)}>Cancelar</button>
      <button className="btn btn-primary" onClick={handleSaveReport}>Guardar Reporte</button>
    </div>
  </div>
)}
    </div>
  );
};
