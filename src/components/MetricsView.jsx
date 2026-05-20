import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function MetricsView() {
  const { matches, obtenerEstadisticas, setRole } = useContext(AppContext);
  const stats = obtenerEstadisticas();

  // Datos simulados para el gráfico de barras por fruta
  const datosFruta = [
    { fruta: "Mango", kg: 380, pct: "75%" },
    { fruta: "Banano", kg: 450, pct: "90%" },
    { fruta: "Guayaba", kg: 180, pct: "36%" },
    { fruta: "Naranja", kg: 290, pct: "58%" }
  ];

  // Listar todas las transacciones exitosas (las del historial + la simulación)
  const transaccionesRecientes = [
    { id: "tx-h1", vendedor: "José Vicente Beltrán", comprador: "NutriAnimal del Sur", fruta: "Banano", cantidad: 45, precio: 35000, fecha: "Hoy" },
    { id: "tx-h2", vendedor: "Nohora Gómez", comprador: "Frutiorgánicos del Centro", fruta: "Mango Tomy", cantidad: 15, precio: 12000, fecha: "Ayer" },
    { id: "tx-h3", vendedor: "María Consuelo Pinzón", comprador: "BioAbonos de la Sabana", fruta: "Naranja", cantidad: 80, precio: 20000, fecha: "Ayer" },
    ...matches.filter(m => m.estado === "entregado").map(m => ({
      id: m.id,
      vendedor: m.listing.vendedorNombre,
      comprador: m.comprador.razonSocial,
      fruta: m.listing.tipoFruta,
      cantidad: m.listing.cantidadKg,
      precio: m.listing.precioSugerido,
      fecha: "Reciente"
    }))
  ];

  return (
    <div className="container">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "2rem", color: "#fff" }}>Métricas de Impacto Ambiental y Social 📈</h1>
          <p style={{ color: "var(--color-text-secondary)" }}>
            Visualización del valor económico e impacto ambiental recuperado.
          </p>
        </div>
        <button className="btn btn-secondary" onClick={() => setRole("comprador")}>
          Consola Comprador B2B
        </button>
      </div>

      {/* Grid de Métricas Principales */}
      <div className="metrics-summary-grid">
        <div className="metric-card">
          <div className="metric-icon-box">💵</div>
          <div className="metric-details">
            <h4>Ingresos Recuperados</h4>
            <p style={{ color: "var(--color-lime)" }}>${stats.dineroRecuperado.toLocaleString("es-CO")} COP</p>
            <span style={{ fontSize: "0.8rem", color: "var(--color-success)", fontWeight: "500" }}>
              ✓ +30% del ingreso promedio diario de vendedores
            </span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon-box">♻️</div>
          <div className="metric-details">
            <h4>Excedentes Rescatados</h4>
            <p>{stats.kgSalvados.toLocaleString("es-CO")} kg</p>
            <span style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>
              Divertidod del vertedero Doña Juana
            </span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon-box">🌱</div>
          <div className="metric-details">
            <h4>Emisiones de CO₂ Evitadas</h4>
            <p style={{ color: "#a3e635" }}>{stats.co2MitigadoTons} Tons</p>
            <span style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>
              Equivalente a plantar ~48 árboles nuevos
            </span>
          </div>
        </div>
      </div>

      {/* Gráficos Visuales */}
      <div className="charts-grid">
        {/* Gráfico 1: Barras Simulado */}
        <div className="chart-card">
          <h3>Excedentes Salvados por Tipo de Fruta (kg)</h3>
          <div className="bar-chart-simulated">
            {datosFruta.map(item => (
              <div className="bar-col" key={item.fruta}>
                <div 
                  className="bar-fill" 
                  style={{ height: item.pct }} 
                  data-value={`${item.kg} kg`}
                ></div>
                <div className="bar-label">{item.fruta}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Gráfico 2: Progress Ring Circular */}
        <div className="chart-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <h3>Meta de Rescate del Mes</h3>
          <div className="circular-chart-container">
            <svg className="circular-svg" viewBox="0 0 36 36">
              <path className="circular-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="circular-fill" strokeDasharray="76 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <text x="18" y="20.35" className="circular-text">76%</text>
            </svg>
            <p style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)", textAlign: "center", marginTop: "1rem" }}>
              760 kg salvados de la meta mensual de 1,000 kg.
            </p>
          </div>
        </div>
      </div>

      {/* Historial de Transacciones */}
      <div className="history-card">
        <h3>Historial Reciente de Recolección B2B</h3>
        <div style={{ overflowX: "auto" }}>
          <table className="offers-table">
            <thead>
              <tr>
                <th>ID Transacción</th>
                <th>Vendedor Ambulante</th>
                <th>Empresa Compradora B2B</th>
                <th>Fruta / Cantidad</th>
                <th>Precio Transado</th>
                <th>Fecha</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {transaccionesRecientes.map((tx, idx) => (
                <tr key={tx.id || idx}>
                  <td style={{ fontFamily: "monospace", color: "var(--color-text-secondary)" }}>
                    #{tx.id.substring(0, 8)}
                  </td>
                  <td>{tx.vendedor}</td>
                  <td>{tx.comprador}</td>
                  <td>
                    <strong>{tx.fruta}</strong> ({tx.cantidad} kg)
                  </td>
                  <td style={{ color: "var(--color-lime)", fontWeight: "600" }}>
                    ${tx.precio.toLocaleString("es-CO")} COP
                  </td>
                  <td>{tx.fecha}</td>
                  <td>
                    <span className="badge-ripeness madura" style={{ fontSize: "0.75rem", padding: "0.25rem 0.5rem" }}>
                      Entregado ✓
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
