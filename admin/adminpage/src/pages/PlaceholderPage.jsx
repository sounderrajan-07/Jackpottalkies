import React from 'react';

function PlaceholderPage({ title }) {
  return (
    <main className="dashboard-main" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-secondary)' }}>
      <h1 style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>{title}</h1>
      <p>This section is currently under development.</p>
    </main>
  );
}

export default PlaceholderPage;
