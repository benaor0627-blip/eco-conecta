export const initialSellers = [
  {
    id: "vend-001",
    nombre: "Nohora Gómez",
    ubicacion: "Calle 13 con Carrera 10, San Victorino",
    coordenadas: { lat: 4.6012, lng: -74.0758 },
    telefono: "+573101234567"
  },
  {
    id: "vend-002",
    nombre: "José Vicente Beltrán",
    ubicacion: "Entrada Principal Corabastos, Keneddy",
    coordenadas: { lat: 4.6288, lng: -74.1539 },
    telefono: "+573129876543"
  },
  {
    id: "vend-003",
    nombre: "María Consuelo Pinzón",
    ubicacion: "Plaza de Paloquemao, Calle 19",
    coordenadas: { lat: 4.6190, lng: -74.0886 },
    telefono: "+573155554433"
  },
  {
    id: "vend-004",
    nombre: "Luis Eduardo Castro",
    ubicacion: "Carrera 7 con Calle 22, Centro",
    coordenadas: { lat: 4.6110, lng: -74.0715 },
    telefono: "+573204445566"
  }
];

export const initialBuyers = [
  {
    id: "comp-501",
    razonSocial: "Frutiorgánicos del Centro S.A.S",
    categoria: "Compostaje Industrial",
    coordenadas: { lat: 4.5980, lng: -74.0805 },
    telefono: "+573111111111"
  },
  {
    id: "comp-502",
    razonSocial: "BioAbonos de la Sabana",
    categoria: "Compostaje Industrial",
    coordenadas: { lat: 4.6750, lng: -74.1380 },
    telefono: "+573188887766"
  },
  {
    id: "comp-503",
    razonSocial: "Pulpas Gourmet Chapinero",
    categoria: "Consumo Humano / Restaurantes",
    coordenadas: { lat: 4.6480, lng: -74.0600 },
    telefono: "+573009998877"
  },
  {
    id: "comp-504",
    razonSocial: "NutriAnimal del Sur",
    categoria: "Alimento Animal",
    coordenadas: { lat: 4.6100, lng: -74.1850 },
    telefono: "+573142223344"
  }
];

export const initialExcedentes = [
  {
    id: "exc-101",
    vendedorId: "vend-001",
    vendedorNombre: "Nohora Gómez",
    vendedorTelefono: "+573101234567",
    vendedorUbicacion: "Calle 13 con Carrera 10, San Victorino",
    coordenadas: { lat: 4.6012, lng: -74.0758 },
    tipoFruta: "Mango Tomy",
    cantidadKg: 15,
    estadoMaduracion: "Muy Madura (Pulpa/Compost)",
    precioSugerido: 12000,
    timestamp: "2026-05-19T17:30:00Z",
    estadoTransaccion: "disponible"
  },
  {
    id: "exc-102",
    vendedorId: "vend-002",
    vendedorNombre: "José Vicente Beltrán",
    vendedorTelefono: "+573129876543",
    vendedorUbicacion: "Entrada Principal Corabastos, Keneddy",
    coordenadas: { lat: 4.6288, lng: -74.1539 },
    tipoFruta: "Banano",
    cantidadKg: 45,
    estadoMaduracion: "Madura (Consumo Humano)",
    precioSugerido: 35000,
    timestamp: "2026-05-19T19:15:00Z",
    estadoTransaccion: "disponible"
  },
  {
    id: "exc-103",
    vendedorId: "vend-003",
    vendedorNombre: "María Consuelo Pinzón",
    vendedorTelefono: "+573155554433",
    vendedorUbicacion: "Plaza de Paloquemao, Calle 19",
    coordenadas: { lat: 4.6190, lng: -74.0886 },
    tipoFruta: "Naranja",
    cantidadKg: 80,
    estadoMaduracion: "Sobre-madura (Compost)",
    precioSugerido: 20000,
    timestamp: "2026-05-19T20:00:00Z",
    estadoTransaccion: "disponible"
  }
];

export const frutaCatalogo = [
  { nombre: "Mango", emoji: "🥭", precioBasePorKg: 800 },
  { nombre: "Banano", emoji: "🍌", precioBasePorKg: 600 },
  { nombre: "Guayaba", emoji: "🍈", precioBasePorKg: 700 },
  { nombre: "Naranja", emoji: "🍊", precioBasePorKg: 500 },
  { nombre: "Piña", emoji: "🍍", precioBasePorKg: 900 },
  { nombre: "Papaya", emoji: "🛞", emojiOverride: "🥭", precioBasePorKg: 750 } // using papaya emoji
];
