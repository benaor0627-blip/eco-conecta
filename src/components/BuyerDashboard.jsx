import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { frutaCatalogo } from "../db/mockData";

export default function BuyerDashboard() {
  const { listings, adquirirLoteB2B, currentUser, setRole } = useContext(AppContext);
  const [selectedFruitFilter, setSelectedFruitFilter] = useState("Todas");
  const [maxDistance, setMaxDistance] = useState(15); // max 15 km
  const [selectedRipenessFilter, setSelectedRipenessFilter] = useState("Todos");
  const [hoveredZone, setHoveredZone] = useState(null);

  // Zonas de Bogotá para el mapa de calor
  const zonasCalor = [
    { id: "corabastos", nombre: "Sector Corabastos (Keneddy)", kg: 745, lat: 4.6288, lng: -74.1539, x: 130, y: 190, r: 35, color: "rgba(239, 68, 68, 0.45)" },
    { id: "paloquemao", nombre: "Sector Paloquemao (Mártires)", kg: 420, lat: 4.6190, lng: -74.0886, x: 230, y: 150, r: 25, color: "rgba(249, 115, 22, 0.45)" },
    { id: "san-victorino", nombre: "Sector San Victorino (Centro)", kg: 195, lat: 4.6012, lng: -74.0758, x: 280, y: 180, r: 18, color: "rgba(234, 179, 8, 0.45)" },
    { id: "restrepo", nombre: "Sector Restrepo (Antonio Nariño)", kg: 150, lat: 4.5822, lng: -74.0980, x: 240, y: 220, r: 15, color: "rgba(234, 179, 8, 0.45)" }
  ];

  // Distancia simulada aproximada para el comprador actual (se asume Chapinero si no está definido)
  const getDistanciaSimulada = (listing) => {
    const compradorCoords = currentUser ? currentUser.coordenadas : { lat: 4.6480, lng: -74.0600 };
    const latDiff = listing.coordenadas.lat - compradorCoords.lat;
    const lngDiff = listing.coordenadas.lng - compradorCoords.lng;
    return parseFloat((Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) * 111.32).toFixed(1));
  };

  // Filtrar ofertas disponibles
  const ofertasFiltradas = listings.filter(item => {
    if (item.estadoTransaccion !== "disponible") return false;
    
    // Filtro de Fruta
    if (selectedFruitFilter !== "Todas" && item.tipoFruta !== selectedFruitFilter) return false;

    // Filtro de Maduración
    if (selectedRipenessFilter !== "Todos") {
      const matchLabel = selectedRipenessFilter === "Madura" ? "madura" :
                         selectedRipenessFilter === "Muy Madura" ? "muy madura" : "sobre";
      if (!item.estadoMaduracion.toLowerCase().includes(matchLabel)) return false;
    }

    // Filtro de Distancia
    const d = getDistanciaSimulada(item);
    if (d > maxDistance) return false;

    return true;
  });

  return (
    <div className="container buyer-layout">
      {/* Header Panel */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "2rem", color: "#fff" }}>Consola de Adquisición B2B 🏢</h1>
          <p style={{ color: "var(--color-text-secondary)" }}>
            Comprador: <strong>{currentUser ? currentUser.razonSocial : "Frutiorgánicos del Centro S.A.S"}</strong>
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button className="btn btn-secondary" onClick={() => setRole("metrics")}>
            Ver Impacto & Historial
          </button>
          <button className="btn btn-secondary" style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }} onClick={() => setRole("landing")}>
            Cerrar Sesión
          </button>
        </div>
      </div>

      <div className="buyer-grid-two">
        {/* COLUMNA IZQUIERDA: FILTROS Y TABLA DE OFERTAS */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {/* Panel de Filtros */}
          <div className="console-filters">
            {/* Fruta */}
            <div className="filter-item">
              <label className="form-label" style={{ marginBottom: "0.25rem" }}>Fruta:</label>
              <div className="filter-pills">
                {["Todas", "Mango", "Banano", "Guayaba", "Naranja", "Piña"].map(f => (
                  <button 
                    key={f} 
                    className={`filter-pill ${selectedFruitFilter === f ? "active" : ""}`}
                    onClick={() => setSelectedFruitFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Distancia */}
            <div className="filter-item" style={{ minWidth: "150px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                <label className="form-label" style={{ margin: 0 }}>Radio de recogida:</label>
                <span style={{ color: "var(--color-lime)", fontWeight: "600", fontSize: "0.9rem" }}>{maxDistance} km</span>
              </div>
              <input 
                type="range" 
                min="2" 
                max="25" 
                step="1"
                value={maxDistance} 
                onChange={(e) => setMaxDistance(parseInt(e.target.value))}
                style={{ width: "100%" }}
              />
            </div>

            {/* Maduración */}
            <div className="filter-item">
              <label className="form-label" style={{ marginBottom: "0.25rem" }}>Maduración:</label>
              <div className="filter-pills">
                {["Todos", "Madura", "Muy Madura", "Sobre-madura"].map(m => (
                  <button 
                    key={m} 
                    className={`filter-pill ${selectedRipenessFilter === m ? "active" : ""}`}
                    onClick={() => setSelectedRipenessFilter(m)}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tabla de Ofertas */}
          <div className="offers-table-container">
            <div style={{ padding: "1.2rem", borderBottom: "1px solid var(--color-border-dark)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ color: "#fff", fontSize: "1.1rem" }}>Lotes de Fruta Excedente</h3>
              <span style={{ color: "var(--color-text-secondary)", fontSize: "0.85rem" }}>
                {ofertasFiltradas.length} ofertas encontradas
              </span>
            </div>

            {ofertasFiltradas.length === 0 ? (
              <div style={{ padding: "3rem 1.5rem", textAlign: "center", color: "var(--color-text-secondary)" }}>
                No se encontraron lotes que coincidan con los filtros de búsqueda.
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table className="offers-table">
                  <thead>
                    <tr>
                      <th>Vendedor / Oferta</th>
                      <th>Cantidad</th>
                      <th>Maduración</th>
                      <th>Distancia</th>
                      <th>Valor COP</th>
                      <th>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ofertasFiltradas.map(oferta => {
                      const d = getDistanciaSimulada(oferta);
                      const isMadura = oferta.estadoMaduracion.toLowerCase().includes("madura") && !oferta.estadoMaduracion.toLowerCase().includes("muy");
                      const isMuyMadura = oferta.estadoMaduracion.toLowerCase().includes("muy");
                      const ripenessClass = isMadura ? "madura" : isMuyMadura ? "muy-madura" : "sobre-madura";
                      
                      return (
                        <tr key={oferta.id}>
                          <td>
                            <strong style={{ color: "#fff", display: "block" }}>{oferta.tipoFruta}</strong>
                            <span style={{ fontSize: "0.75rem", color: "var(--color-text-secondary)" }}>{oferta.vendedorNombre}</span>
                          </td>
                          <td style={{ fontWeight: "600" }}>{oferta.cantidadKg} kg</td>
                          <td>
                            <span className={`badge-ripeness ${ripenessClass}`}>
                              {oferta.estadoMaduracion.split(" (")[0]}
                            </span>
                          </td>
                          <td>{d} km</td>
                          <td style={{ color: "var(--color-lime)", fontWeight: "700" }}>
                            ${oferta.precioSugerido.toLocaleString("es-CO")}
                          </td>
                          <td>
                            <button 
                              className="btn btn-primary" 
                              style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem", borderRadius: "8px" }}
                              onClick={() => {
                                adquirirLoteB2B(oferta.id, currentUser ? currentUser.id : "comp-501");
                                setRole("tracker"); // Ver la ruta de recolección
                              }}
                            >
                              Adquirir
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* COLUMNA DERECHA: MAPA DE CALOR DE EXCEDENTES EN BOGOTÁ */}
        <div>
          <div className="heatmap-container glass-panel">
            <h3 style={{ color: "#fff", marginBottom: "0.5rem", fontSize: "1.2rem" }}>Mapa de Calor de Excedentes</h3>
            <p style={{ color: "var(--color-text-secondary)", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
              Identifica las mayores concentraciones de residuos de frutas orgánicas en Bogotá para optimizar tu logística.
            </p>

            <div className="map-container" style={{ flex: 1, height: "auto", minHeight: "340px" }}>
              <svg className="map-svg" viewBox="0 0 400 380">
                {/* Rejilla de fondo */}
                {Array.from({ length: 12 }).map((_, i) => (
                  <line key={`lh-${i}`} x1="0" y1={i * 32} x2="400" y2={i * 32} stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                ))}
                {Array.from({ length: 12 }).map((_, i) => (
                  <line key={`lv-${i}`} x1={i * 33} y1="0" x2={i * 33} y2="380" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                ))}

                {/* Vías de Bogotá */}
                <path d="M 180 0 L 180 380" className="map-street" />
                <path d="M 0 160 L 400 160" className="map-street" />
                <path d="M 0 240 L 400 240" className="map-street" />
                <path d="M 100 0 L 70 380" className="map-street" />

                {/* Zonas de Calor (Hotspots) */}
                {zonasCalor.map(zona => (
                  <g 
                    key={zona.id} 
                    style={{ cursor: "pointer" }}
                    onMouseEnter={() => setHoveredZone(zona)}
                    onMouseLeave={() => setHoveredZone(null)}
                  >
                    {/* Glowing ripple effect */}
                    <circle 
                      cx={zona.x} 
                      cy={zona.y} 
                      r={zona.r + 10} 
                      fill={zona.color}
                      style={{ opacity: hoveredZone?.id === zona.id ? 0.8 : 0.4, transition: "all 0.3s" }}
                    />
                    <circle cx={zona.x} cy={zona.y} r={zona.r} fill={zona.color} />
                    <circle cx={zona.x} cy={zona.y} r="4" fill="#fff" />
                  </g>
                ))}
              </svg>

              {/* Tooltip flotante del mapa de calor */}
              <div style={{ position: "absolute", bottom: "15px", left: "15px", background: "rgba(13,14,18,0.95)", border: "1px solid var(--color-border-dark)", padding: "0.75rem 1rem", borderRadius: "10px", width: "240px" }}>
                {hoveredZone ? (
                  <>
                    <h5 style={{ color: "var(--color-lime)", fontWeight: "700", margin: 0 }}>{hoveredZone.nombre}</h5>
                    <p style={{ color: "#fff", fontSize: "0.85rem", margin: "0.25rem 0 0 0" }}>
                      Fruta excedente hoy: <strong style={{ fontSize: "1rem" }}>{hoveredZone.kg} kg</strong>
                    </p>
                    <p style={{ color: "var(--color-text-secondary)", fontSize: "0.7rem", margin: 0 }}>
                      Coordenadas: {hoveredZone.lat.toFixed(4)}, {hoveredZone.lng.toFixed(4)}
                    </p>
                  </>
                ) : (
                  <>
                    <h5 style={{ color: "#fff", fontWeight: "600", margin: 0 }}>Zonas de Bogotá</h5>
                    <p style={{ color: "var(--color-text-secondary)", fontSize: "0.8rem", margin: "0.25rem 0 0 0" }}>
                      Pasa el mouse sobre un hotspot para ver el volumen estimado de excedentes disponibles.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
