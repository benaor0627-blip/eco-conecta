import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function ExpressTracker() {
  const { activeMatch, timerSeconds, forzarEntregaMatch, setRole } = useContext(AppContext);
  const [internalState, setInternalState] = useState("buscando"); // buscando, emparejado, en_camino

  // Formatear segundos en MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    if (activeMatch) {
      if (activeMatch.estado === "buscando") {
        setInternalState("buscando");
        // Después de 4 segundos simular que encuentra match automáticamente
        const t1 = setTimeout(() => {
          setInternalState("emparejado");
          activeMatch.estado = "emparejado";
        }, 4000);
        return () => clearTimeout(t1);
      } else {
        setInternalState(activeMatch.estado);
      }
    }
  }, [activeMatch]);

  if (!activeMatch) {
    return (
      <div className="container" style={{ maxWidth: "600px", textAlign: "center", padding: "4rem 2rem" }}>
        <div className="glass-panel">
          <span style={{ fontSize: "4rem" }}>🌱</span>
          <h2 style={{ color: "#fff", marginTop: "1.5rem", marginBottom: "1rem" }}>No hay recolecciones activas</h2>
          <p style={{ color: "var(--color-text-secondary)", marginBottom: "2rem" }}>
            Publica un excedente como vendedor o adquiere un lote como empresa para iniciar el rastreo express.
          </p>
          <button className="btn btn-primary" onClick={() => setRole("vendedor")}>
            Ir a Panel Vendedor
          </button>
        </div>
      </div>
    );
  }

  const { listing, comprador, score, distancia, tiempoEstimado } = activeMatch;

  // Generar mensaje WhatsApp para contacto rápido
  const mensajeWhatsApp = encodeURIComponent(
    `Hola ${comprador.razonSocial}, soy el vendedor de la oferta de ${listing.tipoFruta}. Quería confirmar si ya vienen en camino.`
  );
  const linkWhatsApp = `https://api.whatsapp.com/send?phone=${listing.vendedorTelefono.replace("+", "")}&text=${mensajeWhatsApp}`;

  return (
    <div className="container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "2rem", color: "#fff", display: "flex", alignMatch: "center", gap: "0.5rem" }}>
            Seguimiento Express ⚡
          </h1>
          <p style={{ color: "var(--color-text-secondary)" }}>
            Monitoreo en tiempo real de tu recolección de excedentes.
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button className="btn btn-secondary" onClick={() => setRole("vendedor")}>
            Panel Vendedor
          </button>
          <button className="btn btn-danger" onClick={forzarEntregaMatch}>
            Simular Entrega ✓
          </button>
        </div>
      </div>

      <div className="tracker-layout">
        {/* LADO IZQUIERDO: RASTREO Y MAPA */}
        <div>
          {internalState === "buscando" ? (
            <div className="radar-wrapper">
              <h3 style={{ color: "var(--color-lime)", fontSize: "1.25rem" }}>Buscando Comprador B2B...</h3>
              <p style={{ color: "var(--color-text-secondary)", fontSize: "0.9rem" }}>
                El Algoritmo Express está calculando compatibilidad y tiempos de respuesta de empresas procesadoras cercanas.
              </p>

              <div className="radar-spinner-container">
                <div className="radar-cross-h"></div>
                <div className="radar-cross-v"></div>
                <div className="radar-circle-1"></div>
                <div className="radar-circle-2"></div>
                <div className="radar-line"></div>
                <div className="radar-dot"></div>
              </div>

              <div className="countdown-box">
                <div className="countdown-time">{formatTime(timerSeconds || 2700)}</div>
                <div className="countdown-label">Tiempo Límite de Vida de la Fruta</div>
              </div>
            </div>
          ) : (
            <div className="glass-panel" style={{ padding: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <span className="badge-ripeness madura" style={{ fontSize: "0.85rem", padding: "0.4rem 0.8rem" }}>
                  ⚡ ¡MATCH ENCONTRADO!
                </span>
                <span style={{ color: "var(--color-text-secondary)", fontSize: "0.85rem" }}>
                  Estado: <strong style={{ color: "var(--color-lime)" }}>En Camino</strong>
                </span>
              </div>

              {/* Mapa de Bogotá SVG interactivo */}
              <div className="map-container">
                <svg className="map-svg" viewBox="0 0 500 320">
                  {/* Grid Lines */}
                  {Array.from({ length: 10 }).map((_, i) => (
                    <line key={`h-${i}`} x1="0" y1={i * 32} x2="500" y2={i * 32} className="map-grid-line" />
                  ))}
                  {Array.from({ length: 15 }).map((_, i) => (
                    <line key={`v-${i}`} x1={i * 33} y1="0" x2={i * 33} y2="320" className="map-grid-line" />
                  ))}

                  {/* Calles simuladas de Bogotá */}
                  {/* Avenida Caracas */}
                  <path d="M 250 0 L 250 320" className="map-street" />
                  {/* Calle 26 */}
                  <path d="M 0 140 L 500 140" className="map-street" />
                  {/* Avenida Boyacá */}
                  <path d="M 120 0 L 100 320" className="map-street" />
                  {/* Calle 13 */}
                  <path d="M 0 210 L 500 210" className="map-street" />
                  {/* Avenida NQS */}
                  <path d="M 200 0 L 170 320" className="map-street" />

                  {/* Ruta de Recolección */}
                  <path 
                    id="routePath"
                    d="M 110 210 L 200 210 L 200 140 L 250 140 L 320 80" 
                    className="map-route" 
                  />

                  {/* Pulsante de Ubicación Vendedor (Corabastos / Plaza) */}
                  <circle cx="110" cy="210" r="14" fill="rgba(190, 242, 100, 0.2)" className="map-pulse" />
                  <circle cx="110" cy="210" r="6" fill="var(--color-lime)" />
                  <g className="map-pin">
                    <text x="110" y="200" fontSize="18" textAnchor="middle">📍</text>
                    <rect x="75" y="165" width="70" height="18" rx="4" fill="rgba(0,0,0,0.85)" stroke="var(--color-border-dark)" strokeWidth="1" />
                    <text x="110" y="177" fontSize="8" fill="#fff" fontWeight="700" textAnchor="middle">Tu Puesto</text>
                  </g>

                  {/* Ubicación Empresa Compradora */}
                  <circle cx="320" cy="80" r="14" fill="rgba(59, 130, 246, 0.2)" className="map-pulse" />
                  <circle cx="320" cy="80" r="6" fill="#3b82f6" />
                  <g className="map-pin">
                    <text x="320" y="70" fontSize="18" textAnchor="middle">🏢</text>
                    <rect x="270" y="35" width="100" height="18" rx="4" fill="rgba(0,0,0,0.85)" stroke="var(--color-border-dark)" strokeWidth="1" />
                    <text x="320" y="47" fontSize="8" fill="#3b82f6" fontWeight="700" textAnchor="middle">{comprador.razonSocial.substring(0,18)}</text>
                  </g>

                  {/* Camioncito de Recogida animado por la ruta */}
                  <text fontSize="22" dy="8" dx="-10">
                    🚚
                    <animateMotion dur="12s" repeatCount="indefinite" rotate="auto">
                      <mpath href="#routePath" />
                    </animateMotion>
                  </text>
                </svg>
                <div style={{ position: "absolute", bottom: "10px", right: "10px", background: "rgba(0,0,0,0.8)", padding: "4px 8px", borderRadius: "6px", fontSize: "0.75rem", border: "1px solid var(--color-border-dark)" }}>
                  🗺️ Simulación en tiempo real (Bogotá)
                </div>
              </div>

              <div className="countdown-box" style={{ margin: "1rem 0 0 0" }}>
                <div className="countdown-time">{formatTime(timerSeconds)}</div>
                <div className="countdown-label">Tiempo estimado de arribo del recolector</div>
              </div>
            </div>
          )}
        </div>

        {/* LADO DERECHO: DETALLES DEL MATCH */}
        <div>
          <div className="match-details-card">
            <h3>Detalles de la Transacción</h3>

            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem", background: "rgba(255,255,255,0.02)", padding: "1rem", borderRadius: "12px", border: "1px solid var(--color-border-dark)" }}>
              <span style={{ fontSize: "2rem" }}>🥭</span>
              <div>
                <h4 style={{ color: "#fff", fontSize: "1.1rem" }}>{listing.cantidadKg} kg de {listing.tipoFruta}</h4>
                <p style={{ color: "var(--color-text-secondary)", fontSize: "0.85rem" }}>{listing.estadoMaduracion}</p>
              </div>
            </div>

            <div className="stat-row">
              <span className="stat-label">Precio Acordado:</span>
              <span className="stat-value" style={{ color: "var(--color-lime)", fontSize: "1.1rem" }}>
                ${listing.precioSugerido.toLocaleString("es-CO")} COP
              </span>
            </div>

            {internalState !== "buscando" && (
              <>
                <div className="stat-row">
                  <span className="stat-label">Empresa Compradora:</span>
                  <span className="stat-value">{comprador.razonSocial}</span>
                </div>

                <div className="stat-row">
                  <span className="stat-label">Categoría B2B:</span>
                  <span className="stat-value">{comprador.categoria}</span>
                </div>

                <div className="stat-row">
                  <span className="stat-label">Compatibilidad Algoritmo Express:</span>
                  <span className="score-badge">{score} pts</span>
                </div>

                <div className="stat-row">
                  <span className="stat-label">Distancia de Recogida:</span>
                  <span className="stat-value">{distancia} km</span>
                </div>

                <div className="stat-row">
                  <span className="stat-label">Tiempo de Tránsito Estimado:</span>
                  <span className="stat-value">{tiempoEstimado} min</span>
                </div>

                <div className="stat-row">
                  <span className="stat-label">Ubicación de Encuentro:</span>
                  <span className="stat-value" style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)", textAlign: "right", maxWidth: "60%" }}>
                    {listing.vendedorUbicacion}
                  </span>
                </div>

                <a 
                  href={linkWhatsApp} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="btn btn-primary" 
                  style={{ width: "100%", marginTop: "1.5rem", textDecoration: "none", backgroundColor: "#25D366", color: "white" }}
                >
                  💬 Escribir al Comprador por WhatsApp
                </a>
              </>
            )}

            {internalState === "buscando" && (
              <div style={{ marginTop: "1.5rem", padding: "1rem", borderRadius: "12px", background: "rgba(234, 179, 8, 0.05)", border: "1px solid rgba(234, 179, 8, 0.2)", fontSize: "0.85rem", color: "#fde047" }}>
                ⚠️ Esperando que una empresa de compostaje, fabricante de alimento o pulpas adquiera el lote. El algoritmo express notificará automáticamente a las empresas con mayor prioridad de cercanía.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
