import React, { createContext, useState, useEffect } from "react";
import { initialSellers, initialBuyers, initialExcedentes } from "../db/mockData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [role, setRole] = useState("landing"); // landing, vendedor, comprador
  const [currentUser, setCurrentUser] = useState(null);
  
  const [sellers, setSellers] = useState(initialSellers);
  const [buyers, setBuyers] = useState(initialBuyers);
  const [listings, setListings] = useState(initialExcedentes);
  const [matches, setMatches] = useState([]);
  const [activeMatch, setActiveMatch] = useState(null);
  
  // Timer for active match
  const [timerSeconds, setTimerSeconds] = useState(0);

  // Distancia aproximada en km entre dos coordenadas en Bogotá
  const calcularDistancia = (coord1, coord2) => {
    if (!coord1 || !coord2) return 5; // Default distance if missing
    const latDiff = coord1.lat - coord2.lat;
    const lngDiff = coord1.lng - coord2.lng;
    return Math.max(0.1, Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) * 111.32);
  };

  // Algoritmo Express
  // S = P / (D * T)
  const calcularScoreCompatibilidad = (listing, buyer) => {
    // 1. Prioridad de Maduración (P)
    let P = 1.0;
    if (listing.estadoMaduracion.toLowerCase().includes("muy madura")) {
      P = 2.0;
    } else if (listing.estadoMaduracion.toLowerCase().includes("sobre") || listing.estadoMaduracion.toLowerCase().includes("crítica")) {
      P = 3.5;
    }

    // 2. Distancia (D) en km
    const D = calcularDistancia(listing.coordenadas, buyer.coordenadas);

    // 3. Tiempo de Respuesta (T) en horas (Estimamos velocidad promedio de 25 km/h en Bogotá)
    const T = Math.max(0.1, D / 25.0); // mínimo 6 minutos (0.1 horas)

    // Score S
    const S = P / (D * T);
    return {
      score: parseFloat(S.toFixed(2)),
      distancia: parseFloat(D.toFixed(2)),
      tiempoTransitoMinutos: Math.round(T * 60)
    };
  };

  // Buscar el mejor Match para un listado específico entre todas las empresas compradoras
  const buscarMejorMatchB2B = (listing) => {
    let mejorScore = -1;
    let mejorComprador = null;
    let detallesMatch = null;

    buyers.forEach(buyer => {
      const calculos = calcularScoreCompatibilidad(listing, buyer);
      if (calculos.score > mejorScore) {
        mejorScore = calculos.score;
        mejorComprador = buyer;
        detallesMatch = calculos;
      }
    });

    return {
      comprador: mejorComprador,
      ...detallesMatch
    };
  };

  // Crear un nuevo listado (excedente)
  const publicarExcedente = (tipoFruta, cantidadKg, estadoMaduracion, precioSugerido, vendedorId) => {
    const vendedor = sellers.find(s => s.id === vendedorId) || currentUser;
    if (!vendedor) return null;

    const nuevoListado = {
      id: `exc-${Date.now()}`,
      vendedorId: vendedor.id,
      vendedorNombre: vendedor.nombre,
      vendedorTelefono: vendedor.telefono || "+573101234567",
      vendedorUbicacion: vendedor.ubicacion,
      coordenadas: vendedor.coordenadas,
      tipoFruta,
      cantidadKg: parseFloat(cantidadKg),
      estadoMaduracion,
      precioSugerido: parseFloat(precioSugerido),
      timestamp: new Date().toISOString(),
      estadoTransaccion: "disponible"
    };

    setListings(prev => [nuevoListado, ...prev]);

    // Ejecutar algoritmo de emparejamiento Express inmediatamente
    const mejorMatch = buscarMejorMatchB2B(nuevoListado);
    
    // Iniciar el Match Activo para el vendedor
    const matchObject = {
      id: `match-${Date.now()}`,
      listing: nuevoListado,
      comprador: mejorMatch.comprador,
      score: mejorMatch.score,
      distancia: mejorMatch.distancia,
      tiempoEstimado: mejorMatch.tiempoTransitoMinutos,
      estado: "buscando" // buscando, emparejado, en_camino, entregado
    };

    setActiveMatch(matchObject);
    setTimerSeconds(45 * 60); // 45 minutos en segundos

    return matchObject;
  };

  // Simular la adquisición de un lote por parte de un comprador B2B
  const adquirirLoteB2B = (listingId, compradorId) => {
    const comprador = buyers.find(b => b.id === compradorId) || currentUser;
    if (!comprador) return;

    setListings(prev => prev.map(item => {
      if (item.id === listingId) {
        return { ...item, estadoTransaccion: "emparejado" };
      }
      return item;
    }));

    const listing = listings.find(l => l.id === listingId);
    if (!listing) return;

    const calculos = calcularScoreCompatibilidad(listing, comprador);

    const nuevoMatch = {
      id: `match-${Date.now()}`,
      listing: { ...listing, estadoTransaccion: "emparejado" },
      comprador,
      score: calculos.score,
      distancia: calculos.distancia,
      tiempoEstimado: calculos.tiempoTransitoMinutos,
      estado: "emparejado",
      timestamp: new Date().toISOString()
    };

    setMatches(prev => [nuevoMatch, ...prev]);
    setActiveMatch(nuevoMatch);
    setTimerSeconds(45 * 60); // 45 minutos de recogida

    // Generar enlace de WhatsApp
    const mensajeWhatsApp = encodeURIComponent(
      `Hola ${listing.vendedorNombre}, soy de la empresa ${comprador.razonSocial}. Vi tu publicación en Eco-Conecta de ${listing.cantidadKg} kg de ${listing.tipoFruta} (${listing.estadoMaduracion}). Ya vamos en camino a recogerla a ${listing.vendedorUbicacion}.`
    );
    const linkWhatsApp = `https://api.whatsapp.com/send?phone=${listing.vendedorTelefono.replace("+", "")}&text=${mensajeWhatsApp}`;
    
    // Abrir enlace en nueva pestaña
    window.open(linkWhatsApp, "_blank");

    return nuevoMatch;
  };

  // Registrar un vendedor nuevo
  const registrarVendedor = (nombre, telefono, ubicacion, lat = 4.6097, lng = -74.0817) => {
    const nuevoVendedor = {
      id: `vend-${Date.now()}`,
      nombre,
      telefono,
      ubicacion,
      coordenadas: { lat, lng }
    };
    setSellers(prev => [...prev, nuevoVendedor]);
    setCurrentUser(nuevoVendedor);
    setRole("vendedor");
    return nuevoVendedor;
  };

  // Registrar un comprador nuevo
  const registrarComprador = (razonSocial, categoria, lat = 4.6097, lng = -74.0817) => {
    const nuevoComprador = {
      id: `comp-${Date.now()}`,
      razonSocial,
      categoria,
      coordenadas: { lat, lng },
      telefono: "+573009990000"
    };
    setBuyers(prev => [...prev, nuevoComprador]);
    setCurrentUser(nuevoComprador);
    setRole("comprador");
    return nuevoComprador;
  };

  // Manejar el temporizador dinámico del Match activo
  useEffect(() => {
    let interval = null;
    if (activeMatch && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            // Al terminar el tiempo, marcar como completado/entregado para simular éxito
            if (activeMatch.estado === "buscando" || activeMatch.estado === "emparejado") {
              const updatedMatch = { ...activeMatch, estado: "en_camino" };
              setActiveMatch(updatedMatch);
              return 15 * 60; // Dar 15 minutos más para simular transporte
            } else if (activeMatch.estado === "en_camino") {
              const completedMatch = { ...activeMatch, estado: "entregado" };
              setMatches(prevMatches => [completedMatch, ...prevMatches]);
              setActiveMatch(null);
              // Actualizar el estado de la fruta en las publicaciones
              setListings(prevListings => prevListings.map(item => {
                if (item.id === completedMatch.listing.id) {
                  return { ...item, estadoTransaccion: "vendido" };
                }
                return item;
              }));
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (activeMatch && timerSeconds === 0) {
      // Simular progresión del estado del match si se inicia manual
      if (activeMatch.estado === "buscando") {
        setTimeout(() => {
          setActiveMatch(prev => ({ ...prev, estado: "emparejado" }));
          setTimerSeconds(45 * 60);
        }, 3000); // 3 segundos buscando y encuentra match
      }
    }
    return () => clearInterval(interval);
  }, [activeMatch, timerSeconds]);

  // Simular la entrega para pruebas rápidas
  const forzarEntregaMatch = () => {
    if (!activeMatch) return;
    const completedMatch = { ...activeMatch, estado: "entregado", timestamp: new Date().toISOString() };
    setMatches(prev => [completedMatch, ...prev]);
    setListings(prev => prev.map(item => {
      if (item.id === activeMatch.listing.id) {
        return { ...item, estadoTransaccion: "vendido" };
      }
      return item;
    }));
    setActiveMatch(null);
    setTimerSeconds(0);
  };

  // Calcular estadísticas acumuladas (historial + simuladas)
  const obtenerEstadisticas = () => {
    // Transacciones exitosas reales
    const ventasExitosas = matches.filter(m => m.estado === "entregado" || m.estado === "emparejado");
    
    // Sumar el dinero de lotes vendidos
    const dineroRealRecuperado = ventasExitosas.reduce((acc, m) => acc + m.listing.precioSugerido, 0);
    const kgSalvadosReal = ventasExitosas.reduce((acc, m) => acc + m.listing.cantidadKg, 0);

    // Sumamos datos simulados históricos para que el gráfico sea atractivo de entrada
    // Supongamos que ya se han salvado 1,250 kg de fruta históricamente en la plataforma
    const kgHistoricos = 1245;
    const dineroHistoricoCOP = 987000;

    const totalKgSalvados = kgSalvadosReal + kgHistoricos;
    const totalDineroRecuperado = dineroRealRecuperado + dineroHistoricoCOP;

    // Cálculo ecológico: 1 kg de residuos de comida en vertedero equivale a aprox. 1.9 kg de emisiones de CO2 equivalente
    const co2MitigadoKg = totalKgSalvados * 1.9;

    return {
      dineroRecuperado: totalDineroRecuperado,
      kgSalvados: totalKgSalvados,
      co2MitigadoTons: parseFloat((co2MitigadoKg / 1000).toFixed(2)),
      totalVentasCount: ventasExitosas.length + 34 // 34 históricas
    };
  };

  return (
    <AppContext.Provider value={{
      role,
      setRole,
      currentUser,
      setCurrentUser,
      sellers,
      buyers,
      listings,
      setListings,
      matches,
      activeMatch,
      setActiveMatch,
      timerSeconds,
      setTimerSeconds,
      calcularDistancia,
      calcularScoreCompatibilidad,
      publicarExcedente,
      adquirirLoteB2B,
      registrarVendedor,
      registrarComprador,
      obtenerEstadisticas,
      forzarEntregaMatch
    }}>
      {children}
    </AppContext.Provider>
  );
};
