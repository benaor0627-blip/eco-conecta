import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function LandingView() {
  const { registrarVendedor, registrarComprador } = useContext(AppContext);
  const [selectedRole, setSelectedRole] = useState(null); // 'vendedor' or 'comprador'
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [ubicacionText, setUbicacionText] = useState("");
  const [gpsCoordenadas, setGpsCoordenadas] = useState(null);
  const [loadingGps, setLoadingGps] = useState(false);

  const simularGps = () => {
    setLoadingGps(true);
    setTimeout(() => {
      // Simular coordenadas basadas en el rol para hacerlo realista
      let coords = { lat: 4.6097, lng: -74.0817 }; // Bogotá Centro
      let dirSimulada = "";

      if (selectedRole === "vendedor") {
        // Asignar Paloquemao o Corabastos al azar
        const rand = Math.random();
        if (rand < 0.5) {
          coords = { lat: 4.6288, lng: -74.1539 };
          dirSimulada = "Entrada Principal Corabastos, Kennedy, Bogotá";
        } else {
          coords = { lat: 4.6190, lng: -74.0886 };
          dirSimulada = "Plaza de Paloquemao, Los Mártires, Bogotá";
        }
      } else {
        // Empresa: Fontibón o Chapinero
        const rand = Math.random();
        if (rand < 0.5) {
          coords = { lat: 4.6750, lng: -74.1380 };
          dirSimulada = "Zona Industrial Fontibón, Bogotá";
        } else {
          coords = { lat: 4.6480, lng: -74.0600 };
          dirSimulada = "Chapinero Alto, Bogotá";
        }
      }

      setGpsCoordenadas(coords);
      setUbicacionText(dirSimulada);
      setLoadingGps(false);
    }, 1500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre || !telefono || !ubicacionText) {
      alert("Por favor completa todos los campos del registro.");
      return;
    }

    const lat = gpsCoordenadas ? gpsCoordenadas.lat : 4.6097;
    const lng = gpsCoordenadas ? gpsCoordenadas.lng : -74.0817;

    if (selectedRole === "vendedor") {
      registrarVendedor(nombre, telefono, ubicacionText, lat, lng);
    } else {
      registrarComprador(nombre, "Procesadora B2B", lat, lng);
    }
  };

  return (
    <div className="container">
      <div className="landing-hero">
        <h1 className="float-animation">Eco-Conecta B2B</h1>
        <p>
          Conectando el excedente de fruta de vendedores informales con la industria procesadora de Bogotá. 
          Evitamos el desperdicio y generamos ingresos extra.
        </p>
      </div>

      <div className="role-selector-grid">
        <div 
          className={`role-card ${selectedRole === "vendedor" ? "active" : ""}`}
          onClick={() => {
            setSelectedRole("vendedor");
            setGpsCoordenadas(null);
            setUbicacionText("");
          }}
        >
          <div className="role-icon">🥭🍏</div>
          <h2>Soy Vendedor</h2>
          <p>Tengo excedentes de frutas frescas y quiero venderlos rápido antes de que termine el día.</p>
        </div>

        <div 
          className={`role-card ${selectedRole === "comprador" ? "active" : ""}`}
          onClick={() => {
            setSelectedRole("comprador");
            setGpsCoordenadas(null);
            setUbicacionText("");
          }}
        >
          <div className="role-icon">🏭🚛</div>
          <h2>Soy Empresa / Comprador</h2>
          <p>Busco materia prima económica (compost, pulpas, alimentos) de alta calidad directamente de origen.</p>
        </div>
      </div>

      {selectedRole && (
        <div className="register-form-container glass-panel">
          <h3 style={{ marginBottom: "1.5rem", color: "#fff", fontSize: "1.25rem" }}>
            Registro Express: {selectedRole === "vendedor" ? "Vendedor Informal" : "Empresa B2B"}
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">
                {selectedRole === "vendedor" ? "Nombre Completo" : "Nombre de la Empresa / Razón Social"}
              </label>
              <input 
                type="text" 
                className="form-input" 
                placeholder={selectedRole === "vendedor" ? "Ej. Nohora Gómez" : "Ej. BioPulpas del Centro S.A.S"}
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Teléfono de Contacto (WhatsApp)</label>
              <input 
                type="tel" 
                className="form-input" 
                placeholder="Ej. +573101234567"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Dirección o Referencia de Ubicación</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Ej. Calle 13 con Carrera 10, San Victorino"
                value={ubicacionText}
                onChange={(e) => setUbicacionText(e.target.value)}
                required
              />
            </div>

            <button 
              type="button" 
              className="gps-btn" 
              onClick={simularGps} 
              disabled={loadingGps}
            >
              {loadingGps ? (
                <>⏳ Obteniendo ubicación GPS...</>
              ) : (
                <>📍 Obtener mi ubicación actual por GPS</>
              )}
            </button>

            {gpsCoordenadas && (
              <div className="gps-success">
                <span>✓</span> Ubicación GPS validada ({gpsCoordenadas.lat.toFixed(4)}, {gpsCoordenadas.lng.toFixed(4)})
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "1rem" }}>
              Ingresar al Sistema
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
