import React, { useState, useEffect, useMemo } from 'react';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, onSnapshot, addDoc, deleteDoc, doc, setDoc, writeBatch } from 'firebase/firestore';
import {
  BarChart2,
  Activity,
  FileText,
  Settings,
  ShieldAlert,
  UploadCloud,
  Trash2,
  CheckCircle2,
  Trophy,
  Globe,
  Users,
  ChevronDown,
  ChevronRight,
  Award,
  Edit3,
  Save,
  X,
  Download,
  Smartphone,
  FileSpreadsheet,
  Search
} from 'lucide-react';

// CONFIGURACIÓN DE FIREBASE CONECTADA
const firebaseConfig = {
  apiKey: "AIzaSyCRFpHmcNmGVxg9Zq56hrHe_twwKEfs0lQ",
  authDomain: "sele-colombia-femenina-mayores.firebaseapp.com",
  projectId: "sele-colombia-femenina-mayores",
  storageBucket: "sele-colombia-femenina-mayores.firebasestorage.app",
  messagingSenderId: "404994970807",
  appId: "1:404994970807:web:0c272f31874f289b5d2932",
  measurementId: "G-Q1CM6SJSS0"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// BASE HISTÓRICA COMPLETA (55 PARTIDOS CON ESTADÍSTICAS ACTUALIZADAS)
const historicalData = [
  {
    "id": "hist_01",
    "numero": 1,
    "fecha": "2023-10-26",
    "rival": "Estados Unidos",
    "golesCol": 0,
    "golesRiv": 0,
    "tipo": "Fecha FIFA",
    "resultado": "Empatado",
    "ranking": 2,
    "confederacion": "Concacaf",
    "remates": 3,
    "rematesArco": 2,
    "posesion": 46.0,
    "pases": 333,
    "precisionPases": 74.0,
    "faltas": 11,
    "amarillas": 2,
    "rojas": 0,
    "tirosEsquina": 1,
    "fueraLugar": 0,
    "esHistorico": true
  },
  {
    "id": "hist_02",
    "numero": 2,
    "fecha": "2023-10-29",
    "rival": "Estados Unidos",
    "golesCol": 0,
    "golesRiv": 3,
    "tipo": "Fecha FIFA",
    "resultado": "Perdido",
    "ranking": 2,
    "confederacion": "Concacaf",
    "remates": 3,
    "rematesArco": 2,
    "posesion": 43.0,
    "pases": 298,
    "precisionPases": 73.0,
    "faltas": 27,
    "amarillas": 4,
    "rojas": 0,
    "tirosEsquina": 2,
    "fueraLugar": 1,
    "esHistorico": true
  },
  {
    "id": "hist_03",
    "numero": 3,
    "fecha": "2024-12-02",
    "rival": "Nueva Zelanda",
    "golesCol": 0,
    "golesRiv": 0,
    "tipo": "Fecha FIFA",
    "resultado": "Empatado",
    "ranking": 33,
    "confederacion": "OFC",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_04",
    "numero": 4,
    "fecha": "2024-12-05",
    "rival": "Nueva Zelanda",
    "golesCol": 1,
    "golesRiv": 0,
    "tipo": "Fecha FIFA",
    "resultado": "Ganado",
    "ranking": 33,
    "confederacion": "OFC",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_05",
    "numero": 5,
    "fecha": "2024-02-21",
    "rival": "Panamá",
    "golesCol": 6,
    "golesRiv": 0,
    "tipo": "Copa Oro",
    "resultado": "Ganado",
    "ranking": 54,
    "confederacion": "Concacaf",
    "remates": 28,
    "rematesArco": 14,
    "posesion": 73.0,
    "pases": 773,
    "precisionPases": 86.0,
    "faltas": 8,
    "amarillas": 1,
    "rojas": 0,
    "tirosEsquina": 3,
    "fueraLugar": 1,
    "esHistorico": true
  },
  {
    "id": "hist_06",
    "numero": 6,
    "fecha": "2024-02-24",
    "rival": "Brazil",
    "golesCol": 0,
    "golesRiv": 1,
    "tipo": "Copa Oro",
    "resultado": "Perdido",
    "ranking": 7,
    "confederacion": "Conmebol",
    "remates": 11,
    "rematesArco": 0,
    "posesion": 57.0,
    "pases": 341,
    "precisionPases": 70.0,
    "faltas": 13,
    "amarillas": 3,
    "rojas": 0,
    "tirosEsquina": 5,
    "fueraLugar": 1,
    "esHistorico": true
  },
  {
    "id": "hist_07",
    "numero": 7,
    "fecha": "2024-02-27",
    "rival": "Puerto Rico",
    "golesCol": 2,
    "golesRiv": 0,
    "tipo": "Copa Oro",
    "resultado": "Ganado",
    "ranking": 77,
    "confederacion": "Concacaf",
    "remates": 11,
    "rematesArco": 8,
    "posesion": 73.0,
    "pases": 654,
    "precisionPases": 84.0,
    "faltas": 12,
    "amarillas": 1,
    "rojas": 0,
    "tirosEsquina": 3,
    "fueraLugar": 3,
    "esHistorico": true
  },
  {
    "id": "hist_08",
    "numero": 8,
    "fecha": "2024-03-03",
    "rival": "Estados Unidos",
    "golesCol": 0,
    "golesRiv": 3,
    "tipo": "Copa Oro",
    "resultado": "Perdido",
    "ranking": 2,
    "confederacion": "Concacaf",
    "remates": 7,
    "rematesArco": 3,
    "posesion": 56.0,
    "pases": 384,
    "precisionPases": 66.0,
    "faltas": 16,
    "amarillas": 4,
    "rojas": 0,
    "tirosEsquina": 3,
    "fueraLugar": 5,
    "esHistorico": true
  },
  {
    "id": "hist_09",
    "numero": 9,
    "fecha": "2024-04-07",
    "rival": "Mexico",
    "golesCol": 1,
    "golesRiv": 0,
    "tipo": "Fecha FIFA",
    "resultado": "Ganado",
    "ranking": 28,
    "confederacion": "Concacaf",
    "remates": 11,
    "rematesArco": 4,
    "posesion": 45.0,
    "pases": 267,
    "precisionPases": 67.0,
    "faltas": 14,
    "amarillas": 1,
    "rojas": 0,
    "tirosEsquina": 2,
    "fueraLugar": 3,
    "esHistorico": true
  },
  {
    "id": "hist_10",
    "numero": 10,
    "fecha": "2024-04-09",
    "rival": "Guatemala",
    "golesCol": 3,
    "golesRiv": 0,
    "tipo": "Fecha FIFA",
    "resultado": "Ganado",
    "ranking": 82,
    "confederacion": "Concacaf",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_11",
    "numero": 11,
    "fecha": "2024-05-30",
    "rival": "Venezuela",
    "golesCol": 2,
    "golesRiv": 0,
    "tipo": "Fecha FIFA",
    "resultado": "Ganado",
    "ranking": 42,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_12",
    "numero": 12,
    "fecha": "2024-06-02",
    "rival": "Venezuela",
    "golesCol": 3,
    "golesRiv": 0,
    "tipo": "Fecha FIFA",
    "resultado": "Ganado",
    "ranking": 42,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_13",
    "numero": 13,
    "fecha": "2024-07-13",
    "rival": "Ecuador",
    "golesCol": 1,
    "golesRiv": 2,
    "tipo": "Fecha FIFA",
    "resultado": "Perdido",
    "ranking": 60,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_14",
    "numero": 14,
    "fecha": "2024-07-25",
    "rival": "Francia",
    "golesCol": 2,
    "golesRiv": 3,
    "tipo": "Olímpicos 2024",
    "resultado": "Perdido",
    "ranking": 6,
    "confederacion": "UEFA",
    "remates": 16,
    "rematesArco": 4,
    "posesion": 39.0,
    "pases": 310,
    "precisionPases": 75.16,
    "faltas": 11,
    "amarillas": 1,
    "rojas": 1,
    "tirosEsquina": 5,
    "fueraLugar": 2,
    "esHistorico": true
  },
  {
    "id": "hist_15",
    "numero": 15,
    "fecha": "2024-07-28",
    "rival": "Nueva Zelanda",
    "golesCol": 2,
    "golesRiv": 0,
    "tipo": "Olímpicos 2024",
    "resultado": "Ganado",
    "ranking": 33,
    "confederacion": "OFC",
    "remates": 18,
    "rematesArco": 7,
    "posesion": 64.0,
    "pases": 567,
    "precisionPases": 84.13,
    "faltas": 7,
    "amarillas": 0,
    "rojas": 0,
    "tirosEsquina": 8,
    "fueraLugar": 0,
    "esHistorico": true
  },
  {
    "id": "hist_16",
    "numero": 16,
    "fecha": "2024-07-31",
    "rival": "Canada",
    "golesCol": 0,
    "golesRiv": 1,
    "tipo": "Olímpicos 2024",
    "resultado": "Perdido",
    "ranking": 9,
    "confederacion": "Concacaf",
    "remates": 10,
    "rematesArco": 5,
    "posesion": 52.0,
    "pases": 429,
    "precisionPases": 79.49,
    "faltas": 13,
    "amarillas": 3,
    "rojas": 0,
    "tirosEsquina": 3,
    "fueraLugar": 2,
    "esHistorico": true
  },
  {
    "id": "hist_17",
    "numero": 17,
    "fecha": "2024-08-03",
    "rival": "España",
    "golesCol": 2,
    "golesRiv": 2,
    "tipo": "Olímpicos 2024",
    "resultado": "Empatado",
    "ranking": 1,
    "confederacion": "UEFA",
    "remates": 7,
    "rematesArco": 5,
    "posesion": 28.0,
    "pases": 286,
    "precisionPases": 61.54,
    "faltas": 12,
    "amarillas": 1,
    "rojas": 0,
    "tirosEsquina": 2,
    "fueraLugar": 2,
    "esHistorico": true
  },
  {
    "id": "hist_18",
    "numero": 18,
    "fecha": "2024-10-26",
    "rival": "Brazil",
    "golesCol": 1,
    "golesRiv": 1,
    "tipo": "Fecha FIFA",
    "resultado": "Empatado",
    "ranking": 7,
    "confederacion": "Conmebol",
    "remates": 7,
    "rematesArco": 2,
    "posesion": 40.0,
    "pases": null,
    "precisionPases": null,
    "faltas": 18,
    "amarillas": 2,
    "rojas": 0,
    "tirosEsquina": 2,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_19",
    "numero": 19,
    "fecha": "2024-10-29",
    "rival": "Brazil",
    "golesCol": 1,
    "golesRiv": 3,
    "tipo": "Fecha FIFA",
    "resultado": "Perdido",
    "ranking": 7,
    "confederacion": "Conmebol",
    "remates": 11,
    "rematesArco": 3,
    "posesion": 45.0,
    "pases": 127,
    "precisionPases": null,
    "faltas": 9,
    "amarillas": 0,
    "rojas": 1,
    "tirosEsquina": 4,
    "fueraLugar": 1,
    "esHistorico": true
  },
  {
    "id": "hist_20",
    "numero": 20,
    "fecha": "2024-11-30",
    "rival": "Argentina",
    "golesCol": 1,
    "golesRiv": 1,
    "tipo": "Fecha FIFA",
    "resultado": "Empatado",
    "ranking": 30,
    "confederacion": "Conmebol",
    "remates": 10,
    "rematesArco": 5,
    "posesion": 68.0,
    "pases": 539,
    "precisionPases": 77.74,
    "faltas": 22,
    "amarillas": 3,
    "rojas": 0,
    "tirosEsquina": 2,
    "fueraLugar": 5,
    "esHistorico": true
  },
  {
    "id": "hist_21",
    "numero": 21,
    "fecha": "2025-02-20",
    "rival": "Estados Unidos",
    "golesCol": 0,
    "golesRiv": 2,
    "tipo": "She B. Cup",
    "resultado": "Perdido",
    "ranking": 2,
    "confederacion": "Concacaf",
    "remates": 7,
    "rematesArco": 0,
    "posesion": 37.0,
    "pases": 210,
    "precisionPases": null,
    "faltas": 14,
    "amarillas": 3,
    "rojas": 0,
    "tirosEsquina": 4,
    "fueraLugar": 0,
    "esHistorico": true
  },
  {
    "id": "hist_22",
    "numero": 22,
    "fecha": "2025-02-23",
    "rival": "Japón",
    "golesCol": 1,
    "golesRiv": 4,
    "tipo": "She B. Cup",
    "resultado": "Perdido",
    "ranking": 5,
    "confederacion": "AFC",
    "remates": 5,
    "rematesArco": 2,
    "posesion": 40.0,
    "pases": 317,
    "precisionPases": null,
    "faltas": 16,
    "amarillas": 1,
    "rojas": 0,
    "tirosEsquina": 3,
    "fueraLugar": 1,
    "esHistorico": true
  },
  {
    "id": "hist_23",
    "numero": 23,
    "fecha": "2025-02-26",
    "rival": "Australia",
    "golesCol": 2,
    "golesRiv": 1,
    "tipo": "She B. Cup",
    "resultado": "Ganado",
    "ranking": 15,
    "confederacion": "AFC",
    "remates": 12,
    "rematesArco": 4,
    "posesion": 50.0,
    "pases": 363,
    "precisionPases": null,
    "faltas": 10,
    "amarillas": 1,
    "rojas": 0,
    "tirosEsquina": 3,
    "fueraLugar": 1,
    "esHistorico": true
  },
  {
    "id": "hist_24",
    "numero": 24,
    "fecha": "2025-04-06",
    "rival": "Japón",
    "golesCol": 1,
    "golesRiv": 1,
    "tipo": "Fecha FIFA",
    "resultado": "Empatado",
    "ranking": 5,
    "confederacion": "AFC",
    "remates": 1,
    "rematesArco": 1,
    "posesion": 36.0,
    "pases": null,
    "precisionPases": null,
    "faltas": 0,
    "amarillas": 1,
    "rojas": 0,
    "tirosEsquina": 0,
    "fueraLugar": 2,
    "esHistorico": true
  },
  {
    "id": "hist_25",
    "numero": 25,
    "fecha": "2025-04-08",
    "rival": "Japón",
    "golesCol": 1,
    "golesRiv": 6,
    "tipo": "Amistoso",
    "resultado": "Perdido",
    "ranking": 5,
    "confederacion": "AFC",
    "remates": 2,
    "rematesArco": 1,
    "posesion": 45.0,
    "pases": 408,
    "precisionPases": 81.37,
    "faltas": 9,
    "amarillas": 1,
    "rojas": 0,
    "tirosEsquina": 0,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_26",
    "numero": 26,
    "fecha": "2025-05-30",
    "rival": "Corea del Sur",
    "golesCol": 1,
    "golesRiv": 0,
    "tipo": "Fecha FIFA",
    "resultado": "Ganado",
    "ranking": 17,
    "confederacion": "AFC",
    "remates": 2,
    "rematesArco": 1,
    "posesion": 50.0,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": 1,
    "rojas": 0,
    "tirosEsquina": 3,
    "fueraLugar": 3,
    "esHistorico": true
  },
  {
    "id": "hist_27",
    "numero": 27,
    "fecha": "2025-06-02",
    "rival": "Corea del Sur",
    "golesCol": 1,
    "golesRiv": 1,
    "tipo": "Fecha FIFA",
    "resultado": "Empatado",
    "ranking": 17,
    "confederacion": "AFC",
    "remates": 13,
    "rematesArco": 6,
    "posesion": 50.0,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": 5,
    "rojas": 0,
    "tirosEsquina": 5,
    "fueraLugar": 1,
    "esHistorico": true
  },
  {
    "id": "hist_28",
    "numero": 28,
    "fecha": "2025-06-27",
    "rival": "Mexico",
    "golesCol": 0,
    "golesRiv": 0,
    "tipo": "Fecha FIFA",
    "resultado": "Empatado",
    "ranking": 28,
    "confederacion": "Concacaf",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_29",
    "numero": 29,
    "fecha": "2025-07-02",
    "rival": "Mexico",
    "golesCol": 0,
    "golesRiv": 1,
    "tipo": "Fecha FIFA",
    "resultado": "Perdido",
    "ranking": 28,
    "confederacion": "Concacaf",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": 328,
    "precisionPases": 78.35,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_30",
    "numero": 30,
    "fecha": "2025-07-16",
    "rival": "Venezuela",
    "golesCol": 0,
    "golesRiv": 0,
    "tipo": "Copa América",
    "resultado": "Empatado",
    "ranking": 42,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": 233,
    "precisionPases": 63.09,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_31",
    "numero": 31,
    "fecha": "2025-07-19",
    "rival": "Paraguay",
    "golesCol": 4,
    "golesRiv": 1,
    "tipo": "Copa América",
    "resultado": "Ganado",
    "ranking": 44,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": 456,
    "precisionPases": 82.02,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_32",
    "numero": 32,
    "fecha": "2025-07-22",
    "rival": "Bolivia",
    "golesCol": 8,
    "golesRiv": 0,
    "tipo": "Copa América",
    "resultado": "Ganado",
    "ranking": 115,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": 513,
    "precisionPases": 84.21,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_33",
    "numero": 33,
    "fecha": "2025-07-25",
    "rival": "Brazil",
    "golesCol": 0,
    "golesRiv": 0,
    "tipo": "Copa América",
    "resultado": "Empatado",
    "ranking": 7,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_34",
    "numero": 34,
    "fecha": "2025-07-28",
    "rival": "Argentina",
    "golesCol": 0,
    "golesRiv": 0,
    "tipo": "Copa América",
    "resultado": "Empatado",
    "ranking": 30,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": 404,
    "precisionPases": 78.96,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_35",
    "numero": 35,
    "fecha": "2025-08-02",
    "rival": "Brazil",
    "golesCol": 4,
    "golesRiv": 4,
    "tipo": "Copa América",
    "resultado": "Empatado",
    "ranking": 7,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": 199,
    "precisionPases": 52.76,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_36",
    "numero": 36,
    "fecha": "2025-10-24",
    "rival": "Perú",
    "golesCol": 4,
    "golesRiv": 1,
    "tipo": "Liga de Naciones",
    "resultado": "Ganado",
    "ranking": 74,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_37",
    "numero": 37,
    "fecha": "2025-10-28",
    "rival": "Ecuador",
    "golesCol": 2,
    "golesRiv": 1,
    "tipo": "Liga de Naciones",
    "resultado": "Ganado",
    "ranking": 60,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_38",
    "numero": 38,
    "fecha": "2025-11-28",
    "rival": "Bolivia",
    "golesCol": 1,
    "golesRiv": 1,
    "tipo": "Liga de Naciones",
    "resultado": "Empatado",
    "ranking": 115,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_39",
    "numero": 39,
    "fecha": "2026-03-01",
    "rival": "Canada",
    "golesCol": 1,
    "golesRiv": 4,
    "tipo": "She B. Cup",
    "resultado": "Perdido",
    "ranking": 9,
    "confederacion": "Concacaf",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": 450,
    "precisionPases": 87.56,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_40",
    "numero": 40,
    "fecha": "2026-03-04",
    "rival": "Argentina",
    "golesCol": 1,
    "golesRiv": 0,
    "tipo": "She B. Cup",
    "resultado": "Ganado",
    "ranking": 30,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_41",
    "numero": 41,
    "fecha": "2026-03-07",
    "rival": "Estados Unidos",
    "golesCol": 0,
    "golesRiv": 1,
    "tipo": "She B. Cup",
    "resultado": "Perdido",
    "ranking": 2,
    "confederacion": "Concacaf",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": 269,
    "precisionPases": 72.12,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_42",
    "numero": 42,
    "fecha": "2026-04-10",
    "rival": "Venezuela",
    "golesCol": 2,
    "golesRiv": 1,
    "tipo": "Liga de Naciones",
    "resultado": "Ganado",
    "ranking": 42,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_43",
    "numero": 43,
    "fecha": "2026-04-14",
    "rival": "Chile",
    "golesCol": 2,
    "golesRiv": 0,
    "tipo": "Liga de Naciones",
    "resultado": "Ganado",
    "ranking": 49,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_44",
    "numero": 44,
    "fecha": "2026-04-18",
    "rival": "Argentina",
    "golesCol": 0,
    "golesRiv": 0,
    "tipo": "Liga de Naciones",
    "resultado": "Empatado",
    "ranking": 30,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_45",
    "numero": 45,
    "fecha": "2026-06-05",
    "rival": "Uruguay",
    "golesCol": 1,
    "golesRiv": 0,
    "tipo": "Liga de Naciones",
    "resultado": "Ganado",
    "ranking": 61,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_46",
    "numero": 46,
    "fecha": "2026-06-09",
    "rival": "Paraguay",
    "golesCol": 4,
    "golesRiv": 3,
    "tipo": "Liga de Naciones",
    "resultado": "Ganado",
    "ranking": 44,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_47",
    "numero": 47,
    "fecha": "2026-07-29",
    "rival": "Jamaica",
    "golesCol": 5,
    "golesRiv": 0,
    "tipo": "Centro Americanos",
    "resultado": "Ganado",
    "ranking": 40,
    "confederacion": "Concacaf",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_48",
    "numero": 48,
    "fecha": "2026-07-31",
    "rival": "Mexico",
    "golesCol": 0,
    "golesRiv": 1,
    "tipo": "Centro Americanos",
    "resultado": "Perdido",
    "ranking": 28,
    "confederacion": "Concacaf",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_49",
    "numero": 49,
    "fecha": "2026-08-02",
    "rival": "Puerto Rico",
    "golesCol": 3,
    "golesRiv": 0,
    "tipo": "Centro Americanos",
    "resultado": "Ganado",
    "ranking": 77,
    "confederacion": "Concacaf",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_50",
    "numero": 50,
    "fecha": "2026-08-04",
    "rival": "Venezuela",
    "golesCol": 2,
    "golesRiv": 2,
    "tipo": "Centro Americanos",
    "resultado": "Empatado",
    "ranking": 42,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_51",
    "numero": 51,
    "fecha": "2026-08-06",
    "rival": "Mexico",
    "golesCol": 1,
    "golesRiv": 1,
    "tipo": "Centro Americanos",
    "resultado": "Empatado",
    "ranking": 28,
    "confederacion": "Concacaf",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_52",
    "numero": 52,
    "fecha": "2026-10-10",
    "rival": "Venezuela",
    "golesCol": 1,
    "golesRiv": 0,
    "tipo": "Fecha FIFA",
    "resultado": "Ganado",
    "ranking": 42,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_53",
    "numero": 53,
    "fecha": "2026-10-13",
    "rival": "Venezuela",
    "golesCol": 2,
    "golesRiv": 1,
    "tipo": "Fecha FIFA",
    "resultado": "Ganado",
    "ranking": 42,
    "confederacion": "Conmebol",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  },
  {
    "id": "hist_54",
    "numero": 54,
    "fecha": "2026-11-28",
    "rival": "Australia",
    "golesCol": 1,
    "golesRiv": 3,
    "tipo": "Fecha FIFA",
    "resultado": "Perdido",
    "ranking": 15,
    "confederacion": "AFC",
    "remates": 7,
    "rematesArco": 2,
    "posesion": 53.0,
    "pases": 435,
    "precisionPases": 86.21,
    "faltas": 6,
    "amarillas": 1,
    "rojas": 0,
    "tirosEsquina": 3,
    "fueraLugar": 5,
    "esHistorico": true
  },
  {
    "id": "hist_55",
    "numero": 55,
    "fecha": "2026-12-02",
    "rival": "Australia",
    "golesCol": 1,
    "golesRiv": 1,
    "tipo": "Fecha FIFA",
    "resultado": "Empatado",
    "ranking": 15,
    "confederacion": "AFC",
    "remates": null,
    "rematesArco": null,
    "posesion": null,
    "pases": null,
    "precisionPases": null,
    "faltas": null,
    "amarillas": null,
    "rojas": null,
    "tirosEsquina": null,
    "fueraLugar": null,
    "esHistorico": true
  }
];

// PLANTILLA INICIAL DEL CUERPO TÉCNICO
const defaultCuerpoTecnico = [
  {
    id: 'dt',
    cargo: 'Director Técnico',
    nombre: 'Angelo Marsiglia',
    especialidad: 'Licencia Pro CONMEBOL · Dirección Técnica y Modelo de Juego',
    resena:
      'Director Técnico de la Selección Colombia Femenina Categoría Mayores. Lidera la planificación estratégica, el modelo táctico y la gestión competitiva del combinado nacional en ciclos de Copa América, Juegos Olímpicos, Liga de Naciones CONMEBOL y preparación mundialista.'
  },
  {
    id: 'at',
    cargo: 'Asistente Técnico',
    nombre: 'Integrante por definir',
    especialidad: 'Análisis Táctico, Planificación de Sesiones y Scouting de Rivales',
    resena:
      'Encargado de apoyar el diseño metodológico de los entrenamientos, el análisis táctico previo y posterior a cada encuentro internacional y el seguimiento individualizado de las jugadoras convocadas.'
  },
  {
    id: 'pf',
    cargo: 'Preparador Físico',
    nombre: 'Integrante por definir',
    especialidad: 'Alto Rendimiento, Control de Cargas y Prevención de Lesiones',
    resena:
      'Responsable de la periodización física, el monitoreo de cargas de entrenamiento y competencia mediante tecnología GPS, y la optimización de la capacidad condicional de las futbolistas durante las concentraciones y torneos.'
  },
  {
    id: 'pa',
    cargo: 'Preparador de Arqueros',
    nombre: 'Integrante por definir',
    especialidad: 'Entrenamiento Específico de Porteras y Balón Parado Defensivo',
    resena:
      'Encargado del desarrollo técnico, táctico y condicional de las guardametas de la Selección Colombia Mayores, así como del análisis de finalización y acciones a balón parado de los rivales.'
  }
];

const emptyMatchForm = {
  rival: '',
  ranking: '',
  confederacion: 'Conmebol',
  golesCol: '',
  golesRiv: '',
  fecha: '',
  tipo: 'Fecha FIFA',
  remates: '',
  rematesArco: '',
  posesion: '',
  pases: '',
  precisionPases: '',
  faltas: '',
  amarillas: '',
  rojas: '',
  tirosEsquina: '',
  fueraLugar: ''
};

const tiposTorneoCatalogo = [
  'Amistoso',
  'Centro Americanos',
  'Copa América',
  'Copa Oro',
  'Fecha FIFA',
  'Liga de Naciones',
  'Olímpicos 2024',
  'She B. Cup'
];

const normalizarTextoClave = (str) =>
  (str || '')
    .toString()
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const normalizarTipoTorneo = (valor) => {
  const clave = normalizarTextoClave(valor);
  const encontrado = tiposTorneoCatalogo.find(t => normalizarTextoClave(t) === clave);
  return encontrado || (valor || '').toString().trim() || 'Fecha FIFA';
};

// Cargador dinámico de SheetJS para exportar .xlsx sin dependencias externas en build
const loadSheetJS = () => {
  return new Promise((resolve, reject) => {
    if (window.XLSX) {
      resolve(window.XLSX);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';
    script.async = true;
    script.onload = () => resolve(window.XLSX);
    script.onerror = () => reject(new Error('No se pudo cargar el generador Excel'));
    document.head.appendChild(script);
  });
};

export default function App() {
  const [firestorePartidos, setFirestorePartidos] = useState([]);
  const [activeTab, setActiveTab] = useState('rendimiento');
  const [syncing, setSyncing] = useState(false);
  const [exportingExcel, setExportingExcel] = useState(false);

  // Estados PWA (Instalación en celular)
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSInstallModal, setShowIOSInstallModal] = useState(false);

  // Estado para Cuerpo Técnico (sincronizado con Firebase)
  const [cuerpoTecnico, setCuerpoTecnico] = useState(defaultCuerpoTecnico);
  const [editingStaff, setEditingStaff] = useState(false);
  const [staffDraft, setStaffDraft] = useState(defaultCuerpoTecnico);
  const [savingStaff, setSavingStaff] = useState(false);
  const [showStaffPinModal, setShowStaffPinModal] = useState(false);

  // Modo de visualización en sección Estadísticas: 'totales' | 'promedios'
  const [statsMode, setStatsMode] = useState('totales');

  // Estados para filas desplegables en Rendimiento
  const [expandedRankings, setExpandedRankings] = useState({});
  const [expandedTorneos, setExpandedTorneos] = useState({});
  const [expandedConfeds, setExpandedConfeds] = useState({});

  // Estados para filas desplegables en Estadísticas
  const [expandedStatsRankings, setExpandedStatsRankings] = useState({});
  const [expandedStatsTorneos, setExpandedStatsTorneos] = useState({});
  const [expandedStatsConfeds, setExpandedStatsConfeds] = useState({});

  // Estado para la protección de PIN
  const [isAdmin, setIsAdmin] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Formulario de creación / edición de partidos
  const [formData, setFormData] = useState(emptyMatchForm);
  const [editingMatch, setEditingMatch] = useState(null);
  const [matchSearch, setMatchSearch] = useState('');
  const [matchFilter, setMatchFilter] = useState('todos'); // 'todos' | 'nuevos'

  // Detectar soporte de instalación PWA en Android/Chrome e iOS Safari
  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    setIsInstalled(standalone);

    const ua = window.navigator.userAgent || '';
    const iosDevice = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
    setIsIOS(iosDevice);

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    } else if (isIOS) {
      setShowIOSInstallModal(true);
    } else {
      setShowIOSInstallModal(true);
    }
  };

  // Lectura en tiempo real de partidos desde Firestore
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "partidos"), (snapshot) => {
      const data = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      setFirestorePartidos(data);
    }, (error) => {
      console.error("Error leyendo Firestore (partidos):", error);
    });
    return () => unsubscribe();
  }, []);

  // Lectura en tiempo real del Cuerpo Técnico desde Firestore
  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, "configuracion", "cuerpo_tecnico"), (docSnap) => {
      if (docSnap.exists() && Array.isArray(docSnap.data().integrantes) && docSnap.data().integrantes.length > 0) {
        setCuerpoTecnico(docSnap.data().integrantes);
        setStaffDraft(docSnap.data().integrantes);
      }
    }, (error) => {
      console.error("Error leyendo Firestore (cuerpo_tecnico):", error);
    });
    return () => unsubscribe();
  }, []);

  // Combinar los 53 partidos históricos con los nuevos registros en Firestore sin duplicados
  const partidos = useMemo(() => {
    const map = new Map();
    historicalData.forEach(item => map.set(item.id, item));
    firestorePartidos.forEach(item => map.set(item.id, item));
    return Array.from(map.values()).sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''));
  }, [firestorePartidos]);

  // --- Cálculos de Rendimiento (Puntos, Goles y Resultados) ---
  const calcMetricas = (datos) => {
    const total = datos.length;
    const ganados = datos.filter(d => d.resultado === 'Ganado').length;
    const empatados = datos.filter(d => d.resultado === 'Empatado').length;
    const perdidos = datos.filter(d => d.resultado === 'Perdido').length;
    const golesFavor = datos.reduce((acc, d) => acc + (Number(d.golesCol) || 0), 0);
    const golesContra = datos.reduce((acc, d) => acc + (Number(d.golesRiv) || 0), 0);
    const puntos = (ganados * 3) + empatados;
    const posibles = total * 3;
    const rendimiento = total > 0 ? ((puntos / posibles) * 100) : 0;
    return {
      total,
      ganados,
      empatados,
      perdidos,
      golesFavor,
      golesContra,
      diferenciaGoles: golesFavor - golesContra,
      puntos,
      posibles,
      rendimientoNum: rendimiento,
      rendimiento: rendimiento.toFixed(2)
    };
  };

  // --- Cálculos de Estadísticas de Juego (10 variables técnicas y disciplinarias) ---
  const calcEstadisticasJuego = (datos) => {
    const total = datos.length;

    const sumarCampo = (campo) => {
      const validos = datos
        .map(d => d[campo])
        .filter(v => v !== null && v !== undefined && v !== '' && !Number.isNaN(Number(v)))
        .map(Number);
      if (validos.length === 0) return { sum: null, avg: null, count: 0 };
      const sum = validos.reduce((acc, v) => acc + v, 0);
      return {
        sum,
        avg: sum / validos.length,
        count: validos.length
      };
    };

    const remates = sumarCampo('remates');
    const rematesArco = sumarCampo('rematesArco');
    const efectividadRemate =
      remates.sum && remates.sum > 0 && rematesArco.sum !== null
        ? (rematesArco.sum / remates.sum) * 100
        : null;

    return {
      total,
      remates,
      rematesArco,
      efectividadRemate,
      posesion: sumarCampo('posesion'),
      pases: sumarCampo('pases'),
      precisionPases: sumarCampo('precisionPases'),
      faltas: sumarCampo('faltas'),
      amarillas: sumarCampo('amarillas'),
      rojas: sumarCampo('rojas'),
      tirosEsquina: sumarCampo('tirosEsquina'),
      fueraLugar: sumarCampo('fueraLugar')
    };
  };

  // Agrupar un subconjunto de partidos por rival
  const agruparPorRival = (datos) => {
    const grupos = {};
    const ordenadosFecha = [...datos].sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''));
    ordenadosFecha.forEach(p => {
      const key = p.rival.trim();
      if (!grupos[key]) {
        grupos[key] = {
          rival: key,
          confederacion: p.confederacion,
          ranking: parseInt(p.ranking),
          lista: []
        };
      }
      grupos[key].lista.push(p);
      grupos[key].confederacion = p.confederacion;
      grupos[key].ranking = parseInt(p.ranking);
    });

    return Object.values(grupos)
      .map(g => ({
        rival: g.rival,
        confederacion: g.confederacion,
        ranking: g.ranking,
        ...calcMetricas(g.lista),
        stats: calcEstadisticasJuego(g.lista)
      }))
      .sort((a, b) => b.total - a.total || b.puntos - a.puntos || a.rival.localeCompare(b.rival));
  };

  // Subconjuntos por Ranking FIFA
  const partidosTop10 = useMemo(() => partidos.filter(p => parseInt(p.ranking) <= 10), [partidos]);
  const partidos11a20 = useMemo(() => partidos.filter(p => parseInt(p.ranking) > 10 && parseInt(p.ranking) <= 20), [partidos]);
  const partidosTop20 = useMemo(() => partidos.filter(p => parseInt(p.ranking) <= 20), [partidos]);
  const partidosFueraTop20 = useMemo(() => partidos.filter(p => parseInt(p.ranking) > 20), [partidos]);

  // Métricas de Rendimiento por Ranking FIFA
  const global = useMemo(() => calcMetricas(partidos), [partidos]);
  const top10 = useMemo(() => ({ ...calcMetricas(partidosTop10), rivales: agruparPorRival(partidosTop10) }), [partidosTop10]);
  const top11a20 = useMemo(() => ({ ...calcMetricas(partidos11a20), rivales: agruparPorRival(partidos11a20) }), [partidos11a20]);
  const top20 = useMemo(() => ({ ...calcMetricas(partidosTop20), rivales: agruparPorRival(partidosTop20) }), [partidosTop20]);
  const fueraTop20 = useMemo(() => ({ ...calcMetricas(partidosFueraTop20), rivales: agruparPorRival(partidosFueraTop20) }), [partidosFueraTop20]);

  // Métricas de Estadísticas de Juego por Ranking FIFA
  const globalStats = useMemo(() => calcEstadisticasJuego(partidos), [partidos]);
  const top10Stats = useMemo(() => ({ ...calcEstadisticasJuego(partidosTop10), rivales: agruparPorRival(partidosTop10) }), [partidosTop10]);
  const top11a20Stats = useMemo(() => ({ ...calcEstadisticasJuego(partidos11a20), rivales: agruparPorRival(partidos11a20) }), [partidos11a20]);
  const top20Stats = useMemo(() => ({ ...calcEstadisticasJuego(partidosTop20), rivales: agruparPorRival(partidosTop20) }), [partidosTop20]);
  const fueraTop20Stats = useMemo(() => ({ ...calcEstadisticasJuego(partidosFueraTop20), rivales: agruparPorRival(partidosFueraTop20) }), [partidosFueraTop20]);

  // Rendimiento y Estadísticas por Tipo de Torneo o Partido
  const torneosStats = useMemo(() => {
    const baseClaves = new Set(tiposTorneoCatalogo.map(normalizarTextoClave));
    const extras = [];
    partidos.forEach(p => {
      const nombreNorm = normalizarTipoTorneo(p.tipo);
      const clave = normalizarTextoClave(nombreNorm);
      if (clave && !baseClaves.has(clave)) {
        baseClaves.add(clave);
        extras.push(nombreNorm);
      }
    });

    const listaTorneos = [...tiposTorneoCatalogo, ...extras];
    return listaTorneos
      .map(t => {
        const claveObjetivo = normalizarTextoClave(t);
        const filtrados = partidos.filter(p => normalizarTextoClave(p.tipo) === claveObjetivo);
        return {
          nombre: t,
          ...calcMetricas(filtrados),
          stats: calcEstadisticasJuego(filtrados),
          rivales: agruparPorRival(filtrados)
        };
      })
      .sort((a, b) => b.total - a.total || b.puntos - a.puntos || a.nombre.localeCompare(b.nombre));
  }, [partidos]);

  // Rendimiento y Estadísticas por Confederación
  const confederacionesStats = useMemo(() => {
    const confs = ['Conmebol', 'Concacaf', 'AFC', 'OFC', 'UEFA', 'CAF'];
    return confs
      .map(c => {
        const filtrados = partidos.filter(p => (p.confederacion || '').toLowerCase() === c.toLowerCase());
        return {
          nombre: c,
          ...calcMetricas(filtrados),
          stats: calcEstadisticasJuego(filtrados),
          rivales: agruparPorRival(filtrados)
        };
      })
      .filter(c => c.total > 0)
      .sort((a, b) => b.total - a.total || b.puntos - a.puntos);
  }, [partidos]);

  // Listado general por Rival
  const rivalesStats = useMemo(() => agruparPorRival(partidos), [partidos]);

  // --- Diagnósticos dinámicos para la sección Análisis ---
  const analisisDinamico = useMemo(() => {
    const mejorConfed = [...confederacionesStats].sort((a, b) => b.rendimientoNum - a.rendimientoNum)[0];
    const menorConfed = [...confederacionesStats].sort((a, b) => a.rendimientoNum - b.rendimientoNum)[0];
    const conmebolStat = confederacionesStats.find(c => c.nombre === 'Conmebol');

    const estadoGlobal =
      global.rendimientoNum >= 60
        ? { etiqueta: 'Rendimiento Alto / Consolidado', badge: 'bg-green-100 text-green-800 border-green-300' }
        : global.rendimientoNum >= 50
        ? { etiqueta: 'Rendimiento Competitivo Positivo', badge: 'bg-blue-100 text-brand-dark border-blue-300' }
        : { etiqueta: 'En Fase de Ajuste Competitivo', badge: 'bg-amber-100 text-amber-800 border-amber-300' };

    const brechaPuntosTop10 = (fueraTop20.rendimientoNum - top10.rendimientoNum).toFixed(2);
    const brechaPosesionTop10 =
      fueraTop20Stats.posesion.avg !== null && top10Stats.posesion.avg !== null
        ? (fueraTop20Stats.posesion.avg - top10Stats.posesion.avg).toFixed(1)
        : null;

    return {
      mejorConfed,
      menorConfed,
      conmebolStat,
      estadoGlobal,
      brechaPuntosTop10,
      brechaPosesionTop10
    };
  }, [global, top10, fueraTop20, top10Stats, fueraTop20Stats, confederacionesStats]);

  // --- Exportación completa a Excel (.xlsx) desde celular o computador ---
  const exportarExcelCompleto = async () => {
    setExportingExcel(true);
    try {
      const XLSX = await loadSheetJS();
      const wb = XLSX.utils.book_new();

      // Hoja 1: Base Completa de Partidos (ordenada cronológicamente)
      const partidosOrdenados = [...partidos].sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''));
      const hojaPartidos = partidosOrdenados.map((p, i) => ({
        '#': p.numero || i + 1,
        'Fecha': p.fecha || '',
        'Rival': p.rival || '',
        'Confederación': p.confederacion || '',
        'Ranking FIFA': Number(p.ranking) || '',
        'Goles Colombia': Number(p.golesCol) ?? 0,
        'Goles Rival': Number(p.golesRiv) ?? 0,
        'Resultado': p.resultado || '',
        'Competencia': p.tipo || '',
        'Remates': p.remates ?? '',
        'Remates al Arco': p.rematesArco ?? '',
        'Posesión (%)': p.posesion ?? '',
        'Pases Totales': p.pases ?? '',
        'Precisión Pases (%)': p.precisionPases ?? '',
        'Faltas': p.faltas ?? '',
        'Amarillas': p.amarillas ?? '',
        'Rojas': p.rojas ?? '',
        'Tiros de Esquina': p.tirosEsquina ?? '',
        'Fuera de Lugar': p.fueraLugar ?? ''
      }));
      const wsPartidos = XLSX.utils.json_to_sheet(hojaPartidos);
      wsPartidos['!cols'] = [
        { wch: 5 }, { wch: 12 }, { wch: 18 }, { wch: 14 }, { wch: 13 },
        { wch: 14 }, { wch: 12 }, { wch: 12 }, { wch: 18 }, { wch: 10 },
        { wch: 15 }, { wch: 13 }, { wch: 13 }, { wch: 18 }, { wch: 9 },
        { wch: 10 }, { wch: 8 }, { wch: 16 }, { wch: 14 }
      ];
      XLSX.utils.book_append_sheet(wb, wsPartidos, 'Partidos');

      // Hoja 2: Rendimiento (Ranking FIFA, Confederaciones y Rivales)
      const filasRendimiento = [
        ['1. RENDIMIENTO GENERAL Y POR RANKING FIFA'],
        ['Categoría Ranking FIFA', 'PJ', 'Ganados', 'Empatados', 'Perdidos', 'GF', 'GC', 'DG', 'Pts Obtenidos', 'Pts Posibles', 'Rendimiento (%)'],
        ...[
          { label: 'Total General', st: global },
          { label: 'Rivales Top 10 (1 al 10)', st: top10 },
          { label: 'Rivales del 11 al 20', st: top11a20 },
          { label: 'Rivales Top 20 (1 al 20)', st: top20 },
          { label: 'Rivales Fuera del Top 20 (>20)', st: fueraTop20 }
        ].map(r => [
          r.label, r.st.total, r.st.ganados, r.st.empatados, r.st.perdidos,
          r.st.golesFavor, r.st.golesContra, r.st.diferenciaGoles,
          r.st.puntos, r.st.posibles, Number(r.st.rendimiento)
        ]),
        [],
        ['2. RENDIMIENTO POR TIPO DE TORNEO O PARTIDO'],
        ['Tipo de Torneo o Partido', 'PJ', 'Ganados', 'Empatados', 'Perdidos', 'GF', 'GC', 'DG', 'Pts Obtenidos', 'Pts Posibles', 'Rendimiento (%)'],
        ...torneosStats.map(t => [
          t.nombre, t.total, t.ganados, t.empatados, t.perdidos,
          t.golesFavor, t.golesContra, t.diferenciaGoles,
          t.puntos, t.posibles, Number(t.rendimiento)
        ]),
        [],
        ['3. RENDIMIENTO POR CONFEDERACIÓN DEL RIVAL'],
        ['Confederación', 'PJ', 'Ganados', 'Empatados', 'Perdidos', 'GF', 'GC', 'DG', 'Pts Obtenidos', 'Pts Posibles', 'Rendimiento (%)'],
        ...confederacionesStats.map(c => [
          c.nombre, c.total, c.ganados, c.empatados, c.perdidos,
          c.golesFavor, c.golesContra, c.diferenciaGoles,
          c.puntos, c.posibles, Number(c.rendimiento)
        ]),
        [],
        ['4. RENDIMIENTO POR RIVAL (MAYOR A MENOR PARTIDOS)'],
        ['Rival', 'Confederación', 'Ranking FIFA', 'PJ', 'G', 'E', 'P', 'GF', 'GC', 'Pts Obt.', 'Pts Pos.', 'Rendimiento (%)'],
        ...rivalesStats.map(r => [
          r.rival, r.confederacion, r.ranking, r.total, r.ganados, r.empatados, r.perdidos,
          r.golesFavor, r.golesContra, r.puntos, r.posibles, Number(r.rendimiento)
        ])
      ];
      const wsRendimiento = XLSX.utils.aoa_to_sheet(filasRendimiento);
      wsRendimiento['!cols'] = [
        { wch: 30 }, { wch: 14 }, { wch: 13 }, { wch: 10 }, { wch: 10 },
        { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 14 }, { wch: 13 }, { wch: 16 }, { wch: 16 }
      ];
      XLSX.utils.book_append_sheet(wb, wsRendimiento, 'Rendimiento');

      // Hoja 3: Estadísticas de Juego (Totales y Promedios)
      const fmtVal = (obj, isAvg = false) => (obj && obj.count > 0 ? Number((isAvg ? obj.avg : obj.sum).toFixed(2)) : 'N/D');
      const fmtPct = (obj) => (obj && obj.count > 0 ? Number(obj.avg.toFixed(2)) : 'N/D');
      const mapStatsRow = (label, st, isAvg = false) => [
        label,
        st.total,
        fmtVal(st.remates, isAvg),
        fmtVal(st.rematesArco, isAvg),
        fmtPct(st.posesion),
        fmtVal(st.pases, isAvg),
        fmtPct(st.precisionPases),
        fmtVal(st.faltas, isAvg),
        fmtVal(st.amarillas, isAvg),
        fmtVal(st.rojas, isAvg),
        fmtVal(st.tirosEsquina, isAvg),
        fmtVal(st.fueraLugar, isAvg)
      ];

      const filasEstadisticas = [
        ['1. ESTADÍSTICAS GENERALES Y POR RANKING FIFA (TOTALES ACUMULADOS Y PROMEDIOS %)'],
        ['Categoría', 'PJ', 'Remates', 'Rem. Arco', 'Posesión (%)', 'Pases', 'Prec. Pases (%)', 'Faltas', 'Amarillas', 'Rojas', 'T. Esquina', 'Fuera Lugar'],
        mapStatsRow('Total General (Acumulado)', globalStats, false),
        mapStatsRow('Total General (Promedio/PJ)', globalStats, true),
        mapStatsRow('Rivales Top 10 (Acumulado)', top10Stats, false),
        mapStatsRow('Rivales del 11 al 20 (Acumulado)', top11a20Stats, false),
        mapStatsRow('Rivales Top 20 (Acumulado)', top20Stats, false),
        mapStatsRow('Rivales Fuera Top 20 (Acumulado)', fueraTop20Stats, false),
        [],
        ['2. ESTADÍSTICAS POR TIPO DE TORNEO O PARTIDO'],
        ['Tipo de Torneo o Partido', 'PJ', 'Remates', 'Rem. Arco', 'Posesión (%)', 'Pases', 'Prec. Pases (%)', 'Faltas', 'Amarillas', 'Rojas', 'T. Esquina', 'Fuera Lugar'],
        ...torneosStats.map(t => mapStatsRow(t.nombre, t.stats, false)),
        [],
        ['3. ESTADÍSTICAS POR CONFEDERACIÓN DEL RIVAL'],
        ['Confederación', 'PJ', 'Remates', 'Rem. Arco', 'Posesión (%)', 'Pases', 'Prec. Pases (%)', 'Faltas', 'Amarillas', 'Rojas', 'T. Esquina', 'Fuera Lugar'],
        ...confederacionesStats.map(c => mapStatsRow(c.nombre, c.stats, false)),
        [],
        ['4. ESTADÍSTICAS POR RIVAL (TOTALES ACUMULADOS)'],
        ['Rival', 'PJ', 'Remates', 'Rem. Arco', 'Posesión (%)', 'Pases', 'Prec. Pases (%)', 'Faltas', 'Amarillas', 'Rojas', 'T. Esquina', 'Fuera Lugar'],
        ...rivalesStats.map(r => mapStatsRow(`${r.rival} (#${r.ranking})`, r.stats, false))
      ];
      const wsStats = XLSX.utils.aoa_to_sheet(filasEstadisticas);
      wsStats['!cols'] = [
        { wch: 32 }, { wch: 7 }, { wch: 11 }, { wch: 11 }, { wch: 13 }, { wch: 11 },
        { wch: 15 }, { wch: 9 }, { wch: 11 }, { wch: 8 }, { wch: 12 }, { wch: 12 }
      ];
      XLSX.utils.book_append_sheet(wb, wsStats, 'Estadisticas');

      // Hoja 4: Análisis Ejecutivo y Cuerpo Técnico
      const filasAnalisis = [
        ['SELECCIÓN COLOMBIA FEMENINA MAYORES - CUERPO TÉCNICO ANGELO MARSIGLIA'],
        ['Fecha de generación', new Date().toLocaleDateString('es-CO')],
        ['Total partidos analizados', global.total],
        ['Rendimiento global (%)', Number(global.rendimiento)],
        ['Balance', `${global.ganados}G - ${global.empatados}E - ${global.perdidos}P (GF: ${global.golesFavor} / GC: ${global.golesContra})`],
        ['Posesión promedio (%)', globalStats.posesion.avg ? Number(globalStats.posesion.avg.toFixed(2)) : 'N/D'],
        ['Precisión pases promedio (%)', globalStats.precisionPases.avg ? Number(globalStats.precisionPases.avg.toFixed(2)) : 'N/D'],
        ['Remates / Al arco promedio por partido', globalStats.remates.avg ? `${globalStats.remates.avg.toFixed(1)} / ${globalStats.rematesArco.avg.toFixed(1)}` : 'N/D'],
        [],
        ['CUERPO TÉCNICO'],
        ['Cargo', 'Nombre', 'Especialidad', 'Reseña'],
        ...cuerpoTecnico.map(m => [m.cargo, m.nombre, m.especialidad, m.resena])
      ];
      const wsAnalisis = XLSX.utils.aoa_to_sheet(filasAnalisis);
      wsAnalisis['!cols'] = [{ wch: 24 }, { wch: 26 }, { wch: 36 }, { wch: 70 }];
      XLSX.utils.book_append_sheet(wb, wsAnalisis, 'Analisis_y_CT');

      const fechaArchivo = new Date().toISOString().slice(0, 10);
      XLSX.writeFile(wb, `Seleccion_Colombia_Femenina_Mayores_${fechaArchivo}.xlsx`);
    } catch (err) {
      console.error('Error exportando Excel:', err);
      alert('No se pudo generar el archivo .xlsx. Verifica tu conexión a internet e inténtalo nuevamente.');
    } finally {
      setExportingExcel(false);
    }
  };

  // --- Lógica de Administrador ---
  const verificarPin = (e) => {
    e.preventDefault();
    if (pinInput === '2026') {
      setIsAdmin(true);
      setPinError(false);
      if (showStaffPinModal) {
        setShowStaffPinModal(false);
        setStaffDraft(cuerpoTecnico);
        setEditingStaff(true);
      }
    } else {
      setPinError(true);
    }
  };

  const iniciarEdicionStaff = () => {
    if (isAdmin) {
      setStaffDraft(cuerpoTecnico);
      setEditingStaff(true);
    } else {
      setPinInput('');
      setPinError(false);
      setShowStaffPinModal(true);
    }
  };

  const handleStaffFieldChange = (id, field, value) => {
    setStaffDraft(prev =>
      prev.map(item => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const guardarCuerpoTecnico = async (e) => {
    e.preventDefault();
    setSavingStaff(true);
    try {
      await setDoc(doc(db, "configuracion", "cuerpo_tecnico"), {
        integrantes: staffDraft,
        actualizadoEn: new Date().toISOString()
      });
      setCuerpoTecnico(staffDraft);
      setEditingStaff(false);
      alert("Reseñas del Cuerpo Técnico actualizadas correctamente en Firebase.");
    } catch (error) {
      console.error(error);
      alert("Error al guardar: verifica que las Reglas de Firestore estén publicadas con allow read, write: if true;");
    } finally {
      setSavingStaff(false);
    }
  };

  // Subir los 53 partidos históricos a Firebase Firestore
  const sincronizarHistoricos = async () => {
    setSyncing(true);
    try {
      const batch = writeBatch(db);
      historicalData.forEach((item) => {
        const docRef = doc(db, "partidos", item.id);
        batch.set(docRef, item);
      });
      await batch.commit();
      alert("¡Éxito! Los 55 partidos históricos y sus estadísticas quedaron guardados en Firebase.");
    } catch (error) {
      console.error(error);
      alert("Error al sincronizar: verifica que las Reglas en Firestore permitan lectura y escritura (allow read, write: if true;).");
    } finally {
      setSyncing(false);
    }
  };

  // Cargar un partido existente en el formulario para editarlo
  const iniciarEdicionPartido = (p) => {
    setEditingMatch(p);
    setFormData({
      rival: p.rival || '',
      ranking: p.ranking !== null && p.ranking !== undefined ? String(p.ranking) : '',
      confederacion: p.confederacion || 'Conmebol',
      golesCol: p.golesCol !== null && p.golesCol !== undefined ? String(p.golesCol) : '',
      golesRiv: p.golesRiv !== null && p.golesRiv !== undefined ? String(p.golesRiv) : '',
      fecha: p.fecha || '',
      tipo: normalizarTipoTorneo(p.tipo),
      remates: p.remates !== null && p.remates !== undefined ? String(p.remates) : '',
      rematesArco: p.rematesArco !== null && p.rematesArco !== undefined ? String(p.rematesArco) : '',
      posesion: p.posesion !== null && p.posesion !== undefined ? String(p.posesion) : '',
      pases: p.pases !== null && p.pases !== undefined ? String(p.pases) : '',
      precisionPases: p.precisionPases !== null && p.precisionPases !== undefined ? String(p.precisionPases) : '',
      faltas: p.faltas !== null && p.faltas !== undefined ? String(p.faltas) : '',
      amarillas: p.amarillas !== null && p.amarillas !== undefined ? String(p.amarillas) : '',
      rojas: p.rojas !== null && p.rojas !== undefined ? String(p.rojas) : '',
      tirosEsquina: p.tirosEsquina !== null && p.tirosEsquina !== undefined ? String(p.tirosEsquina) : '',
      fueraLugar: p.fueraLugar !== null && p.fueraLugar !== undefined ? String(p.fueraLugar) : ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelarEdicionPartido = () => {
    setEditingMatch(null);
    setFormData(emptyMatchForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const gc = parseInt(formData.golesCol);
    const gr = parseInt(formData.golesRiv);
    const res = gc > gr ? 'Ganado' : (gc === gr ? 'Empatado' : 'Perdido');

    const parseOptInt = (v) => (v === '' || v === null || v === undefined ? null : parseInt(v));
    const parseOptFloat = (v) => (v === '' || v === null || v === undefined ? null : parseFloat(v));

    const payloadPartido = {
      rival: formData.rival.trim(),
      ranking: parseInt(formData.ranking),
      confederacion: formData.confederacion,
      golesCol: gc,
      golesRiv: gr,
      resultado: res,
      fecha: formData.fecha,
      tipo: normalizarTipoTorneo(formData.tipo),
      remates: parseOptInt(formData.remates),
      rematesArco: parseOptInt(formData.rematesArco),
      posesion: parseOptFloat(formData.posesion),
      pases: parseOptInt(formData.pases),
      precisionPases: parseOptFloat(formData.precisionPases),
      faltas: parseOptInt(formData.faltas),
      amarillas: parseOptInt(formData.amarillas),
      rojas: parseOptInt(formData.rojas),
      tirosEsquina: parseOptInt(formData.tirosEsquina),
      fueraLugar: parseOptInt(formData.fueraLugar),
      esHistorico: editingMatch ? Boolean(editingMatch.esHistorico) : false,
      ...(editingMatch && editingMatch.numero ? { numero: editingMatch.numero } : {})
    };

    try {
      if (editingMatch) {
        await setDoc(doc(db, "partidos", editingMatch.id), payloadPartido, { merge: true });
        setEditingMatch(null);
        setFormData(emptyMatchForm);
        alert("Partido actualizado con éxito en tiempo real.");
      } else {
        await addDoc(collection(db, "partidos"), payloadPartido);
        setFormData(emptyMatchForm);
        alert("Partido registrado con éxito. Las secciones de Rendimiento, Estadísticas y Análisis se han actualizado.");
      }
    } catch (error) {
      console.error(error);
      alert("Error al guardar: verifica que las Reglas de Firestore estén publicadas con allow read, write: if true;");
    }
  };

  const eliminarPartido = async (id) => {
    if (!window.confirm("¿Deseas eliminar este partido de Firebase?")) return;
    try {
      await deleteDoc(doc(db, "partidos", id));
      if (editingMatch && editingMatch.id === id) {
        cancelEdicionPartido();
      }
    } catch (error) {
      alert("Error al eliminar el registro.");
    }
  };

  const partidosFiltradosAdmin = useMemo(() => {
    return partidos.filter(p => {
      if (matchFilter === 'nuevos' && p.esHistorico) return false;
      if (!matchSearch.trim()) return true;
      const q = matchSearch.toLowerCase();
      return (
        (p.rival || '').toLowerCase().includes(q) ||
        (p.tipo || '').toLowerCase().includes(q) ||
        (p.fecha || '').includes(q) ||
        (p.confederacion || '').toLowerCase().includes(q)
      );
    });
  }, [partidos, matchFilter, matchSearch]);

  // Formateadores para celdas de Estadísticas de Juego
  const fmtCountStat = (obj) => {
    if (!obj || obj.count === 0) return <span className="text-gray-300">—</span>;
    if (statsMode === 'promedios') {
      return (
        <span title={`Total: ${obj.sum} en ${obj.count} partidos con dato`}>
          {obj.avg.toFixed(1)}
        </span>
      );
    }
    return (
      <span title={`Promedio: ${obj.avg.toFixed(1)} por partido (${obj.count} PJ con dato)`}>
        {obj.sum.toLocaleString('es-CO')}
      </span>
    );
  };

  const fmtPctStat = (obj) => {
    if (!obj || obj.count === 0) return <span className="text-gray-300">—</span>;
    return (
      <span title={`Promedio calculado sobre ${obj.count} partidos con registro`}>
        {obj.avg.toFixed(1)}%
      </span>
    );
  };

  const renderStatsCells = (st) => (
    <>
      <td className="p-2.5 border-x border-gray-100">{fmtCountStat(st.remates)}</td>
      <td className="p-2.5 border-x border-gray-100">{fmtCountStat(st.rematesArco)}</td>
      <td className="p-2.5 border-x border-gray-100 font-medium text-brand-light">{fmtPctStat(st.posesion)}</td>
      <td className="p-2.5 border-x border-gray-100 font-medium">{fmtCountStat(st.pases)}</td>
      <td className="p-2.5 border-x border-gray-100 font-medium text-green-700">{fmtPctStat(st.precisionPases)}</td>
      <td className="p-2.5 border-x border-gray-100">{fmtCountStat(st.faltas)}</td>
      <td className="p-2.5 border-x border-gray-100 text-amber-700">{fmtCountStat(st.amarillas)}</td>
      <td className="p-2.5 border-x border-gray-100 text-red-700">{fmtCountStat(st.rojas)}</td>
      <td className="p-2.5 border-x border-gray-100">{fmtCountStat(st.tirosEsquina)}</td>
      <td className="p-2.5 border-x border-gray-100">{fmtCountStat(st.fueraLugar)}</td>
    </>
  );

  const rankingRowsRendimiento = [
    { key: 'total', label: 'Total General', stat: global, color: 'text-brand-dark', bar: 'bg-brand-dark', expandable: false },
    { key: 'top10', label: 'Rivales Top 10 (Puestos 1 al 10)', stat: top10, color: 'text-red-600', bar: 'bg-red-500', expandable: true },
    { key: 'top11a20', label: 'Rivales del 11 al 20 (Puestos 11 al 20)', stat: top11a20, color: 'text-orange-500', bar: 'bg-orange-500', expandable: true },
    { key: 'top20', label: 'Rivales Top 20 (Acumulado 1 al 20)', stat: top20, color: 'text-amber-700', bar: 'bg-amber-500', expandable: true },
    { key: 'fueraTop20', label: 'Rivales Fuera del Top 20 (> 20)', stat: fueraTop20, color: 'text-green-600', bar: 'bg-green-600', expandable: true }
  ];

  const rankingRowsEstadisticas = [
    { key: 'total', label: 'Total General', stat: globalStats, expandable: false },
    { key: 'top10', label: 'Rivales Top 10 (Puestos 1 al 10)', stat: top10Stats, expandable: true },
    { key: 'top11a20', label: 'Rivales del 11 al 20 (Puestos 11 al 20)', stat: top11a20Stats, expandable: true },
    { key: 'top20', label: 'Rivales Top 20 (Acumulado 1 al 20)', stat: top20Stats, expandable: true },
    { key: 'fueraTop20', label: 'Rivales Fuera del Top 20 (> 20)', stat: fueraTop20Stats, expandable: true }
  ];

  const navItems = [
    { id: 'rendimiento', label: 'Rendimiento', shortLabel: 'Rendim.', icon: BarChart2 },
    { id: 'estadisticas', label: 'Estadísticas', shortLabel: 'Estadíst.', icon: Activity },
    { id: 'analisis', label: 'Análisis', shortLabel: 'Análisis', icon: FileText },
    { id: 'cuerpo_tecnico', label: 'Cuerpo Técnico', shortLabel: 'C. Técnico', icon: Award },
    { id: 'formulario', label: 'Registrar Datos', shortLabel: 'Registrar', icon: Settings, isAdminBtn: true }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center pb-24 md:pb-12">
      {/* HEADER CON ACCIONES MÓVILES (INSTALAR PWA + DESCARGAR EXCEL) */}
      <header className="w-full bg-brand-dark text-white px-4 py-5 md:p-6 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="text-center md:text-left">
            <h1 className="text-lg sm:text-2xl md:text-3xl font-bold tracking-tight">
              Selección Colombia Femenina Mayores - Cuerpo Técnico Angelo Marsiglia
            </h1>
            <p className="text-xs sm:text-sm mt-1 font-light text-blue-100">
              Rendimiento, Estadísticas de Juego, Ranking FIFA y Análisis Gerencial ({partidos.length} Partidos Analizados)
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 shrink-0">
            {!isInstalled && (
              <button
                type="button"
                onClick={handleInstallApp}
                className="bg-yellow-400 text-brand-dark hover:bg-yellow-300 font-bold text-xs px-3.5 py-2 rounded-lg shadow flex items-center space-x-1.5 transition"
              >
                <Smartphone size={16} />
                <span>Instalar App</span>
              </button>
            )}
            <button
              type="button"
              disabled={exportingExcel}
              onClick={exportarExcelCompleto}
              className="bg-white/15 hover:bg-white/25 text-white border border-white/25 font-semibold text-xs px-3.5 py-2 rounded-lg flex items-center space-x-1.5 transition disabled:opacity-50"
            >
              <FileSpreadsheet size={16} />
              <span>{exportingExcel ? 'Generando...' : 'Descargar Excel'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* MODAL INSTRUCCIONES INSTALACIÓN EN IPHONE / CELULAR */}
      {showIOSInstallModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6 border-t-4 border-brand-dark space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg text-brand-dark flex items-center gap-2">
                <Smartphone size={20} />
                <span>Instalar App en tu Celular</span>
              </h3>
              <button onClick={() => setShowIOSInstallModal(false)} className="text-gray-400 hover:text-gray-700">
                <X size={20} />
              </button>
            </div>
            <div className="text-xs text-gray-700 space-y-3 leading-relaxed">
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                <p className="font-bold text-brand-dark mb-1">En iPhone / iPad (Safari):</p>
                <p>1. Toca el ícono <strong>Compartir</strong> (cuadro con flecha hacia arriba en la barra inferior).</p>
                <p>2. Desliza y selecciona <strong>"Agregar a pantalla de inicio"</strong>.</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                <p className="font-bold text-gray-800 mb-1">En Android (Google Chrome):</p>
                <p>1. Toca el menú de <strong>tres puntos (⋮)</strong> arriba a la derecha.</p>
                <p>2. Selecciona <strong>"Instalar aplicación"</strong> o <strong>"Agregar a pantalla principal"</strong>.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowIOSInstallModal(false)}
              className="w-full bg-brand-dark text-white font-bold py-2.5 rounded-lg text-sm hover:bg-brand-light"
            >
              Entendido
            </button>
          </div>
        </div>
      )}

      {/* NAVEGACIÓN SUPERIOR (ESCRITORIO Y TABLET) */}
      <nav className="hidden md:flex flex-wrap justify-center gap-2 mt-6 bg-white p-2 rounded-lg shadow">
        {navItems.map(item => {
          const IconComp = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-4 py-2 rounded font-semibold flex items-center space-x-2 transition ${
                item.isAdminBtn
                  ? active
                    ? 'bg-red-600 text-white'
                    : 'text-red-600 border border-red-200 hover:bg-red-50'
                  : active
                  ? 'bg-brand-light text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <IconComp size={18} /> <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* BARRA DE NAVEGACIÓN INFERIOR FIJA PARA CELULAR (UX APP NATIVA) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-gray-200 shadow-lg grid grid-cols-5">
        {navItems.map(item => {
          const IconComp = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`py-2.5 px-1 flex flex-col items-center justify-center gap-1 text-[10px] font-bold transition ${
                item.isAdminBtn
                  ? active
                    ? 'bg-red-600 text-white'
                    : 'text-red-600'
                  : active
                  ? 'text-brand-dark bg-blue-50/80 border-t-2 border-brand-dark'
                  : 'text-gray-500'
              }`}
            >
              <IconComp size={18} />
              <span className="truncate max-w-full">{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* CONTENIDO PRINCIPAL */}
      <main className="w-full max-w-7xl mt-5 md:mt-6 px-3 sm:px-4">

        {/* ========================================================== */}
        {/* TAB 1: RENDIMIENTO                                         */}
        {/* ========================================================== */}
        {activeTab === 'rendimiento' && (
          <div className="space-y-6 md:space-y-8">
            {/* TARJETAS KPI */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              <div className="bg-white p-4 md:p-5 shadow rounded-lg border-l-4 border-brand-dark">
                <p className="text-[11px] md:text-xs text-gray-500 font-bold uppercase">Partidos Jugados</p>
                <p className="text-2xl md:text-3xl font-bold text-gray-800 mt-1">{global.total}</p>
                <p className="text-[11px] md:text-xs text-gray-500 mt-1">{global.ganados}G · {global.empatados}E · {global.perdidos}P</p>
              </div>
              <div className="bg-white p-4 md:p-5 shadow rounded-lg border-l-4 border-green-600">
                <p className="text-[11px] md:text-xs text-gray-500 font-bold uppercase">Puntos Obtenidos</p>
                <p className="text-2xl md:text-3xl font-bold text-green-600 mt-1">{global.puntos} <span className="text-sm md:text-base font-normal text-gray-400">/ {global.posibles}</span></p>
                <p className="text-[11px] md:text-xs text-gray-500 mt-1">3 pts victoria · 1 pt empate</p>
              </div>
              <div className="bg-white p-4 md:p-5 shadow rounded-lg border-l-4 border-brand-light">
                <p className="text-[11px] md:text-xs text-gray-500 font-bold uppercase">Rendimiento Global</p>
                <p className="text-2xl md:text-3xl font-bold text-brand-light mt-1">{global.rendimiento}%</p>
                <p className="text-[11px] md:text-xs text-gray-500 mt-1">Fuera Top 20: <strong className="text-green-600">{fueraTop20.rendimiento}%</strong></p>
              </div>
              <div className="bg-white p-4 md:p-5 shadow rounded-lg border-l-4 border-red-600">
                <p className="text-[11px] md:text-xs text-gray-500 font-bold uppercase">Rendimiento Top 10</p>
                <p className="text-2xl md:text-3xl font-bold text-red-600 mt-1">{top10.rendimiento}%</p>
                <p className="text-[11px] md:text-xs text-gray-500 mt-1">{top10.puntos} de {top10.posibles} pts ({top10.total} PJ)</p>
              </div>
            </div>

            {/* TABLA 1: RENDIMIENTO GENERAL Y POR RANKING FIFA */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="bg-brand-dark text-white p-3.5 flex flex-col sm:flex-row items-center justify-between gap-1 px-4 md:px-5">
                <div className="font-bold text-sm sm:text-base md:text-lg flex items-center space-x-2">
                  <Trophy size={20} />
                  <span>1. Rendimiento General y por Ranking FIFA</span>
                </div>
                <span className="text-[11px] md:text-xs text-blue-200">Toca una categoría para desplegar sus rivales</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-center text-xs md:text-sm">
                  <thead className="bg-gray-100 text-gray-700 font-semibold">
                    <tr>
                      <th className="p-3 border text-left">Categoría Ranking FIFA</th>
                      <th className="p-3 border">PJ</th>
                      <th className="p-3 border">Ganados</th>
                      <th className="p-3 border">Empatados</th>
                      <th className="p-3 border">Perdidos</th>
                      <th className="p-3 border">Pts Obtenidos</th>
                      <th className="p-3 border">Pts Posibles</th>
                      <th className="p-3 border bg-blue-50">Rendimiento (%)</th>
                      <th className="p-3 border w-36">Gráfico</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rankingRowsRendimiento.map((row, idx) => {
                      const isExpanded = !!expandedRankings[row.key];
                      const rivalesList = row.stat.rivales || [];
                      return (
                        <React.Fragment key={row.key}>
                          <tr
                            onClick={() => row.expandable && setExpandedRankings(prev => ({ ...prev, [row.key]: !prev[row.key] }))}
                            className={`border-b transition ${
                              row.expandable ? 'cursor-pointer hover:bg-blue-50/70' : ''
                            } ${isExpanded ? 'bg-blue-50/50' : idx % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}
                          >
                            <td className="p-3 font-semibold text-left text-gray-800">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center space-x-2">
                                  {row.expandable ? (
                                    isExpanded ? (
                                      <ChevronDown size={16} className="text-brand-light shrink-0" />
                                    ) : (
                                      <ChevronRight size={16} className="text-gray-400 shrink-0" />
                                    )
                                  ) : (
                                    <span className="w-4 inline-block" />
                                  )}
                                  <span>{row.label}</span>
                                </div>
                                {row.expandable && (
                                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200 whitespace-nowrap">
                                    {rivalesList.length} {rivalesList.length === 1 ? 'rival' : 'rivales'}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="p-3 font-medium">{row.stat.total}</td>
                            <td className="p-3 text-green-700 font-medium">{row.stat.ganados}</td>
                            <td className="p-3 text-amber-700 font-medium">{row.stat.empatados}</td>
                            <td className="p-3 text-red-700 font-medium">{row.stat.perdidos}</td>
                            <td className="p-3 font-semibold">{row.stat.puntos}</td>
                            <td className="p-3 text-gray-500">{row.stat.posibles}</td>
                            <td className={`p-3 font-bold bg-blue-50/40 ${row.color}`}>{row.stat.rendimiento}%</td>
                            <td className="p-3">
                              <div className="w-full bg-gray-200 rounded-full h-2.5">
                                <div className={`${row.bar} h-2.5 rounded-full`} style={{ width: `${Math.min(100, row.stat.rendimientoNum)}%` }}></div>
                              </div>
                            </td>
                          </tr>

                          {row.expandable && isExpanded && (
                            <>
                              <tr className="bg-slate-100/90 text-[11px] uppercase tracking-wider text-slate-600 border-b">
                                <td className="py-1.5 px-3 pl-9 text-left font-bold" colSpan={9}>
                                  Desglose por rival — {row.label}
                                </td>
                              </tr>
                              {rivalesList.map((riv) => (
                                <tr key={`${row.key}-${riv.rival}`} className="bg-slate-50/80 hover:bg-slate-100/80 border-b border-slate-200/70 text-xs">
                                  <td className="py-2 px-3 pl-9 text-left">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <span className="text-slate-400">↳</span>
                                      <span className="font-semibold text-gray-800">{riv.rival}</span>
                                      <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                                        riv.ranking <= 10
                                          ? 'bg-red-100 text-red-700'
                                          : riv.ranking <= 20
                                          ? 'bg-amber-100 text-amber-800'
                                          : 'bg-blue-100 text-brand-dark'
                                      }`}>
                                        #{riv.ranking}
                                      </span>
                                      <span className="text-[10px] text-gray-500">({riv.confederacion})</span>
                                    </div>
                                  </td>
                                  <td className="py-2 px-3 font-medium text-gray-700">{riv.total}</td>
                                  <td className="py-2 px-3 text-green-700">{riv.ganados}</td>
                                  <td className="py-2 px-3 text-amber-700">{riv.empatados}</td>
                                  <td className="py-2 px-3 text-red-700">{riv.perdidos}</td>
                                  <td className="py-2 px-3 font-semibold text-gray-800">{riv.puntos}</td>
                                  <td className="py-2 px-3 text-gray-500">{riv.posibles}</td>
                                  <td className="py-2 px-3 font-bold text-brand-dark bg-blue-50/30">{riv.rendimiento}%</td>
                                  <td className="py-2 px-3">
                                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                                      <div
                                        className={`${row.bar} h-1.5 rounded-full opacity-80`}
                                        style={{ width: `${Math.min(100, riv.rendimientoNum)}%` }}
                                      ></div>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* TABLA 2: RENDIMIENTO POR TIPO DE TORNEO O PARTIDO */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="bg-brand-light text-white p-3.5 flex flex-col sm:flex-row items-center justify-between gap-1 px-4 md:px-5">
                <div className="font-bold text-sm sm:text-base md:text-lg flex items-center space-x-2">
                  <Award size={20} />
                  <span>2. Rendimiento por Tipo de Torneo o Partido</span>
                </div>
                <span className="text-[11px] md:text-xs text-blue-100">Toca un torneo o partido para desplegar sus rivales</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-center text-xs md:text-sm">
                  <thead className="bg-gray-100 text-gray-700 font-semibold">
                    <tr>
                      <th className="p-3 border text-left">Tipo de Torneo o Partido</th>
                      <th className="p-3 border">PJ</th>
                      <th className="p-3 border">Ganados</th>
                      <th className="p-3 border">Empatados</th>
                      <th className="p-3 border">Perdidos</th>
                      <th className="p-3 border">Pts Obtenidos</th>
                      <th className="p-3 border">Pts Posibles</th>
                      <th className="p-3 border bg-blue-50">Rendimiento (%)</th>
                      <th className="p-3 border w-36">Gráfico</th>
                    </tr>
                  </thead>
                  <tbody>
                    {torneosStats.map((t, idx) => {
                      const isExpanded = !!expandedTorneos[t.nombre];
                      const canExpand = t.rivales.length > 0;
                      return (
                        <React.Fragment key={t.nombre}>
                          <tr
                            onClick={() => canExpand && setExpandedTorneos(prev => ({ ...prev, [t.nombre]: !prev[t.nombre] }))}
                            className={`border-b transition ${
                              canExpand ? 'cursor-pointer hover:bg-blue-50/70' : ''
                            } ${isExpanded ? 'bg-blue-50/50' : idx % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}
                          >
                            <td className="p-3 font-semibold text-left text-gray-800">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center space-x-2">
                                  {canExpand ? (
                                    isExpanded ? (
                                      <ChevronDown size={16} className="text-brand-light shrink-0" />
                                    ) : (
                                      <ChevronRight size={16} className="text-gray-400 shrink-0" />
                                    )
                                  ) : (
                                    <span className="w-4 inline-block" />
                                  )}
                                  <span>{t.nombre}</span>
                                </div>
                                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200 whitespace-nowrap">
                                  {t.rivales.length} {t.rivales.length === 1 ? 'rival' : 'rivales'}
                                </span>
                              </div>
                            </td>
                            <td className="p-3 font-medium">{t.total}</td>
                            <td className="p-3 text-green-700 font-medium">{t.ganados}</td>
                            <td className="p-3 text-amber-700 font-medium">{t.empatados}</td>
                            <td className="p-3 text-red-700 font-medium">{t.perdidos}</td>
                            <td className="p-3 font-semibold">{t.puntos}</td>
                            <td className="p-3 text-gray-500">{t.posibles}</td>
                            <td className="p-3 font-bold text-brand-dark bg-blue-50/40">{t.rendimiento}%</td>
                            <td className="p-3">
                              <div className="w-full bg-gray-200 rounded-full h-2.5">
                                <div className="bg-brand-light h-2.5 rounded-full" style={{ width: `${Math.min(100, t.rendimientoNum)}%` }}></div>
                              </div>
                            </td>
                          </tr>

                          {canExpand && isExpanded && (
                            <>
                              <tr className="bg-slate-100/90 text-[11px] uppercase tracking-wider text-slate-600 border-b">
                                <td className="py-1.5 px-3 pl-9 text-left font-bold" colSpan={9}>
                                  Rivales enfrentados — {t.nombre}
                                </td>
                              </tr>
                              {t.rivales.map((riv) => (
                                <tr key={`${t.nombre}-${riv.rival}`} className="bg-slate-50/80 hover:bg-slate-100/80 border-b border-slate-200/70 text-xs">
                                  <td className="py-2 px-3 pl-9 text-left">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <span className="text-slate-400">↳</span>
                                      <span className="font-semibold text-gray-800">{riv.rival}</span>
                                      <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                                        riv.ranking <= 10
                                          ? 'bg-red-100 text-red-700'
                                          : riv.ranking <= 20
                                          ? 'bg-amber-100 text-amber-800'
                                          : 'bg-blue-100 text-brand-dark'
                                      }`}>
                                        #{riv.ranking}
                                      </span>
                                      <span className="text-[10px] text-gray-500">({riv.confederacion})</span>
                                    </div>
                                  </td>
                                  <td className="py-2 px-3 font-medium text-gray-700">{riv.total}</td>
                                  <td className="py-2 px-3 text-green-700">{riv.ganados}</td>
                                  <td className="py-2 px-3 text-amber-700">{riv.empatados}</td>
                                  <td className="py-2 px-3 text-red-700">{riv.perdidos}</td>
                                  <td className="py-2 px-3 font-semibold text-gray-800">{riv.puntos}</td>
                                  <td className="py-2 px-3 text-gray-500">{riv.posibles}</td>
                                  <td className="py-2 px-3 font-bold text-brand-dark bg-blue-50/30">{riv.rendimiento}%</td>
                                  <td className="py-2 px-3">
                                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                                      <div
                                        className="bg-brand-light h-1.5 rounded-full opacity-80"
                                        style={{ width: `${Math.min(100, riv.rendimientoNum)}%` }}
                                      ></div>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* TABLA 3: RENDIMIENTO POR CONFEDERACIÓN */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="bg-brand-dark text-white p-3.5 flex flex-col sm:flex-row items-center justify-between gap-1 px-4 md:px-5">
                <div className="font-bold text-sm sm:text-base md:text-lg flex items-center space-x-2">
                  <Globe size={20} />
                  <span>3. Rendimiento por Confederación del Rival</span>
                </div>
                <span className="text-[11px] md:text-xs text-blue-100">Toca una confederación para desplegar sus rivales</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-center text-xs md:text-sm">
                  <thead className="bg-gray-100 text-gray-700 font-semibold">
                    <tr>
                      <th className="p-3 border text-left">Confederación</th>
                      <th className="p-3 border">PJ</th>
                      <th className="p-3 border">Ganados</th>
                      <th className="p-3 border">Empatados</th>
                      <th className="p-3 border">Perdidos</th>
                      <th className="p-3 border">Pts Obtenidos</th>
                      <th className="p-3 border">Pts Posibles</th>
                      <th className="p-3 border bg-blue-50">Rendimiento (%)</th>
                      <th className="p-3 border w-36">Gráfico</th>
                    </tr>
                  </thead>
                  <tbody>
                    {confederacionesStats.map((c, idx) => {
                      const isExpanded = !!expandedConfeds[c.nombre];
                      return (
                        <React.Fragment key={c.nombre}>
                          <tr
                            onClick={() => setExpandedConfeds(prev => ({ ...prev, [c.nombre]: !prev[c.nombre] }))}
                            className={`border-b cursor-pointer transition hover:bg-blue-50/70 ${
                              isExpanded ? 'bg-blue-50/50' : idx % 2 === 1 ? 'bg-gray-50' : 'bg-white'
                            }`}
                          >
                            <td className="p-3 font-semibold text-left text-gray-800">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center space-x-2">
                                  {isExpanded ? (
                                    <ChevronDown size={16} className="text-brand-light shrink-0" />
                                  ) : (
                                    <ChevronRight size={16} className="text-gray-400 shrink-0" />
                                  )}
                                  <span>{c.nombre}</span>
                                </div>
                                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200 whitespace-nowrap">
                                  {c.rivales.length} {c.rivales.length === 1 ? 'rival' : 'rivales'}
                                </span>
                              </div>
                            </td>
                            <td className="p-3 font-medium">{c.total}</td>
                            <td className="p-3 text-green-700 font-medium">{c.ganados}</td>
                            <td className="p-3 text-amber-700 font-medium">{c.empatados}</td>
                            <td className="p-3 text-red-700 font-medium">{c.perdidos}</td>
                            <td className="p-3 font-semibold">{c.puntos}</td>
                            <td className="p-3 text-gray-500">{c.posibles}</td>
                            <td className="p-3 font-bold text-brand-dark bg-blue-50/40">{c.rendimiento}%</td>
                            <td className="p-3">
                              <div className="w-full bg-gray-200 rounded-full h-2.5">
                                <div className="bg-brand-light h-2.5 rounded-full" style={{ width: `${Math.min(100, c.rendimientoNum)}%` }}></div>
                              </div>
                            </td>
                          </tr>

                          {isExpanded && (
                            <>
                              <tr className="bg-slate-100/90 text-[11px] uppercase tracking-wider text-slate-600 border-b">
                                <td className="py-1.5 px-3 pl-9 text-left font-bold" colSpan={9}>
                                  Rivales enfrentados — {c.nombre}
                                </td>
                              </tr>
                              {c.rivales.map((riv) => (
                                <tr key={`${c.nombre}-${riv.rival}`} className="bg-slate-50/80 hover:bg-slate-100/80 border-b border-slate-200/70 text-xs">
                                  <td className="py-2 px-3 pl-9 text-left">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <span className="text-slate-400">↳</span>
                                      <span className="font-semibold text-gray-800">{riv.rival}</span>
                                      <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                                        riv.ranking <= 10
                                          ? 'bg-red-100 text-red-700'
                                          : riv.ranking <= 20
                                          ? 'bg-amber-100 text-amber-800'
                                          : 'bg-blue-100 text-brand-dark'
                                      }`}>
                                        #{riv.ranking}
                                      </span>
                                    </div>
                                  </td>
                                  <td className="py-2 px-3 font-medium text-gray-700">{riv.total}</td>
                                  <td className="py-2 px-3 text-green-700">{riv.ganados}</td>
                                  <td className="py-2 px-3 text-amber-700">{riv.empatados}</td>
                                  <td className="py-2 px-3 text-red-700">{riv.perdidos}</td>
                                  <td className="py-2 px-3 font-semibold text-gray-800">{riv.puntos}</td>
                                  <td className="py-2 px-3 text-gray-500">{riv.posibles}</td>
                                  <td className="py-2 px-3 font-bold text-brand-dark bg-blue-50/30">{riv.rendimiento}%</td>
                                  <td className="py-2 px-3">
                                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                                      <div
                                        className="bg-brand-light h-1.5 rounded-full opacity-80"
                                        style={{ width: `${Math.min(100, riv.rendimientoNum)}%` }}
                                      ></div>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* TABLA 4: RENDIMIENTO POR RIVAL */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="bg-brand-light text-white p-3.5 font-bold text-sm sm:text-base md:text-lg flex items-center justify-center space-x-2">
                <Users size={20} />
                <span>4. Rendimiento por Rival (Ordenado de Mayor a Menor Cantidad de Partidos)</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-center text-xs md:text-sm">
                  <thead className="bg-gray-100 text-gray-700 font-semibold">
                    <tr>
                      <th className="p-3 border text-left">Rival</th>
                      <th className="p-3 border">Confederación</th>
                      <th className="p-3 border">Ranking FIFA</th>
                      <th className="p-3 border">PJ</th>
                      <th className="p-3 border">G</th>
                      <th className="p-3 border">E</th>
                      <th className="p-3 border">P</th>
                      <th className="p-3 border">Pts Obt.</th>
                      <th className="p-3 border">Pts Pos.</th>
                      <th className="p-3 border bg-blue-50">Rendimiento (%)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rivalesStats.map((r, idx) => (
                      <tr key={r.rival} className={`border-b ${idx % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}>
                        <td className="p-3 font-semibold text-left text-gray-800">{r.rival}</td>
                        <td className="p-3 text-gray-600">{r.confederacion}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${r.ranking <= 10 ? 'bg-red-100 text-red-700' : r.ranking <= 20 ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-brand-dark'}`}>
                            #{r.ranking}
                          </span>
                        </td>
                        <td className="p-3 font-semibold">{r.total}</td>
                        <td className="p-3 text-green-700">{r.ganados}</td>
                        <td className="p-3 text-amber-700">{r.empatados}</td>
                        <td className="p-3 text-red-700">{r.perdidos}</td>
                        <td className="p-3 font-semibold">{r.puntos}</td>
                        <td className="p-3 text-gray-500">{r.posibles}</td>
                        <td className="p-3 font-bold text-brand-dark bg-blue-50/40">{r.rendimiento}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 2: ESTADÍSTICAS (10 VARIABLES TÉCNICAS Y DISCIPLINA)   */}
        {/* ========================================================== */}
        {activeTab === 'estadisticas' && (
          <div className="space-y-6 md:space-y-8">
            {/* TARJETAS KPI ESTADÍSTICAS */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              <div className="bg-white p-4 md:p-5 shadow rounded-lg border-l-4 border-brand-dark">
                <p className="text-[11px] md:text-xs text-gray-500 font-bold uppercase">Remates / Al Arco</p>
                <p className="text-2xl md:text-3xl font-bold text-gray-800 mt-1">
                  {globalStats.remates.sum ?? 0} <span className="text-base md:text-lg font-semibold text-brand-light">/ {globalStats.rematesArco.sum ?? 0}</span>
                </p>
                <p className="text-[11px] md:text-xs text-gray-500 mt-1">
                  Prom: {globalStats.remates.avg ? globalStats.remates.avg.toFixed(1) : '—'} rem · {globalStats.rematesArco.avg ? globalStats.rematesArco.avg.toFixed(1) : '—'} arco
                </p>
              </div>
              <div className="bg-white p-4 md:p-5 shadow rounded-lg border-l-4 border-brand-light">
                <p className="text-[11px] md:text-xs text-gray-500 font-bold uppercase">Posesión Promedio</p>
                <p className="text-2xl md:text-3xl font-bold text-brand-light mt-1">
                  {globalStats.posesion.avg ? `${globalStats.posesion.avg.toFixed(1)}%` : '—'}
                </p>
                <p className="text-[11px] md:text-xs text-gray-500 mt-1">Sobre {globalStats.posesion.count} PJ con dato</p>
              </div>
              <div className="bg-white p-4 md:p-5 shadow rounded-lg border-l-4 border-green-600">
                <p className="text-[11px] md:text-xs text-gray-500 font-bold uppercase">Pases y Precisión</p>
                <p className="text-2xl md:text-3xl font-bold text-green-600 mt-1">
                  {globalStats.precisionPases.avg ? `${globalStats.precisionPases.avg.toFixed(1)}%` : '—'}
                </p>
                <p className="text-[11px] md:text-xs text-gray-500 mt-1">
                  {(globalStats.pases.sum ?? 0).toLocaleString('es-CO')} pases ({globalStats.pases.count} PJ)
                </p>
              </div>
              <div className="bg-white p-4 md:p-5 shadow rounded-lg border-l-4 border-amber-500">
                <p className="text-[11px] md:text-xs text-gray-500 font-bold uppercase">Disciplina y Balón Parado</p>
                <p className="text-xl md:text-2xl font-bold text-gray-800 mt-1">
                  {globalStats.amarillas.sum ?? 0} <span className="text-xs font-normal text-amber-600">TA</span> · {globalStats.rojas.sum ?? 0} <span className="text-xs font-normal text-red-600">TR</span>
                </p>
                <p className="text-[11px] md:text-xs text-gray-500 mt-1.5">
                  {globalStats.faltas.sum ?? 0} faltas · {globalStats.tirosEsquina.sum ?? 0} córners · {globalStats.fueraLugar.sum ?? 0} offside
                </p>
              </div>
            </div>

            {/* BARRA DE CONTROL: TOTALES VS PROMEDIOS */}
            <div className="bg-white p-4 rounded-lg shadow flex flex-col sm:flex-row items-center justify-between gap-3 border border-gray-200">
              <div className="text-xs text-gray-600">
                <strong className="text-brand-dark">Nota metodológica:</strong> Los valores de <em>Posesión</em> y <em>Precisión de Pases</em> corresponden siempre al promedio porcentual de los partidos con registro estadístico disponible.
              </div>
              <div className="flex items-center bg-gray-100 p-1 rounded-lg shrink-0">
                <button
                  type="button"
                  onClick={() => setStatsMode('totales')}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition ${statsMode === 'totales' ? 'bg-brand-dark text-white shadow' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  Totales Acumulados
                </button>
                <button
                  type="button"
                  onClick={() => setStatsMode('promedios')}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition ${statsMode === 'promedios' ? 'bg-brand-dark text-white shadow' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  Promedios por Partido
                </button>
              </div>
            </div>

            {/* TABLA 1: ESTADÍSTICAS GENERALES Y POR RANKING FIFA */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="bg-brand-dark text-white p-3.5 flex flex-col sm:flex-row items-center justify-between gap-1 px-4 md:px-5">
                <div className="font-bold text-sm sm:text-base md:text-lg flex items-center space-x-2">
                  <Trophy size={20} />
                  <span>1. Estadísticas Generales y por Ranking FIFA</span>
                </div>
                <span className="text-[11px] md:text-xs text-blue-200">Toca una categoría para desplegar sus rivales</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-center text-xs md:text-sm whitespace-nowrap">
                  <thead className="bg-gray-100 text-gray-700 font-semibold">
                    <tr>
                      <th className="p-3 border text-left">Categoría Ranking FIFA</th>
                      <th className="p-3 border">PJ</th>
                      <th className="p-3 border">Remates</th>
                      <th className="p-3 border">Rem. Arco</th>
                      <th className="p-3 border bg-blue-50">Posesión</th>
                      <th className="p-3 border">Pases</th>
                      <th className="p-3 border bg-green-50">Prec. Pases</th>
                      <th className="p-3 border">Faltas</th>
                      <th className="p-3 border">Amarillas</th>
                      <th className="p-3 border">Rojas</th>
                      <th className="p-3 border">T. Esquina</th>
                      <th className="p-3 border">Fuera Lugar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rankingRowsEstadisticas.map((row, idx) => {
                      const isExpanded = !!expandedStatsRankings[row.key];
                      const rivalesList = row.stat.rivales || [];
                      return (
                        <React.Fragment key={row.key}>
                          <tr
                            onClick={() => row.expandable && setExpandedStatsRankings(prev => ({ ...prev, [row.key]: !prev[row.key] }))}
                            className={`border-b transition ${
                              row.expandable ? 'cursor-pointer hover:bg-blue-50/70' : ''
                            } ${isExpanded ? 'bg-blue-50/50' : idx % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}
                          >
                            <td className="p-3 font-semibold text-left text-gray-800">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center space-x-2">
                                  {row.expandable ? (
                                    isExpanded ? (
                                      <ChevronDown size={16} className="text-brand-light shrink-0" />
                                    ) : (
                                      <ChevronRight size={16} className="text-gray-400 shrink-0" />
                                    )
                                  ) : (
                                    <span className="w-4 inline-block" />
                                  )}
                                  <span>{row.label}</span>
                                </div>
                                {row.expandable && (
                                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200">
                                    {rivalesList.length}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="p-2.5 font-semibold">{row.stat.total}</td>
                            {renderStatsCells(row.stat)}
                          </tr>

                          {row.expandable && isExpanded && (
                            <>
                              <tr className="bg-slate-100/90 text-[11px] uppercase tracking-wider text-slate-600 border-b">
                                <td className="py-1.5 px-3 pl-9 text-left font-bold" colSpan={12}>
                                  Desglose estadístico por rival — {row.label}
                                </td>
                              </tr>
                              {rivalesList.map((riv) => (
                                <tr key={`st-${row.key}-${riv.rival}`} className="bg-slate-50/80 hover:bg-slate-100/80 border-b border-slate-200/70 text-xs">
                                  <td className="py-2 px-3 pl-9 text-left">
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-slate-400">↳</span>
                                      <span className="font-semibold text-gray-800">{riv.rival}</span>
                                      <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                                        riv.ranking <= 10
                                          ? 'bg-red-100 text-red-700'
                                          : riv.ranking <= 20
                                          ? 'bg-amber-100 text-amber-800'
                                          : 'bg-blue-100 text-brand-dark'
                                      }`}>
                                        #{riv.ranking}
                                      </span>
                                      <span className="text-[10px] text-gray-500">({riv.confederacion})</span>
                                    </div>
                                  </td>
                                  <td className="py-2 px-2.5 font-medium text-gray-700">{riv.total}</td>
                                  {renderStatsCells(riv.stats)}
                                </tr>
                              ))}
                            </>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* TABLA 2: ESTADÍSTICAS POR TIPO DE TORNEO O PARTIDO */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="bg-brand-light text-white p-3.5 flex flex-col sm:flex-row items-center justify-between gap-1 px-4 md:px-5">
                <div className="font-bold text-sm sm:text-base md:text-lg flex items-center space-x-2">
                  <Award size={20} />
                  <span>2. Estadísticas por Tipo de Torneo o Partido</span>
                </div>
                <span className="text-[11px] md:text-xs text-blue-100">Toca un torneo o partido para desplegar sus rivales</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-center text-xs md:text-sm whitespace-nowrap">
                  <thead className="bg-gray-100 text-gray-700 font-semibold">
                    <tr>
                      <th className="p-3 border text-left">Tipo de Torneo o Partido</th>
                      <th className="p-3 border">PJ</th>
                      <th className="p-3 border">Remates</th>
                      <th className="p-3 border">Rem. Arco</th>
                      <th className="p-3 border bg-blue-50">Posesión</th>
                      <th className="p-3 border">Pases</th>
                      <th className="p-3 border bg-green-50">Prec. Pases</th>
                      <th className="p-3 border">Faltas</th>
                      <th className="p-3 border">Amarillas</th>
                      <th className="p-3 border">Rojas</th>
                      <th className="p-3 border">T. Esquina</th>
                      <th className="p-3 border">Fuera Lugar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {torneosStats.map((t, idx) => {
                      const isExpanded = !!expandedStatsTorneos[t.nombre];
                      const canExpand = t.rivales.length > 0;
                      return (
                        <React.Fragment key={t.nombre}>
                          <tr
                            onClick={() => canExpand && setExpandedStatsTorneos(prev => ({ ...prev, [t.nombre]: !prev[t.nombre] }))}
                            className={`border-b transition ${
                              canExpand ? 'cursor-pointer hover:bg-blue-50/70' : ''
                            } ${isExpanded ? 'bg-blue-50/50' : idx % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}
                          >
                            <td className="p-3 font-semibold text-left text-gray-800">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center space-x-2">
                                  {canExpand ? (
                                    isExpanded ? (
                                      <ChevronDown size={16} className="text-brand-light shrink-0" />
                                    ) : (
                                      <ChevronRight size={16} className="text-gray-400 shrink-0" />
                                    )
                                  ) : (
                                    <span className="w-4 inline-block" />
                                  )}
                                  <span>{t.nombre}</span>
                                </div>
                                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200">
                                  {t.rivales.length}
                                </span>
                              </div>
                            </td>
                            <td className="p-2.5 font-semibold">{t.total}</td>
                            {renderStatsCells(t.stats)}
                          </tr>

                          {canExpand && isExpanded && (
                            <>
                              <tr className="bg-slate-100/90 text-[11px] uppercase tracking-wider text-slate-600 border-b">
                                <td className="py-1.5 px-3 pl-9 text-left font-bold" colSpan={12}>
                                  Estadísticas por rival — {t.nombre}
                                </td>
                              </tr>
                              {t.rivales.map((riv) => (
                                <tr key={`st-${t.nombre}-${riv.rival}`} className="bg-slate-50/80 hover:bg-slate-100/80 border-b border-slate-200/70 text-xs">
                                  <td className="py-2 px-3 pl-9 text-left">
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-slate-400">↳</span>
                                      <span className="font-semibold text-gray-800">{riv.rival}</span>
                                      <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                                        riv.ranking <= 10
                                          ? 'bg-red-100 text-red-700'
                                          : riv.ranking <= 20
                                          ? 'bg-amber-100 text-amber-800'
                                          : 'bg-blue-100 text-brand-dark'
                                      }`}>
                                        #{riv.ranking}
                                      </span>
                                      <span className="text-[10px] text-gray-500">({riv.confederacion})</span>
                                    </div>
                                  </td>
                                  <td className="py-2 px-2.5 font-medium text-gray-700">{riv.total}</td>
                                  {renderStatsCells(riv.stats)}
                                </tr>
                              ))}
                            </>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* TABLA 3: ESTADÍSTICAS POR CONFEDERACIÓN DEL RIVAL */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="bg-brand-dark text-white p-3.5 flex flex-col sm:flex-row items-center justify-between gap-1 px-4 md:px-5">
                <div className="font-bold text-sm sm:text-base md:text-lg flex items-center space-x-2">
                  <Globe size={20} />
                  <span>3. Estadísticas por Confederación del Rival</span>
                </div>
                <span className="text-[11px] md:text-xs text-blue-100">Toca una confederación para desplegar sus rivales</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-center text-xs md:text-sm whitespace-nowrap">
                  <thead className="bg-gray-100 text-gray-700 font-semibold">
                    <tr>
                      <th className="p-3 border text-left">Confederación</th>
                      <th className="p-3 border">PJ</th>
                      <th className="p-3 border">Remates</th>
                      <th className="p-3 border">Rem. Arco</th>
                      <th className="p-3 border bg-blue-50">Posesión</th>
                      <th className="p-3 border">Pases</th>
                      <th className="p-3 border bg-green-50">Prec. Pases</th>
                      <th className="p-3 border">Faltas</th>
                      <th className="p-3 border">Amarillas</th>
                      <th className="p-3 border">Rojas</th>
                      <th className="p-3 border">T. Esquina</th>
                      <th className="p-3 border">Fuera Lugar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {confederacionesStats.map((c, idx) => {
                      const isExpanded = !!expandedStatsConfeds[c.nombre];
                      return (
                        <React.Fragment key={c.nombre}>
                          <tr
                            onClick={() => setExpandedStatsConfeds(prev => ({ ...prev, [c.nombre]: !prev[c.nombre] }))}
                            className={`border-b cursor-pointer transition hover:bg-blue-50/70 ${
                              isExpanded ? 'bg-blue-50/50' : idx % 2 === 1 ? 'bg-gray-50' : 'bg-white'
                            }`}
                          >
                            <td className="p-3 font-semibold text-left text-gray-800">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center space-x-2">
                                  {isExpanded ? (
                                    <ChevronDown size={16} className="text-brand-light shrink-0" />
                                  ) : (
                                    <ChevronRight size={16} className="text-gray-400 shrink-0" />
                                  )}
                                  <span>{c.nombre}</span>
                                </div>
                                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200">
                                  {c.rivales.length}
                                </span>
                              </div>
                            </td>
                            <td className="p-2.5 font-semibold">{c.total}</td>
                            {renderStatsCells(c.stats)}
                          </tr>

                          {isExpanded && (
                            <>
                              <tr className="bg-slate-100/90 text-[11px] uppercase tracking-wider text-slate-600 border-b">
                                <td className="py-1.5 px-3 pl-9 text-left font-bold" colSpan={12}>
                                  Estadísticas por rival — {c.nombre}
                                </td>
                              </tr>
                              {c.rivales.map((riv) => (
                                <tr key={`st-${c.nombre}-${riv.rival}`} className="bg-slate-50/80 hover:bg-slate-100/80 border-b border-slate-200/70 text-xs">
                                  <td className="py-2 px-3 pl-9 text-left">
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-slate-400">↳</span>
                                      <span className="font-semibold text-gray-800">{riv.rival}</span>
                                      <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                                        riv.ranking <= 10
                                          ? 'bg-red-100 text-red-700'
                                          : riv.ranking <= 20
                                          ? 'bg-amber-100 text-amber-800'
                                          : 'bg-blue-100 text-brand-dark'
                                      }`}>
                                        #{riv.ranking}
                                      </span>
                                    </div>
                                  </td>
                                  <td className="py-2 px-2.5 font-medium text-gray-700">{riv.total}</td>
                                  {renderStatsCells(riv.stats)}
                                </tr>
                              ))}
                            </>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* TABLA 4: ESTADÍSTICAS POR RIVAL */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="bg-brand-light text-white p-3.5 font-bold text-sm sm:text-base md:text-lg flex items-center justify-center space-x-2">
                <Users size={20} />
                <span>4. Estadísticas por Rival (Ordenado de Mayor a Menor Cantidad de Partidos)</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-center text-xs md:text-sm whitespace-nowrap">
                  <thead className="bg-gray-100 text-gray-700 font-semibold">
                    <tr>
                      <th className="p-3 border text-left">Rival</th>
                      <th className="p-3 border">Confed.</th>
                      <th className="p-3 border">Ranking</th>
                      <th className="p-3 border">PJ</th>
                      <th className="p-3 border">Remates</th>
                      <th className="p-3 border">Rem. Arco</th>
                      <th className="p-3 border bg-blue-50">Posesión</th>
                      <th className="p-3 border">Pases</th>
                      <th className="p-3 border bg-green-50">Prec. Pases</th>
                      <th className="p-3 border">Faltas</th>
                      <th className="p-3 border">Amarillas</th>
                      <th className="p-3 border">Rojas</th>
                      <th className="p-3 border">T. Esquina</th>
                      <th className="p-3 border">Fuera Lugar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rivalesStats.map((r, idx) => (
                      <tr key={r.rival} className={`border-b ${idx % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}>
                        <td className="p-3 font-semibold text-left text-gray-800">{r.rival}</td>
                        <td className="p-2.5 text-gray-600">{r.confederacion}</td>
                        <td className="p-2.5">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${r.ranking <= 10 ? 'bg-red-100 text-red-700' : r.ranking <= 20 ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-brand-dark'}`}>
                            #{r.ranking}
                          </span>
                        </td>
                        <td className="p-2.5 font-semibold">{r.total}</td>
                        {renderStatsCells(r.stats)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 3: ANÁLISIS (RESULTADOS + ESTADÍSTICAS DINÁMICAS)      */}
        {/* ========================================================== */}
        {activeTab === 'analisis' && (
          <div className="bg-white shadow-lg rounded-lg p-5 md:p-8 border-t-8 border-brand-dark space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border-b pb-4">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-brand-dark">
                  Análisis Integral: Resultados y Estadísticas de Juego
                </h2>
                <p className="text-xs md:text-sm text-gray-500 mt-1">
                  Diagnóstico automatizado en tiempo real sobre <strong>{global.total} partidos</strong> ({global.puntos} de {global.posibles} pts) y cobertura estadística de <strong>{globalStats.remates.count} partidos</strong> técnicos / <strong>{globalStats.pases.count} partidos</strong> de distribución.
                </p>
              </div>
              <span className={`self-start md:self-center px-3 py-1 rounded-full text-xs font-bold border ${analisisDinamico.estadoGlobal.badge}`}>
                {analisisDinamico.estadoGlobal.etiqueta} ({global.rendimiento}%)
              </span>
            </div>

            {/* RESUMEN EJECUTIVO DE INDICADORES COMBINADOS */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                <p className="text-[11px] font-bold uppercase text-gray-500">Balance de Resultados</p>
                <p className="text-base md:text-lg font-bold text-brand-dark mt-0.5">{global.ganados}G · {global.empatados}E · {global.perdidos}P</p>
                <p className="text-[11px] md:text-xs text-gray-600 mt-0.5">
                  Goles: <strong>{global.golesFavor}</strong> GF / <strong>{global.golesContra}</strong> GC ({global.diferenciaGoles >= 0 ? `+${global.diferenciaGoles}` : global.diferenciaGoles})
                </p>
              </div>
              <div className="bg-blue-50/70 p-3.5 rounded-lg border border-blue-200">
                <p className="text-[11px] font-bold uppercase text-gray-500">Producción Ofensiva</p>
                <p className="text-base md:text-lg font-bold text-brand-light mt-0.5">
                  {globalStats.remates.avg ? `${globalStats.remates.avg.toFixed(1)} rem/PJ` : '—'}
                </p>
                <p className="text-[11px] md:text-xs text-gray-600 mt-0.5">
                  Arco: <strong>{globalStats.rematesArco.avg ? globalStats.rematesArco.avg.toFixed(1) : '—'}/PJ</strong>
                  {globalStats.efectividadRemate !== null ? ` (${globalStats.efectividadRemate.toFixed(1)}%)` : ''}
                </p>
              </div>
              <div className="bg-green-50/70 p-3.5 rounded-lg border border-green-200">
                <p className="text-[11px] font-bold uppercase text-gray-500">Control y Circulación</p>
                <p className="text-base md:text-lg font-bold text-green-700 mt-0.5">
                  {globalStats.posesion.avg ? `${globalStats.posesion.avg.toFixed(1)}% pos.` : '—'}
                </p>
                <p className="text-[11px] md:text-xs text-gray-600 mt-0.5">
                  Pases: <strong>{globalStats.pases.avg ? Math.round(globalStats.pases.avg) : '—'}/PJ</strong> · <strong>{globalStats.precisionPases.avg ? `${globalStats.precisionPases.avg.toFixed(1)}%` : '—'}</strong>
                </p>
              </div>
              <div className="bg-amber-50/70 p-3.5 rounded-lg border border-amber-200">
                <p className="text-[11px] font-bold uppercase text-gray-500">Disciplina y Balón Parado</p>
                <p className="text-base md:text-lg font-bold text-amber-800 mt-0.5">
                  {globalStats.amarillas.sum ?? 0} TA · {globalStats.rojas.sum ?? 0} TR
                </p>
                <p className="text-[11px] md:text-xs text-gray-600 mt-0.5">
                  Faltas: <strong>{globalStats.faltas.avg ? globalStats.faltas.avg.toFixed(1) : '—'}/PJ</strong> · Córners: <strong>{globalStats.tirosEsquina.avg ? globalStats.tirosEsquina.avg.toFixed(1) : '—'}/PJ</strong>
                </p>
              </div>
            </div>

            <div className="space-y-5 text-sm md:text-base text-gray-700 leading-relaxed">
              <div className="bg-slate-50 p-4 md:p-5 rounded-lg border border-slate-200">
                <h3 className="font-bold text-brand-dark text-base md:text-lg mb-2">
                  1. Balance Global de Resultados y Comportamiento Estadístico
                </h3>
                <p>
                  Bajo la conducción del Cuerpo Técnico encabezado por <strong>Angelo Marsiglia</strong>, la Selección Colombia Femenina Mayores registra un rendimiento global del <strong>{global.rendimiento}%</strong> tras disputar <strong>{global.total} partidos</strong> ({global.ganados} victorias, {global.empatados} empates y {global.perdidos} derrotas), con un saldo goleador de <strong>{global.golesFavor} goles anotados</strong> frente a <strong>{global.golesContra} recibidos</strong> (diferencia de <strong>{global.diferenciaGoles >= 0 ? `+${global.diferenciaGoles}` : global.diferenciaGoles}</strong>).
                </p>
                <p className="mt-2">
                  En el plano estadístico de juego, el equipo sostiene una posesión promedio del <strong>{globalStats.posesion.avg ? `${globalStats.posesion.avg.toFixed(1)}%` : 'N/D'}</strong>, ejecuta un promedio de <strong>{globalStats.pases.avg ? Math.round(globalStats.pases.avg) : 'N/D'} pases por encuentro</strong> con una efectividad de entrega del <strong>{globalStats.precisionPases.avg ? `${globalStats.precisionPases.avg.toFixed(1)}%` : 'N/D'}</strong>, y genera <strong>{globalStats.remates.avg ? globalStats.remates.avg.toFixed(1) : 'N/D'} remates totales</strong> por partido (<strong>{globalStats.rematesArco.avg ? globalStats.rematesArco.avg.toFixed(1) : 'N/D'} directos al arco</strong>
                  {globalStats.efectividadRemate !== null ? `, equivalente a un ${globalStats.efectividadRemate.toFixed(1)}% de precisión en el disparo` : ''}). En balón parado y disciplina acumula <strong>{globalStats.tirosEsquina.sum ?? 0} tiros de esquina</strong> ({globalStats.tirosEsquina.avg ? globalStats.tirosEsquina.avg.toFixed(1) : '0'}/PJ), <strong>{globalStats.fueraLugar.sum ?? 0} fueras de lugar</strong>, <strong>{globalStats.faltas.sum ?? 0} faltas cometidas</strong> ({globalStats.faltas.avg ? globalStats.faltas.avg.toFixed(1) : '0'}/PJ), <strong>{globalStats.amarillas.sum ?? 0} tarjetas amarillas</strong> y <strong>{globalStats.rojas.sum ?? 0} expulsiones</strong>.
                </p>
              </div>

              <div className="bg-blue-50 p-4 md:p-5 rounded-lg border border-blue-200 space-y-3">
                <h3 className="font-bold text-brand-dark text-base md:text-lg">
                  2. Correlación Resultados vs. Estadísticas según Nivel del Rival (Ranking FIFA)
                </h3>
                <ul className="list-disc pl-5 space-y-2.5">
                  <li>
                    <strong>Rivales fuera del Top 20 (&gt;20) — Dominio de Marcador ({fueraTop20.rendimiento}%) y Control de Balón:</strong> En {fueraTop20.total} partidos ({fueraTop20.ganados}G - {fueraTop20.empatados}E - {fueraTop20.perdidos}P; {fueraTop20.golesFavor} GF / {fueraTop20.golesContra} GC), Colombia impone condiciones desde la tenencia con <strong>{fueraTop20Stats.posesion.avg ? `${fueraTop20Stats.posesion.avg.toFixed(1)}%` : 'N/D'} de posesión</strong>, <strong>{fueraTop20Stats.pases.avg ? Math.round(fueraTop20Stats.pases.avg) : 'N/D'} pases/PJ</strong> al <strong>{fueraTop20Stats.precisionPases.avg ? `${fueraTop20Stats.precisionPases.avg.toFixed(1)}%` : 'N/D'} de precisión</strong> y una producción ofensiva de <strong>{fueraTop20Stats.remates.avg ? fueraTop20Stats.remates.avg.toFixed(1) : 'N/D'} remates/PJ</strong> ({fueraTop20Stats.rematesArco.avg ? fueraTop20Stats.rematesArco.avg.toFixed(1) : 'N/D'} al arco), cometiendo apenas <strong>{fueraTop20Stats.faltas.avg ? fueraTop20Stats.faltas.avg.toFixed(1) : 'N/D'} faltas/PJ</strong>.
                  </li>
                  <li>
                    <strong>Rivales del Top 11 al 20 — Paridad Competitiva ({top11a20.rendimiento}%) y Equilibrio Estadístico:</strong> En {top11a20.total} enfrentamientos ante selecciones de su misma franja FIFA ({top11a20.ganados}G - {top11a20.empatados}E - {top11a20.perdidos}P; {top11a20.golesFavor} GF / {top11a20.golesContra} GC), el combinado nacional sostiene un <strong>{top11a20Stats.posesion.avg ? `${top11a20Stats.posesion.avg.toFixed(1)}%` : 'N/D'} de posesión</strong> y eleva su volumen ofensivo a <strong>{top11a20Stats.remates.avg ? top11a20Stats.remates.avg.toFixed(1) : 'N/D'} remates/PJ</strong> ({top11a20Stats.rematesArco.avg ? top11a20Stats.rematesArco.avg.toFixed(1) : 'N/D'} al arco), confirmando capacidad para disputar de igual a igual la iniciativa del juego.
                  </li>
                  <li>
                    <strong>Rivales del Top 10 (1 al 10) — Brecha Competitiva ({top10.rendimiento}%) y Exigencia Defensiva:</strong> Frente a la élite mundial ({top10.total} PJ: {top10.ganados}G - {top10.empatados}E - {top10.perdidos}P; {top10.golesFavor} GF / {top10.golesContra} GC), la posesión desciende al <strong>{top10Stats.posesion.avg ? `${top10Stats.posesion.avg.toFixed(1)}%` : 'N/D'}</strong>
                    {analisisDinamico.brechaPosesionTop10 ? ` (${analisisDinamico.brechaPosesionTop10} puntos porcentuales menos que ante rivales >20)` : ''}, con <strong>{top10Stats.pases.avg ? Math.round(top10Stats.pases.avg) : 'N/D'} pases/PJ</strong> ({top10Stats.precisionPases.avg ? `${top10Stats.precisionPases.avg.toFixed(1)}%` : 'N/D'} precisión) y <strong>{top10Stats.remates.avg ? top10Stats.remates.avg.toFixed(1) : 'N/D'} remates/PJ</strong> ({top10Stats.rematesArco.avg ? top10Stats.rematesArco.avg.toFixed(1) : 'N/D'} al arco). El mayor desgaste sin balón se refleja en el incremento de faltas (<strong>{top10Stats.faltas.avg ? top10Stats.faltas.avg.toFixed(1) : 'N/D'}/PJ</strong>) y amonestaciones (<strong>{top10Stats.amarillas.sum ?? 0} amarillas</strong> y <strong>{top10Stats.rojas.sum ?? 0} rojas</strong>).
                  </li>
                </ul>
              </div>

              <div className="bg-indigo-50/60 p-4 md:p-5 rounded-lg border border-indigo-200">
                <h3 className="font-bold text-brand-light text-base md:text-lg mb-3">
                  3. Comparativa Intercontinental por Confederaciones (Resultados y Estadísticas)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {confederacionesStats.map(c => (
                    <div key={c.nombre} className="bg-white p-3.5 rounded-lg border border-indigo-100 shadow-sm flex flex-col justify-between">
                      <div className="flex justify-between items-start border-b border-gray-100 pb-2">
                        <div>
                          <span className="font-bold text-gray-800 text-base">{c.nombre}</span>
                          <span className="text-xs text-gray-500 block">
                            {c.total} PJ ({c.ganados}G - {c.empatados}E - {c.perdidos}P) · Goles: {c.golesFavor}:{c.golesContra}
                          </span>
                        </div>
                        <span className="font-bold text-brand-dark text-lg">{c.rendimiento}%</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1 pt-2 text-center text-[11px]">
                        <div className="bg-slate-50 p-1.5 rounded">
                          <span className="text-gray-400 block">Posesión</span>
                          <strong className="text-brand-light">
                            {c.stats.posesion.avg ? `${c.stats.posesion.avg.toFixed(1)}%` : '—'}
                          </strong>
                        </div>
                        <div className="bg-slate-50 p-1.5 rounded">
                          <span className="text-gray-400 block">Prec. Pases</span>
                          <strong className="text-green-700">
                            {c.stats.precisionPases.avg ? `${c.stats.precisionPases.avg.toFixed(1)}%` : '—'}
                          </strong>
                        </div>
                        <div className="bg-slate-50 p-1.5 rounded">
                          <span className="text-gray-400 block">Rem / Arco</span>
                          <strong className="text-gray-800">
                            {c.stats.remates.avg ? `${c.stats.remates.avg.toFixed(1)} / ${c.stats.rematesArco.avg.toFixed(1)}` : '—'}
                          </strong>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-red-50 p-4 md:p-5 rounded-lg border border-red-200 space-y-2">
                <h3 className="font-bold text-red-800 text-base md:text-lg">
                  4. Conclusiones Estratégicas para el Cuerpo Técnico
                </h3>
                <p className="text-gray-800">
                  • <strong>Brecha de Rendimiento y Tenencia:</strong> Existe una diferencia de <strong>{analisisDinamico.brechaPuntosTop10} puntos porcentuales</strong> de rendimiento entre enfrentar selecciones fuera del Top 20 (<strong>{fueraTop20.rendimiento}%</strong>) y rivales del Top 10 (<strong>{top10.rendimiento}%</strong>). Los datos estadísticos confirman que cuando Colombia supera el 50% de posesión y mantiene una precisión de pase superior al 78%, su probabilidad de victoria se incrementa de forma determinante.
                </p>
                {analisisDinamico.conmebolStat && (
                  <p className="text-gray-800">
                    • <strong>Solidez Sudamericana (CONMEBOL):</strong> En el ámbito continental, Colombia registra un <strong>{analisisDinamico.conmebolStat.rendimiento}%</strong> de efectividad ({analisisDinamico.conmebolStat.ganados}G - {analisisDinamico.conmebolStat.empatados}E - {analisisDinamico.conmebolStat.perdidos}P)
                    {analisisDinamico.conmebolStat.stats.precisionPases.avg ? ` respaldado por un ${analisisDinamico.conmebolStat.stats.precisionPases.avg.toFixed(1)}% de precisión en el pase` : ''}, consolidando su jerarquía regional.
                  </p>
                )}
                <p className="text-gray-800">
                  • <strong>Foco de Optimización Táctica:</strong> Para escalar hacia el Top 10 mundial, el plan de trabajo debe priorizar la eficacia en transiciones ofensivas bajo presión alta (elevando el promedio actual de <strong>{top10Stats.rematesArco.avg ? top10Stats.rematesArco.avg.toFixed(1) : 'N/D'} remates al arco/PJ</strong> ante potencias) y el control disciplinario en partidos de alta exigencia física.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 4: CUERPO TÉCNICO (4 INTEGRANTES CON RESEÑA EDITABLE)  */}
        {/* ========================================================== */}
        {activeTab === 'cuerpo_tecnico' && (
          <div className="space-y-6">
            <div className="bg-white p-5 md:p-6 rounded-lg shadow border-t-4 border-brand-dark flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-brand-dark flex items-center space-x-2">
                  <Award size={24} className="text-brand-light" />
                  <span>Cuerpo Técnico — Selección Colombia Femenina Mayores</span>
                </h2>
                <p className="text-xs md:text-sm text-gray-500 mt-1">
                  Estructura técnica, roles metodológicos y reseña profesional de cada integrante.
                </p>
              </div>

              {!editingStaff ? (
                <button
                  type="button"
                  onClick={iniciarEdicionStaff}
                  className="self-start sm:self-center bg-brand-light text-white text-xs font-bold px-4 py-2.5 rounded-lg hover:bg-brand-dark transition flex items-center space-x-2 shadow-sm"
                >
                  <Edit3 size={15} />
                  <span>Editar Reseñas</span>
                </button>
              ) : (
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setEditingStaff(false)}
                    className="bg-gray-200 text-gray-700 text-xs font-bold px-3.5 py-2.5 rounded-lg hover:bg-gray-300 transition flex items-center space-x-1"
                  >
                    <X size={15} />
                    <span>Cancelar</span>
                  </button>
                </div>
              )}
            </div>

            {showStaffPinModal && !isAdmin && (
              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-red-600 max-w-md mx-auto text-center">
                <ShieldAlert className="mx-auto text-red-600 mb-3" size={40} />
                <h3 className="text-lg font-bold text-gray-800">Autenticación Requerida</h3>
                <p className="text-xs text-gray-600 mt-1 mb-4">
                  Ingresa el PIN de administrador para editar las reseñas del Cuerpo Técnico.
                </p>
                <form onSubmit={verificarPin} className="space-y-3">
                  <input
                    type="password"
                    inputMode="numeric"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="PIN (ej. 2026)"
                    className="w-full p-2.5 border rounded text-center text-base tracking-widest focus:ring-2 focus:ring-red-500 outline-none"
                  />
                  {pinError && <p className="text-red-500 text-xs">PIN incorrecto.</p>}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowStaffPinModal(false)}
                      className="w-1/2 bg-gray-200 text-gray-700 font-bold py-2.5 rounded text-sm hover:bg-gray-300"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="w-1/2 bg-red-600 text-white font-bold py-2.5 rounded text-sm hover:bg-red-700"
                    >
                      Desbloquear
                    </button>
                  </div>
                </form>
              </div>
            )}

            {!editingStaff ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                {cuerpoTecnico.map((miembro, idx) => {
                  const initials = miembro.nombre
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map(n => n[0]?.toUpperCase())
                    .join('') || 'CT';
                  return (
                    <div
                      key={miembro.id}
                      className={`bg-white rounded-lg shadow-md overflow-hidden border-t-4 flex flex-col justify-between ${
                        idx === 0 ? 'border-brand-dark' : 'border-brand-light'
                      }`}
                    >
                      <div className="p-5 md:p-6">
                        <div className="flex items-center space-x-4 mb-4">
                          <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0 shadow ${
                            idx === 0 ? 'bg-brand-dark' : 'bg-brand-light'
                          }`}>
                            {initials}
                          </div>
                          <div>
                            <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-50 text-brand-dark border border-blue-200">
                              {miembro.cargo}
                            </span>
                            <h3 className="text-lg md:text-xl font-bold text-gray-900 mt-1">{miembro.nombre}</h3>
                            {miembro.especialidad && (
                              <p className="text-xs text-brand-light font-medium mt-0.5">{miembro.especialidad}</p>
                            )}
                          </div>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                          <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">Breve Reseña</p>
                          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                            {miembro.resena}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <form onSubmit={guardarCuerpoTecnico} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {staffDraft.map((miembro) => (
                    <div key={miembro.id} className="bg-white p-6 rounded-lg shadow-md border-t-4 border-brand-light space-y-3">
                      <div className="flex items-center justify-between border-b pb-2">
                        <span className="text-sm font-bold uppercase tracking-wider text-brand-dark">
                          {miembro.cargo}
                        </span>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700">Nombre Completo *</label>
                        <input
                          required
                          type="text"
                          value={miembro.nombre}
                          onChange={(e) => handleStaffFieldChange(miembro.id, 'nombre', e.target.value)}
                          className="w-full p-2.5 border rounded mt-1 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700">Especialidad / Licencia / Área</label>
                        <input
                          type="text"
                          value={miembro.especialidad}
                          onChange={(e) => handleStaffFieldChange(miembro.id, 'especialidad', e.target.value)}
                          className="w-full p-2.5 border rounded mt-1 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700">Breve Reseña Profesional *</label>
                        <textarea
                          required
                          rows={4}
                          value={miembro.resena}
                          onChange={(e) => handleStaffFieldChange(miembro.id, 'resena', e.target.value)}
                          className="w-full p-2.5 border rounded mt-1 text-sm leading-relaxed"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingStaff}
                    className="bg-brand-dark text-white font-bold px-6 py-3 rounded-lg hover:bg-brand-light transition flex items-center space-x-2 shadow disabled:opacity-50"
                  >
                    <Save size={18} />
                    <span>{savingStaff ? 'Guardando en Firebase...' : 'Guardar Reseñas del Cuerpo Técnico'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ========================================================== */}
        {/* TAB 5: REGISTRAR Y EDITAR DATOS (CAPTURA MÓVIL + EXCEL)    */}
        {/* ========================================================== */}
        {activeTab === 'formulario' && (
          <div className="max-w-3xl mx-auto space-y-6">
            {!isAdmin ? (
              <div className="bg-white p-8 rounded-lg shadow-md text-center border-t-4 border-red-600 max-w-md mx-auto">
                <ShieldAlert className="mx-auto text-red-600 mb-4" size={48} />
                <h2 className="text-xl font-bold mb-2">Acceso Restringido</h2>
                <p className="text-gray-600 mb-6 text-sm">Ingrese el PIN de administrador para registrar o editar partidos y estadísticas.</p>
                <form onSubmit={verificarPin}>
                  <input
                    type="password"
                    inputMode="numeric"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="PIN (ej. 2026)"
                    className="w-full p-3 border rounded mb-4 text-center text-lg tracking-widest focus:ring-2 focus:ring-red-500 outline-none"
                  />
                  {pinError && <p className="text-red-500 text-sm mb-4">PIN incorrecto.</p>}
                  <button type="submit" className="w-full bg-red-600 text-white font-bold py-3 rounded hover:bg-red-700 transition">
                    Desbloquear Acceso
                  </button>
                </form>
              </div>
            ) : (
              <>
                {/* ACCIONES RÁPIDAS MÓVILES: SINCRONIZAR FIREBASE Y EXPORTAR EXCEL */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 flex flex-col justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-sm text-brand-dark flex items-center space-x-2">
                        <CheckCircle2 size={17} className="text-green-600 shrink-0" />
                        <span>Respaldo en Firebase ({partidos.length} PJ)</span>
                      </h3>
                      <p className="text-xs text-gray-600 mt-1">
                        Sube o actualiza los 55 partidos históricos con sus estadísticas en Firestore.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={syncing}
                      onClick={sincronizarHistoricos}
                      className="w-full bg-brand-dark text-white text-xs font-bold px-4 py-2.5 rounded-lg hover:bg-brand-light transition flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      <UploadCloud size={16} />
                      <span>{syncing ? 'Subiendo...' : 'Sincronizar 55 en Firebase'}</span>
                    </button>
                  </div>

                  <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200 flex flex-col justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-sm text-emerald-900 flex items-center space-x-2">
                        <FileSpreadsheet size={17} className="text-emerald-600 shrink-0" />
                        <span>Exportar Informe Excel (.xlsx)</span>
                      </h3>
                      <p className="text-xs text-gray-600 mt-1">
                        Descarga en tu celular o PC el libro completo con Partidos, Rendimiento, Estadísticas y Análisis.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={exportingExcel}
                      onClick={exportarExcelCompleto}
                      className="w-full bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg hover:bg-emerald-800 transition flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      <Download size={16} />
                      <span>{exportingExcel ? 'Generando Excel...' : 'Descargar Excel (.xlsx)'}</span>
                    </button>
                  </div>
                </div>

                {/* FORMULARIO DE NUEVO PARTIDO O EDICIÓN DE PARTIDO EXISTENTE */}
                <form
                  onSubmit={handleSubmit}
                  className={`bg-white p-5 md:p-6 shadow-md rounded-lg space-y-5 border-t-4 ${
                    editingMatch ? 'border-amber-500 ring-2 ring-amber-200' : 'border-brand-dark'
                  }`}
                >
                  <div className="flex flex-wrap justify-between items-center gap-2 border-b pb-3">
                    <div>
                      <h2 className="text-lg md:text-xl font-bold text-brand-dark">
                        {editingMatch
                          ? `Editando Partido: Colombia vs. ${editingMatch.rival} (${editingMatch.fecha})`
                          : `Registrar Nuevo Partido (#${partidos.length + 1})`}
                      </h2>
                      {editingMatch && (
                        <p className="text-xs text-amber-700 mt-0.5">
                          Modifica el marcador, ranking FIFA o estadísticas y pulsa Guardar Cambios.
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      {editingMatch && (
                        <button
                          type="button"
                          onClick={cancelarEdicionPartido}
                          className="text-xs bg-gray-200 text-gray-700 font-bold px-3 py-1.5 rounded hover:bg-gray-300"
                        >
                          Cancelar Edición
                        </button>
                      )}
                      <button type="button" onClick={() => setIsAdmin(false)} className="text-xs text-gray-500 hover:text-red-600">
                        Cerrar Sesión
                      </button>
                    </div>
                  </div>

                  {/* DATOS BÁSICOS Y MARCADOR */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-light mb-3">1. Datos del Encuentro y Resultado</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-sm font-bold text-gray-700">Selección Rival *</label>
                        <input
                          required
                          type="text"
                          placeholder="Ej. Alemania, Argentina, Estados Unidos..."
                          value={formData.rival}
                          onChange={e => setFormData({ ...formData, rival: e.target.value })}
                          className="w-full p-2.5 border rounded-lg mt-1"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700">Ranking FIFA del Rival *</label>
                        <input
                          required
                          type="number"
                          inputMode="numeric"
                          min="1"
                          placeholder="Ej. 12"
                          value={formData.ranking}
                          onChange={e => setFormData({ ...formData, ranking: e.target.value })}
                          className="w-full p-2.5 border rounded-lg mt-1"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700">Confederación *</label>
                        <select
                          required
                          value={formData.confederacion}
                          onChange={e => setFormData({ ...formData, confederacion: e.target.value })}
                          className="w-full p-2.5 border rounded-lg mt-1 bg-white"
                        >
                          <option value="Conmebol">Conmebol</option>
                          <option value="Concacaf">Concacaf</option>
                          <option value="UEFA">UEFA</option>
                          <option value="AFC">AFC</option>
                          <option value="OFC">OFC</option>
                          <option value="CAF">CAF</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700">Goles Colombia *</label>
                        <input
                          required
                          type="number"
                          inputMode="numeric"
                          min="0"
                          value={formData.golesCol}
                          onChange={e => setFormData({ ...formData, golesCol: e.target.value })}
                          className="w-full p-2.5 border rounded-lg mt-1"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700">Goles Rival *</label>
                        <input
                          required
                          type="number"
                          inputMode="numeric"
                          min="0"
                          value={formData.golesRiv}
                          onChange={e => setFormData({ ...formData, golesRiv: e.target.value })}
                          className="w-full p-2.5 border rounded-lg mt-1"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700">Fecha del Partido *</label>
                        <input
                          required
                          type="date"
                          value={formData.fecha}
                          onChange={e => setFormData({ ...formData, fecha: e.target.value })}
                          className="w-full p-2.5 border rounded-lg mt-1"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700">Tipo de Torneo o Partido *</label>
                        <select
                          required
                          value={formData.tipo}
                          onChange={e => setFormData({ ...formData, tipo: e.target.value })}
                          className="w-full p-2.5 border rounded-lg mt-1 bg-white"
                        >
                          {tiposTorneoCatalogo.map(t => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* ESTADÍSTICAS DEL PARTIDO (OPCIONAL) */}
                  <div className="border-t pt-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-light mb-3">
                      2. Estadísticas de Juego de Colombia (Opcional)
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-gray-700">Remates</label>
                        <input
                          type="number"
                          inputMode="numeric"
                          min="0"
                          placeholder="Ej. 14"
                          value={formData.remates}
                          onChange={e => setFormData({ ...formData, remates: e.target.value })}
                          className="w-full p-2 border rounded-lg mt-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700">Rem. al Arco</label>
                        <input
                          type="number"
                          inputMode="numeric"
                          min="0"
                          placeholder="Ej. 6"
                          value={formData.rematesArco}
                          onChange={e => setFormData({ ...formData, rematesArco: e.target.value })}
                          className="w-full p-2 border rounded-lg mt-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700">Posesión (%)</label>
                        <input
                          type="number"
                          inputMode="decimal"
                          step="0.1"
                          min="0"
                          max="100"
                          placeholder="Ej. 58.5"
                          value={formData.posesion}
                          onChange={e => setFormData({ ...formData, posesion: e.target.value })}
                          className="w-full p-2 border rounded-lg mt-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700">Pases Totales</label>
                        <input
                          type="number"
                          inputMode="numeric"
                          min="0"
                          placeholder="Ej. 420"
                          value={formData.pases}
                          onChange={e => setFormData({ ...formData, pases: e.target.value })}
                          className="w-full p-2 border rounded-lg mt-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700">Prec. Pases (%)</label>
                        <input
                          type="number"
                          inputMode="decimal"
                          step="0.1"
                          min="0"
                          max="100"
                          placeholder="Ej. 81.2"
                          value={formData.precisionPases}
                          onChange={e => setFormData({ ...formData, precisionPases: e.target.value })}
                          className="w-full p-2 border rounded-lg mt-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700">Faltas</label>
                        <input
                          type="number"
                          inputMode="numeric"
                          min="0"
                          placeholder="Ej. 12"
                          value={formData.faltas}
                          onChange={e => setFormData({ ...formData, faltas: e.target.value })}
                          className="w-full p-2 border rounded-lg mt-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700">Amarillas</label>
                        <input
                          type="number"
                          inputMode="numeric"
                          min="0"
                          placeholder="Ej. 2"
                          value={formData.amarillas}
                          onChange={e => setFormData({ ...formData, amarillas: e.target.value })}
                          className="w-full p-2 border rounded-lg mt-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700">Rojas</label>
                        <input
                          type="number"
                          inputMode="numeric"
                          min="0"
                          placeholder="Ej. 0"
                          value={formData.rojas}
                          onChange={e => setFormData({ ...formData, rojas: e.target.value })}
                          className="w-full p-2 border rounded-lg mt-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700">T. Esquina</label>
                        <input
                          type="number"
                          inputMode="numeric"
                          min="0"
                          placeholder="Ej. 5"
                          value={formData.tirosEsquina}
                          onChange={e => setFormData({ ...formData, tirosEsquina: e.target.value })}
                          className="w-full p-2 border rounded-lg mt-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700">Fuera Lugar</label>
                        <input
                          type="number"
                          inputMode="numeric"
                          min="0"
                          placeholder="Ej. 2"
                          value={formData.fueraLugar}
                          onChange={e => setFormData({ ...formData, fueraLugar: e.target.value })}
                          className="w-full p-2 border rounded-lg mt-1 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className={`w-full text-white font-bold py-3 mt-2 rounded-lg transition ${
                      editingMatch ? 'bg-amber-600 hover:bg-amber-700' : 'bg-brand-light hover:bg-brand-dark'
                    }`}
                  >
                    {editingMatch ? 'Guardar Cambios del Partido' : 'Guardar Resultado y Estadísticas'}
                  </button>
                </form>

                {/* HISTORIAL COMPLETO PARA EDITAR O ELIMINAR CUALQUIER PARTIDO DESDE EL CELULAR */}
                <div className="bg-white p-5 shadow rounded-lg space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b pb-3">
                    <div>
                      <h3 className="font-bold text-gray-800">
                        Historial de Partidos ({partidosFiltradosAdmin.length} de {partidos.length})
                      </h3>
                      <p className="text-xs text-gray-500">
                        Toca <strong>Editar</strong> en cualquier encuentro para completar o corregir sus estadísticas.
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-lg self-start">
                      <button
                        type="button"
                        onClick={() => setMatchFilter('todos')}
                        className={`px-2.5 py-1 rounded text-xs font-bold ${matchFilter === 'todos' ? 'bg-brand-dark text-white' : 'text-gray-600'}`}
                      >
                        Todos ({partidos.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setMatchFilter('nuevos')}
                        className={`px-2.5 py-1 rounded text-xs font-bold ${matchFilter === 'nuevos' ? 'bg-brand-dark text-white' : 'text-gray-600'}`}
                      >
                        Nuevos ({partidos.filter(p => !p.esHistorico).length})
                      </button>
                    </div>
                  </div>

                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      value={matchSearch}
                      onChange={(e) => setMatchSearch(e.target.value)}
                      placeholder="Buscar por rival, fecha o competencia..."
                      className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm"
                    />
                  </div>

                  <div className="divide-y max-h-96 overflow-y-auto text-sm">
                    {partidosFiltradosAdmin.map(p => (
                      <div key={p.id} className="py-3 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-gray-800 truncate">
                              Colombia {p.golesCol} - {p.golesRiv} {p.rival}
                            </span>
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                              p.resultado === 'Ganado'
                                ? 'bg-green-100 text-green-700'
                                : p.resultado === 'Empatado'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-red-100 text-red-700'
                            }`}>
                              {p.resultado}
                            </span>
                          </div>
                          <span className="text-xs text-gray-500 block mt-0.5">
                            {p.fecha} · {p.tipo} · {p.confederacion} (#{p.ranking})
                            {p.pases ? ` · ${p.pases} pases` : ''}
                            {p.posesion ? ` · ${p.posesion}% pos.` : ''}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => iniciarEdicionPartido(p)}
                            className="bg-blue-50 text-brand-dark hover:bg-blue-100 px-2.5 py-1.5 rounded text-xs font-bold flex items-center gap-1"
                            title="Editar partido"
                          >
                            <Edit3 size={14} />
                            <span>Editar</span>
                          </button>
                          {!p.esHistorico && (
                            <button
                              type="button"
                              onClick={() => eliminarPartido(p.id)}
                              className="text-red-500 hover:bg-red-50 p-1.5 rounded"
                              title="Eliminar partido"
                            >
                              <Trash2 size={15} />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
