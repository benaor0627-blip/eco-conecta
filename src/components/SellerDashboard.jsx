import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { frutaCatalogo } from "../db/mockData";

export default function SellerDashboard() {
  const { currentUser, publicarExcedente, setRole } = useContext(AppContext);
  const [selectedFruit, setSelectedFruit] = useState(frutaCatalogo[0]);
  const [cantidadKg, setCantidadKg] = useState(25);
  const [ripeness, setRipeness] = useState(2); // 1: Madura, 2: Muy Madura, 3: Sobre-madura

  // Determinar factor de precio según maduración
  const getRipenessFactor = () => {
    if (ripeness === 1) return 1.0; // Madura
    if (ripeness === 2) return 0.65; // Muy Madura
    return 0.35; // Sobre-madura
  };

  const getRipenessLabel = () => {
    if (ripeness === 1) return "Madura (Consumo Humano)";
    if (ripeness === 2) return "Muy Madura (Pulpa/Compost)";
    return "Sobre-madura (Solo Compost)";
  };

  const calcularPrecioSugerido = () => {
    const base = selectedFruit.precioBasePorKg * cantidadKg;
    const factor = getRipenessFactor();
    return Math.round(base * factor);
  };

  const handlePublish = () => {
    const precio = calcularPrecioSugerido();
    const maduracionText = getRipenessLabel();
    
    publicarExcedente(
      selectedFruit.nombre,
      cantidadKg,
      maduracionText,
      precio,
      currentUser ? currentUser.id : "vend-001"
    );

    // Redirigir a la pantalla 3 (Rastreador) cambiando un estado local o rol temporalmente
    setRole("tracker");
  };

  return (
    <div className="container seller-layout">
      <div className="glass-panel">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <div>
            <h2 style={{ fontSize: "1.5rem", color: "#fff" }}>Reportar Excedente 🍏</h2>
            <p style={{ color: "var(--color-text-secondary)", fontSize: "0.9rem" }}>
              Vendedor: <strong>{currentUser ? currentUser.nombre : "Nohora Gómez"}</strong>
            </p>
          </div>
          <button className="btn btn-secondary" style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }} onClick={() => setRole("landing")}>
            Cerrar Sesión
          </button>
        </div>

        {/* 1. Selector de Fruta con Cards Táctiles */}
        <div className="form-group">
          <label className="form-label">Selecciona el tipo de fruta:</label>
          <div className="fruit-grid">
            {frutaCatalogo.map(fruta => (
              <div 
                key={fruta.nombre} 
                className={`fruit-card ${selectedFruit.nombre === fruta.nombre ? "active" : ""}`}
                onClick={() => setSelectedFruit(fruta)}
              >
                <span className="fruit-emoji">{fruta.emoji}</span>
                <span className="fruit-name" style={{ color: selectedFruit.nombre === fruta.nombre ? "var(--color-lime)" : "#fff" }}>
                  {fruta.nombre}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Control de Volumen con Slider */}
        <div className="slider-container">
          <div className="slider-header">
            <span className="form-label" style={{ margin: 0 }}>¿Qué cantidad tienes?</span>
            <span className="slider-value">{cantidadKg} kg</span>
          </div>
          <input 
            type="range" 
            min="5" 
            max="150" 
            step="5"
            value={cantidadKg} 
            onChange={(e) => setCantidadKg(parseInt(e.target.value))}
            className="slider-input"
          />
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--color-text-muted)", fontSize: "0.8rem", marginTop: "0.5rem" }}>
            <span>Min: 5 kg</span>
            <span>Max: 150 kg</span>
          </div>
        </div>

        {/* 3. Estado de Maduración */}
        <div className="ripeness-container">
          <label className="form-label">Estado de Maduración:</label>
          <div className="ripeness-grid">
            <div 
              className={`ripeness-option ${ripeness === 1 ? "active ripeness-1" : ""}`}
              onClick={() => setRipeness(1)}
            >
              <div className="ripeness-dot green"></div>
              <strong style={{ color: ripeness === 1 ? "#4ade80" : "#fff" }}>Madura 🟢</strong>
              <span style={{ fontSize: "0.75rem", color: "var(--color-text-secondary)" }}>Consumo / Restaurantes</span>
            </div>

            <div 
              className={`ripeness-option ${ripeness === 2 ? "active ripeness-2" : ""}`}
              onClick={() => setRipeness(2)}
            >
              <div className="ripeness-dot yellow"></div>
              <strong style={{ color: ripeness === 2 ? "#fde047" : "#fff" }}>Muy Madura 🟡</strong>
              <span style={{ fontSize: "0.75rem", color: "var(--color-text-secondary)" }}>Pulpa / Compostaje</span>
            </div>

            <div 
              className={`ripeness-option ${ripeness === 3 ? "active ripeness-3" : ""}`}
              onClick={() => setRipeness(3)}
            >
              <div className="ripeness-dot red"></div>
              <strong style={{ color: ripeness === 3 ? "#f87171" : "#fff" }}>Sobre-madura 🔴</strong>
              <span style={{ fontSize: "0.75rem", color: "var(--color-text-secondary)" }}>Solo Compost Industrial</span>
            </div>
          </div>
        </div>

        {/* 4. Resumen de Precio Estimado */}
        <div className="price-summary">
          <div className="price-label">Valor Estimado a Recibir:</div>
          <div className="price-val">
            ${calcularPrecioSugerido().toLocaleString("es-CO")} COP
          </div>
        </div>

        {/* Botón de Publicación */}
        <button 
          className="btn btn-primary" 
          style={{ width: "100%", padding: "1.1rem", fontSize: "1.1rem", borderRadius: "14px" }}
          onClick={handlePublish}
        >
          🚀 Publicar Excedente Ahora
        </button>
      </div>
    </div>
  );
}
