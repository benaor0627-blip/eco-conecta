import React, { useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import LandingView from './components/LandingView';
import SellerDashboard from './components/SellerDashboard';
import ExpressTracker from './components/ExpressTracker';
import BuyerDashboard from './components/BuyerDashboard';
import MetricsView from './components/MetricsView';
import './App.css';

function MainApp() {
  const { role, setRole, activeMatch } = useContext(AppContext);

  // Renderizar la vista correspondiente según el estado 'role'
  const renderView = () => {
    switch (role) {
      case 'landing':
        return <LandingView />;
      case 'vendedor':
        return <SellerDashboard />;
      case 'tracker':
        return <ExpressTracker />;
      case 'comprador':
        return <BuyerDashboard />;
      case 'metrics':
        return <MetricsView />;
      default:
        return <LandingView />;
    }
  };

  return (
    <div className="app-wrapper">
      {/* Barra de Navegación del MVP */}
      <header className="app-header">
        <div className="container header-container">
          <div className="logo" onClick={() => setRole('landing')} style={{ cursor: 'pointer' }}>
            <span>🌱 Eco</span>Conecta
          </div>
          
          <nav className="nav-links">
            <button 
              className={`btn btn-secondary ${role === 'landing' ? 'btn-primary' : ''}`}
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
              onClick={() => setRole('landing')}
            >
              Inicio
            </button>
            <button 
              className={`btn btn-secondary ${role === 'vendedor' ? 'btn-primary' : ''}`}
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
              onClick={() => setRole('vendedor')}
            >
              Vendedor
            </button>
            <button 
              className={`btn btn-secondary ${role === 'comprador' ? 'btn-primary' : ''}`}
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
              onClick={() => setRole('comprador')}
            >
              Comprador B2B
            </button>
            {activeMatch && (
              <button 
                className={`btn btn-secondary ${role === 'tracker' ? 'btn-primary' : ''}`}
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', borderColor: 'var(--color-lime)', color: 'var(--color-lime)' }}
                onClick={() => setRole('tracker')}
              >
                Rastreo Activo ⚡
              </button>
            )}
            <button 
              className={`btn btn-secondary ${role === 'metrics' ? 'btn-primary' : ''}`}
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
              onClick={() => setRole('metrics')}
            >
              Impacto & Estadísticas
            </button>
          </nav>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="main-content">
        {renderView()}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="container">
          <p>© 2026 Eco-Conecta B2B. Red de Economía Circular de Alimentos de Bogotá.</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}

export default App;
