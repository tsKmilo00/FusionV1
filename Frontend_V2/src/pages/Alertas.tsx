import { AlertTriangle } from 'lucide-react';

export const Alertas = () => {
  return (
    <div className="animate-fade-in" style={{ marginTop: '3rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ padding: '0.75rem', background: 'rgba(247, 118, 142, 0.1)', borderRadius: '12px', color: 'var(--color-danger)' }}>
          <AlertTriangle size={28} />
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: '2rem' }}>Alertas Locales</h1>
          <p style={{ margin: 0 }}>Notificaciones urgentes y alertas en tu zona.</p>
        </div>
      </div>
      
      <div className="surface" style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
        <p>No tienes alertas activas en este momento.</p>
      </div>
    </div>
  );
};
