import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Download, FileText, Mail, MapPin, Languages } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Header from "./Header";
import AsciiBlackHole from "./AsciiBlackHole";
import {
  profile,
  heroFacts,
  capabilities,
  experience,
  education,
  languages,
  thesis,
  publication,
  researchProjects,
  uruboros,
  nexoVitae,
  type Project,
} from "./data";

// Contorno del logo de Uruboros (trazado de public/uruboros-logo.png, coordenadas 0-100).
const URO_PATH =
  "M78.55 54.86 L72.17 54.86 L72.09 54.94 L72.01 55.42 L71.77 55.90 L71.53 56.78 L71.37 57.02 L71.37 57.18 L70.26 59.49 L70.10 59.65 L70.02 59.89 L69.86 60.05 L69.78 60.29 L69.46 60.69 L69.06 61.40 L68.82 61.64 L68.18 62.60 L67.46 63.40 L67.46 63.48 L65.63 65.31 L65.55 65.31 L65.07 65.79 L64.99 65.79 L63.96 66.67 L62.76 67.46 L62.12 67.78 L61.96 67.94 L59.65 69.06 L59.25 69.14 L59.01 69.30 L58.85 69.30 L57.58 69.78 L57.34 69.78 L56.94 69.94 L56.62 69.94 L56.22 70.10 L55.90 70.10 L55.82 70.18 L55.50 70.18 L55.42 70.26 L55.10 70.26 L55.02 70.33 L53.75 70.41 L53.67 70.49 L51.91 70.49 L51.83 70.57 L51.67 70.57 L51.59 70.49 L50.08 70.49 L50.00 70.41 L49.36 70.41 L49.28 70.33 L48.25 70.26 L48.17 70.18 L47.85 70.18 L47.77 70.10 L47.45 70.10 L47.37 70.02 L46.17 69.78 L44.50 69.14 L44.34 69.14 L44.34 69.22 L45.53 70.33 L45.93 70.57 L46.57 71.13 L47.53 71.77 L48.56 72.33 L48.72 72.49 L49.12 72.65 L49.28 72.81 L49.76 73.05 L49.92 73.05 L50.08 73.21 L50.72 73.52 L50.88 73.52 L51.44 73.84 L51.59 73.84 L51.99 74.08 L52.39 74.16 L52.63 74.32 L53.03 74.40 L53.27 74.56 L53.43 74.56 L53.75 74.72 L53.99 74.72 L54.31 74.88 L54.86 74.96 L55.50 75.20 L55.82 75.20 L55.90 75.28 L56.22 75.28 L56.30 75.36 L56.62 75.36 L56.70 75.44 L57.02 75.44 L57.10 75.52 L58.21 75.60 L58.29 75.68 L59.17 75.68 L59.25 75.76 L61.80 75.76 L61.88 75.68 L63.40 75.60 L63.48 75.52 L63.96 75.52 L64.04 75.44 L64.83 75.36 L64.91 75.28 L66.11 75.04 L66.67 74.80 L66.91 74.80 L66.99 74.72 L67.86 74.48 L68.50 74.16 L68.66 74.16 L69.46 73.76 L69.78 73.44 L69.86 73.44 L71.69 71.69 L71.69 71.61 L72.33 70.97 L72.33 70.89 L72.89 70.33 L73.13 69.94 L73.44 69.62 L74.16 68.66 L74.48 68.10 L74.72 67.86 L75.20 66.99 L75.36 66.83 L76.71 64.04 L76.71 63.88 L77.03 63.24 L77.11 62.84 L77.27 62.60 L77.27 62.44 L77.51 61.88 L77.51 61.64 L77.67 61.32 L77.75 60.77 L77.91 60.45 L77.91 60.13 L77.99 60.05 L77.99 59.73 L78.07 59.65 L78.07 59.33 L78.15 59.25 L78.15 58.85 L78.23 58.77 L78.23 58.45 L78.31 58.37 L78.39 57.34 L78.47 57.26 L78.47 56.54 L78.55 56.46Z M64.91 54.55 L64.91 56.46 L64.99 56.54 L66.75 56.54 L66.83 56.46 L66.83 54.63 L66.75 54.55Z M68.82 50.88 L68.82 51.04 L68.74 51.12 L68.82 53.03 L70.89 53.03 L70.89 50.88Z M75.28 50.00 L75.28 52.95 L75.36 53.11 L78.47 53.11 L78.55 53.03 L78.55 49.92 L78.47 49.84 L75.52 49.84Z M30.62 48.41 L30.54 48.80 L30.46 48.88 L30.46 49.12 L30.38 49.20 L30.38 49.44 L30.30 49.52 L30.30 49.76 L30.22 49.84 L30.22 50.08 L30.14 50.16 L30.14 50.48 L30.06 50.56 L30.06 50.88 L29.98 50.96 L29.98 51.28 L29.90 51.36 L29.90 51.67 L29.82 51.75 L29.74 52.79 L29.67 52.87 L29.67 53.43 L29.59 53.51 L29.59 54.31 L29.51 54.39 L29.51 55.42 L29.43 55.50 L29.43 58.21 L29.51 58.29 L29.51 59.41 L29.59 59.49 L29.59 60.13 L29.67 60.21 L29.67 60.77 L29.74 60.85 L29.82 61.72 L29.90 61.80 L29.90 62.12 L29.98 62.20 L29.98 62.60 L30.06 62.68 L30.14 63.32 L30.22 63.40 L30.22 63.64 L30.30 63.72 L30.30 63.96 L30.46 64.35 L30.46 64.67 L30.62 64.99 L30.62 65.23 L30.78 65.55 L30.78 65.79 L30.86 65.87 L31.10 66.75 L31.26 66.99 L31.26 67.15 L31.34 67.22 L31.42 67.62 L31.66 68.02 L31.66 68.18 L32.78 70.49 L32.93 70.65 L33.17 71.21 L33.33 71.37 L33.65 72.01 L34.29 72.97 L34.53 73.21 L34.85 73.76 L35.41 74.40 L35.65 74.80 L36.04 75.20 L36.04 75.28 L37.64 76.95 L37.72 76.95 L39.00 78.15 L39.39 78.39 L39.71 78.71 L40.03 78.87 L40.19 78.87 L40.43 79.03 L40.59 79.03 L41.63 79.43 L41.87 79.43 L42.42 79.67 L42.66 79.67 L42.74 79.74 L42.98 79.74 L43.30 79.90 L43.54 79.90 L43.94 80.06 L44.26 80.06 L44.34 80.14 L44.74 80.14 L44.82 80.22 L45.61 80.30 L45.69 80.38 L46.17 80.38 L46.25 80.46 L46.81 80.46 L46.89 80.54 L48.48 80.62 L48.56 80.70 L52.15 80.70 L52.23 80.62 L53.11 80.62 L53.19 80.54 L53.75 80.54 L53.83 80.46 L54.31 80.46 L54.39 80.38 L55.26 80.30 L55.34 80.22 L55.66 80.22 L55.74 80.14 L56.14 80.14 L56.22 80.06 L56.86 79.98 L56.94 79.90 L57.50 79.82 L57.81 79.67 L58.69 79.51 L58.77 79.43 L60.61 78.87 L60.85 78.71 L61.24 78.63 L61.48 78.47 L61.64 78.47 L61.88 78.31 L62.44 78.15 L62.84 77.91 L63.00 77.91 L63.64 77.59 L64.59 76.95 L63.64 77.03 L63.56 77.11 L63.16 77.11 L63.08 77.19 L62.52 77.19 L62.44 77.27 L61.56 77.27 L61.48 77.35 L59.33 77.35 L59.25 77.27 L58.37 77.27 L58.29 77.19 L56.94 77.11 L56.86 77.03 L56.46 77.03 L56.38 76.95 L55.66 76.87 L55.58 76.79 L54.94 76.71 L54.63 76.56 L54.07 76.48 L53.75 76.32 L53.51 76.32 L53.43 76.24 L52.55 76.00 L51.67 75.60 L51.28 75.52 L50.56 75.12 L50.40 75.12 L49.12 74.48 L48.96 74.32 L48.56 74.16 L48.01 73.76 L47.61 73.60 L46.17 72.65 L44.50 71.29 L44.42 71.29 L43.06 70.02 L42.98 70.02 L41.87 68.90 L41.87 68.82 L41.23 68.18 L41.23 68.10 L40.51 67.30 L39.95 66.99 L39.71 66.75 L38.76 66.11 L37.64 65.07 L37.56 65.07 L37.00 64.51 L37.00 64.43 L36.52 64.04 L36.52 63.96 L35.73 63.16 L35.73 63.08 L34.93 62.20 L33.49 60.13 L32.06 57.26 L32.06 57.10 L31.98 57.02 L31.90 56.62 L31.74 56.38 L31.74 56.14 L31.34 55.10 L31.34 54.86 L31.26 54.78 L31.26 54.47 L31.18 54.39 L31.10 53.75 L31.02 53.67 L31.02 53.35 L30.94 53.27 L30.86 52.31 L30.78 52.23 L30.70 50.16 L30.62 50.08Z M65.39 46.17 L65.31 46.25 L65.31 48.17 L65.39 48.25 L67.22 48.25 L67.30 48.17 L67.30 46.25 L67.22 46.17Z M70.65 45.45 L70.57 45.53 L70.57 48.64 L70.65 48.72 L73.84 48.72 L73.92 48.64 L73.92 45.53 L73.84 45.45Z M75.28 42.50 L75.28 45.53 L75.36 45.61 L78.55 45.61 L78.55 42.42 L75.36 42.42Z M68.58 40.27 L68.50 40.35 L68.50 42.19 L68.58 42.26 L70.33 42.26 L70.41 42.19 L70.41 40.27Z M69.46 30.14 L67.94 31.82 L67.94 31.90 L69.62 33.81 L71.05 35.89 L71.13 36.12 L71.53 36.68 L72.41 38.44 L72.57 39.00 L72.97 39.79 L73.13 40.51 L73.21 40.59 L76.71 40.59 L76.71 40.27 L76.40 39.63 L76.40 39.47 L76.16 39.07 L76.16 38.92 L75.28 37.16 L75.12 37.00 L74.96 36.60 L74.08 35.25 L73.84 35.01 L73.05 33.81 L72.65 33.41 L72.25 32.85 L70.02 30.54Z M48.25 27.11 L48.01 27.11 L47.61 26.95 L47.13 26.95 L47.05 26.87 L46.17 26.87 L46.09 26.79 L44.18 26.79 L44.10 26.87 L42.42 26.95 L42.34 27.03 L41.47 27.11 L41.39 27.19 L41.07 27.19 L40.67 27.35 L40.35 27.35 L40.27 27.43 L39.71 27.51 L39.39 27.67 L38.84 27.75 L38.76 27.83 L37.40 28.23 L37.16 28.39 L36.76 28.47 L36.36 28.71 L35.81 28.87 L33.41 30.06 L33.01 30.38 L32.78 30.46 L31.34 31.42 L30.38 32.14 L29.98 32.54 L29.90 32.54 L29.35 33.09 L29.27 33.09 L27.11 35.25 L27.11 35.33 L26.24 36.28 L25.84 36.92 L25.36 37.48 L24.24 39.15 L24.08 39.55 L23.92 39.71 L23.60 40.43 L23.44 40.59 L23.13 41.23 L23.13 41.39 L22.49 42.66 L22.25 43.46 L21.93 44.10 L21.93 44.26 L21.77 44.58 L21.77 44.82 L21.37 45.85 L21.29 46.41 L21.13 46.73 L21.13 47.05 L21.05 47.13 L21.05 47.37 L20.89 47.77 L20.89 48.17 L20.81 48.25 L20.73 49.04 L20.65 49.12 L20.57 50.56 L20.49 50.64 L20.49 53.99 L20.57 54.07 L20.57 55.02 L20.65 55.10 L20.65 55.74 L20.73 55.82 L20.81 56.86 L20.89 56.94 L20.89 57.26 L20.97 57.34 L20.97 57.66 L21.05 57.74 L21.05 58.05 L21.13 58.13 L21.37 59.33 L21.53 59.65 L21.53 59.89 L21.61 59.97 L21.93 61.08 L22.09 61.32 L22.09 61.48 L22.25 61.72 L22.25 61.88 L22.41 62.12 L22.57 62.68 L23.13 63.72 L23.13 63.88 L23.60 64.83 L23.76 64.99 L24.00 65.55 L24.16 65.71 L24.40 66.27 L24.72 66.67 L24.80 66.91 L25.44 67.86 L25.68 68.10 L25.84 68.42 L27.19 70.02 L27.19 70.10 L27.83 70.73 L27.83 70.81 L29.98 72.97 L30.06 72.97 L31.18 74.00 L32.46 74.96 L33.41 75.60 L33.65 75.68 L34.29 76.16 L34.69 76.32 L34.85 76.48 L35.01 76.48 L33.57 74.80 L32.93 73.84 L32.70 73.60 L32.46 73.13 L32.22 72.89 L30.94 70.49 L30.94 70.33 L30.70 69.94 L30.70 69.78 L30.54 69.54 L30.54 69.38 L30.30 68.98 L30.06 68.18 L29.90 67.94 L29.90 67.78 L29.43 66.51 L29.43 66.27 L29.27 65.95 L29.19 65.39 L29.03 65.07 L29.03 64.83 L28.87 64.51 L28.87 64.19 L28.71 63.80 L28.71 63.48 L28.63 63.40 L28.63 63.08 L28.55 63.00 L28.55 62.68 L28.47 62.60 L28.47 62.28 L28.39 62.20 L28.39 61.80 L28.31 61.72 L28.31 61.40 L28.23 61.32 L28.15 60.13 L28.07 60.05 L28.07 59.01 L27.99 58.93 L27.99 55.66 L28.07 55.58 L28.07 54.70 L28.15 54.63 L28.15 54.07 L28.23 53.99 L28.23 53.43 L28.31 53.35 L28.39 52.47 L28.47 52.39 L28.47 52.07 L28.55 51.99 L28.55 51.67 L28.63 51.59 L28.63 51.28 L28.71 51.20 L28.71 50.88 L28.79 50.80 L29.03 49.60 L29.19 49.28 L29.19 49.04 L29.43 48.41 L29.43 48.17 L29.51 48.09 L29.82 46.97 L29.98 46.73 L30.14 46.09 L30.54 45.30 L30.70 44.74 L31.18 43.86 L31.18 43.70 L31.66 42.82 L31.74 42.42 L31.90 42.19 L31.90 42.03 L32.06 41.79 L32.22 41.23 L32.46 40.83 L32.46 40.67 L33.57 38.44 L33.73 38.28 L34.13 37.48 L35.09 36.04 L35.96 35.01 L35.96 34.93 L38.44 32.38 L38.52 32.38 L39.63 31.42 L40.59 30.78 L41.39 30.38 L41.55 30.22 L43.14 29.43 L43.70 29.27 L44.26 28.95 L44.42 28.95 L45.30 28.55 L47.37 27.91 L47.61 27.75 L47.77 27.75 L48.64 27.35 L48.64 27.27Z M68.66 25.84 L68.34 25.44 L66.83 24.72 L66.67 24.56 L65.95 24.24 L65.15 23.68 L64.91 23.60 L63.96 22.81 L63.88 22.81 L63.08 22.01 L63.00 22.01 L62.20 21.29 L59.97 19.70 L59.73 19.62 L58.77 18.98 L56.86 18.02 L56.70 18.02 L56.46 17.86 L56.30 17.86 L56.22 17.78 L56.06 17.78 L55.98 17.70 L55.34 17.54 L55.10 17.38 L54.63 17.30 L54.07 17.07 L53.83 17.07 L53.75 16.99 L53.51 16.99 L53.19 16.83 L52.87 16.83 L52.47 16.67 L51.36 16.51 L51.28 16.43 L50.32 16.35 L50.24 16.27 L49.68 16.27 L49.60 16.19 L48.64 16.19 L48.56 16.11 L45.53 16.11 L45.45 16.19 L44.58 16.19 L44.50 16.27 L43.94 16.27 L43.86 16.35 L43.38 16.35 L43.30 16.43 L42.90 16.43 L42.82 16.51 L42.50 16.51 L42.42 16.59 L42.03 16.59 L41.95 16.67 L41.31 16.75 L41.23 16.83 L40.99 16.83 L40.91 16.91 L40.67 16.91 L40.59 16.99 L40.35 16.99 L40.27 17.07 L40.03 17.07 L39.95 17.15 L39.71 17.15 L39.39 17.30 L39.15 17.30 L38.84 17.46 L38.36 17.54 L38.28 17.62 L38.76 17.62 L38.84 17.70 L39.71 17.70 L39.79 17.78 L40.91 17.86 L40.99 17.94 L41.39 17.94 L41.47 18.02 L41.79 18.02 L42.19 18.18 L42.50 18.18 L42.58 18.26 L43.14 18.34 L43.22 18.42 L43.38 18.42 L43.70 18.58 L43.94 18.58 L44.02 18.66 L44.66 18.82 L44.90 18.98 L45.30 19.06 L46.17 19.54 L46.01 19.70 L45.30 19.70 L45.22 19.78 L43.94 19.86 L43.86 19.94 L42.98 20.02 L42.90 20.10 L42.58 20.10 L42.50 20.18 L42.19 20.18 L42.11 20.26 L41.87 20.26 L41.47 20.41 L40.83 20.49 L40.51 20.65 L40.27 20.65 L40.19 20.73 L38.36 21.29 L38.12 21.45 L37.72 21.53 L37.48 21.69 L37.32 21.69 L37.08 21.85 L36.52 22.01 L35.09 22.73 L34.93 22.89 L34.05 23.29 L33.65 23.60 L33.41 23.68 L33.01 24.00 L32.78 24.08 L31.58 24.88 L30.30 25.84 L29.90 26.24 L29.82 26.24 L27.43 28.47 L27.43 28.55 L26.56 29.43 L26.56 29.51 L25.76 30.38 L25.04 31.34 L24.88 31.66 L24.64 31.90 L23.05 34.37 L21.85 36.76 L21.85 36.92 L21.61 37.32 L21.61 37.48 L21.45 37.72 L21.45 37.88 L21.29 38.12 L21.29 38.28 L20.81 39.31 L20.81 39.47 L20.57 40.03 L20.57 40.27 L20.41 40.59 L20.41 40.83 L20.33 40.91 L20.33 41.15 L20.26 41.23 L20.02 42.42 L19.94 42.50 L19.94 42.90 L19.86 42.98 L19.78 43.78 L19.70 43.86 L19.70 44.26 L19.62 44.34 L19.62 44.82 L19.54 44.90 L19.54 45.45 L19.46 45.53 L19.38 47.13 L19.46 47.21 L19.62 46.41 L19.70 46.33 L19.70 46.09 L19.94 45.45 L19.94 45.22 L20.18 44.66 L20.18 44.42 L20.26 44.34 L20.73 42.74 L21.13 41.95 L21.13 41.79 L21.53 41.07 L21.53 40.91 L22.09 39.79 L22.25 39.63 L22.57 38.92 L22.97 38.36 L23.13 37.96 L23.76 37.00 L24.00 36.76 L24.32 36.20 L25.20 35.17 L25.20 35.09 L26.40 33.81 L26.40 33.73 L27.75 32.38 L27.83 32.38 L28.63 31.58 L28.71 31.58 L29.82 30.62 L30.78 29.98 L31.02 29.74 L31.74 29.35 L32.14 29.03 L32.38 28.95 L32.54 28.79 L35.65 27.19 L35.81 27.19 L36.20 26.95 L37.08 26.71 L37.32 26.56 L37.48 26.56 L38.52 26.16 L39.07 26.08 L39.39 25.92 L39.63 25.92 L39.71 25.84 L39.95 25.84 L40.35 25.68 L40.67 25.68 L40.75 25.60 L41.15 25.60 L41.23 25.52 L41.63 25.52 L41.71 25.44 L42.11 25.44 L42.19 25.36 L42.74 25.36 L42.82 25.28 L43.62 25.28 L43.70 25.20 L47.05 25.20 L47.13 25.28 L47.85 25.28 L47.93 25.36 L48.41 25.36 L48.48 25.44 L49.36 25.52 L49.44 25.60 L49.76 25.60 L49.84 25.68 L50.32 25.76 L51.20 26.95 L52.31 28.07 L53.91 29.27 L55.34 30.06 L55.50 30.06 L55.90 30.30 L56.06 30.30 L56.70 30.62 L56.86 30.62 L57.18 30.78 L57.42 30.78 L57.74 30.94 L57.97 30.94 L58.29 31.10 L58.85 31.18 L58.93 31.26 L59.25 31.26 L59.33 31.34 L59.65 31.34 L59.73 31.42 L60.05 31.42 L60.13 31.50 L60.53 31.50 L60.61 31.58 L61.00 31.58 L61.08 31.66 L61.48 31.66 L61.56 31.74 L61.88 31.74 L61.96 31.82 L62.36 31.82 L62.44 31.90 L62.76 31.90 L62.84 31.98 L63.08 31.98 L63.16 32.06 L63.40 32.06 L63.48 32.14 L63.72 32.14 L64.11 32.30 L64.43 32.30 L64.91 31.98 L65.55 31.34 L65.55 31.26 L64.43 30.70 L62.04 28.87 L61.72 28.71 L60.61 27.83 L60.05 27.51 L59.65 27.11 L59.73 27.03 L59.89 27.03 L59.97 27.11 L60.45 27.11 L60.53 27.19 L61.24 27.27 L61.32 27.35 L62.52 27.59 L62.84 27.75 L63.08 27.75 L63.64 27.99 L63.88 27.99 L64.75 28.39 L64.91 28.39 L65.47 28.71 L65.63 28.71 L66.11 28.95 L66.35 29.19 L66.43 29.67 L66.51 29.74 L66.51 30.06 L66.59 30.22 L66.67 30.22 L67.70 29.19 L68.10 28.63 L68.42 27.99 L68.58 27.19 L68.66 27.11 L68.66 26.63 L68.74 26.56Z M56.30 21.77 L56.38 21.69 L57.02 21.69 L57.10 21.77 L57.42 21.77 L57.50 21.85 L57.74 21.85 L57.81 21.93 L58.69 22.17 L59.73 22.81 L60.61 23.68 L60.61 23.76 L60.37 23.92 L59.73 23.92 L59.65 24.00 L59.49 23.92 L58.93 23.92 L58.85 23.84 L58.37 23.76 L57.81 23.44 L56.54 22.17Z";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* ---------- piezas pequeñas ---------- */

function SectionHead({ n, label, title, intro }: { n: string; label: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <div data-reveal className="max-w-3xl">
      <span className="eyebrow">
        {n} / {label}
      </span>
      <h2 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-tighter text-white md:text-6xl">{title}</h2>
      {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-300">{intro}</p>}
    </div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[11px] text-ink-300">{children}</span>;
}

function Btn({
  href,
  children,
  primary,
  external = true,
  download,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
  external?: boolean;
  download?: boolean;
}) {
  const cls = primary
    ? "inline-flex items-center gap-1.5 rounded-full bg-cycle-500 px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-cycle-400"
    : "inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300";
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(download ? { download: true } : {})}>
      {children}
      {external && !download && <ArrowUpRight size={15} aria-hidden="true" />}
    </a>
  );
}

/* Comparación de brechas sin deformación (valores reportados en la tesis). */
function GapBars() {
  const max = 1.5;
  return (
    <figure className="rounded-2xl border border-white/10 bg-ink-950/60 p-5">
      <figcaption className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">Brecha sin deformación (eV) por método</figcaption>
      <ul className="mt-4 space-y-3">
        {thesis.gaps.map((g) => (
          <li key={g.method} className="grid grid-cols-[4.5rem_1fr_3.5rem] items-center gap-3">
            <span className={`font-mono text-xs ${g.ref ? "text-white" : "text-ink-300"}`}>{g.method}</span>
            <span className="h-2.5 overflow-hidden rounded-full bg-white/5">
              <span
                className={`block h-full rounded-full ${g.ref ? "bg-white" : g.method === "PBE" ? "bg-ink-500" : "bg-cycle-400"}`}
                style={{ width: `${(g.value / max) * 100}%` }}
              />
            </span>
            <span className="text-right font-mono text-xs tabular-nums text-white">{g.value.toFixed(3)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-relaxed text-ink-400">
        G₀W₀ es la referencia. PBE se queda corto a la mitad; los híbridos quedan a 1.4 % y 3.5 %, así que sirven de base para la óptica.
      </p>
    </figure>
  );
}

/* Brecha vs deformación: solo los extremos reportados (la tendencia es casi lineal). */
function GapStrain() {
  const y = (v: number) => 20 + ((1.4 - v) / 0.6) * 115;
  return (
    <figure className="rounded-2xl border border-white/10 bg-ink-950/60 p-5">
      <svg viewBox="0 0 320 170" className="h-auto w-full" role="img" aria-labelledby="gs-title">
        <title id="gs-title">La brecha baja de 1.33 eV a 0.91 eV entre 0 % y 5 % de deformación</title>
        {[0, 1, 2, 3, 4, 5].map((s) => (
          <g key={s}>
            <line x1={40 + s * 52} y1={20} x2={40 + s * 52} y2={135} stroke="rgb(255 255 255 / 0.06)" />
            <text x={40 + s * 52} y={152} textAnchor="middle" className="fill-ink-400 font-mono text-[9px]">
              {s}%
            </text>
          </g>
        ))}
        {[1.4, 1.2, 1.0, 0.8].map((v) => (
          <g key={v}>
            <line x1={34} y1={y(v)} x2={300} y2={y(v)} stroke="rgb(255 255 255 / 0.06)" />
            <text x={28} y={y(v) + 3} textAnchor="end" className="fill-ink-400 font-mono text-[9px]">
              {v.toFixed(1)}
            </text>
          </g>
        ))}
        <line x1={40} y1={y(1.33)} x2={300} y2={y(0.91)} stroke="#34d399" strokeWidth={2} strokeDasharray="5 4" />
        <circle cx={40} cy={y(1.33)} r={4.5} fill="#34d399" />
        <circle cx={300} cy={y(0.91)} r={4.5} fill="#34d399" />
        <text x={50} y={y(1.33) - 8} className="fill-white font-mono text-[10px]">1.33 eV</text>
        <text x={290} y={y(0.91) + 18} textAnchor="end" className="fill-white font-mono text-[10px]">0.91 eV</text>
      </svg>
      <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">Brecha (eV) vs deformación uniaxial · extremos reportados</figcaption>
    </figure>
  );
}

function ResearchCard({ p }: { p: Project }) {
  return (
    <article data-reveal className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] transition-colors hover:border-cycle-500/40">
      <div className="relative overflow-hidden bg-white p-4">
        <Image
          src={p.image.src}
          alt={`Gráfica de ${p.title}`}
          width={p.image.width}
          height={p.image.height}
          sizes="(min-width: 768px) 45vw, 100vw"
          className="mx-auto h-auto max-h-52 w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-5 p-7">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cycle-400">{p.kind}</span>
          <h3 className="glitch-hover mt-3 text-2xl font-semibold tracking-tight text-white">{p.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-300">{p.desc}</p>
        </div>
        <div className="mt-auto flex flex-col gap-5">
          <div className="flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <div>
            <Btn href={p.link}>Ver repositorio</Btn>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---------- página ---------- */

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        {/* ---------- Hero ---------- */}
        <section id="inicio" className="scanlines relative border-b border-white/10">
          <div className="content-width section-pad relative grid min-h-[calc(100dvh-4rem)] grid-rows-[auto_1fr_auto] gap-10 py-8 md:py-12">
            <div className="hero-in flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.15em] text-ink-400" style={d(0)}>
              <span className="flex items-center gap-2">
                <span className="rec-dot h-2 w-2 rounded-full bg-cycle-400" aria-hidden="true" />
                Ingeniero Físico / Data Scientist
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={13} aria-hidden="true" /> {profile.location}
              </span>
            </div>

            <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
              <div>
                <h1 className="hero-in text-[2.6rem] font-semibold leading-[0.95] tracking-tighter text-white sm:text-6xl xl:text-7xl" style={d(100)}>
                  <span className="glitch block">
                    Adonay Benjamín
                    <br />
                    Culebro García
                  </span>
                </h1>
                <p className="hero-in mt-6 font-display text-2xl leading-snug text-ink-200 md:text-3xl" style={d(200)}>
                  Ciencia de datos, programación e IA,{" "}
                  <span className="text-cycle-400">con la física como base.</span>
                </p>
                <p className="hero-in mt-6 max-w-2xl leading-relaxed text-ink-300 md:text-lg" style={d(280)}>
                  Durante más de dos años automaticé simulaciones basadas en cálculos de primeros principios en el Laboratorio Nacional de
                  Supercómputo y medí propiedades ópticas en un laboratorio de elipsometría. De ese trabajo salieron mi tesis y
                  un artículo en <em>2D Materials</em>. Trabajo con Python, SQL y modelos de machine learning.
                </p>
                <p className="hero-in mt-4 max-w-2xl leading-relaxed text-ink-300 md:text-lg" style={d(320)}>
                  Ya sea en un clúster o en un proyecto, cuido lo mismo: datos limpios, resultados validados y código que
                  cualquiera pueda volver a ejecutar.
                </p>
                <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={d(360)}>
                  <a
                    href="#perfil"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-cycle-500 px-6 py-3 font-semibold text-ink-950 transition-colors hover:bg-cycle-400"
                  >
                    Ver perfil
                  </a>
                  <a
                    href={profile.resumeUrl}
                    download
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300"
                  >
                    <Download size={17} aria-hidden="true" /> Descargar CV
                  </a>
                  <div className="flex items-center justify-center gap-1 sm:ml-2">
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-3 text-xl text-ink-300 transition-colors hover:text-white">
                      <FaGithub aria-hidden="true" />
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-3 text-xl text-ink-300 transition-colors hover:text-white">
                      <FaLinkedin aria-hidden="true" />
                    </a>
                    <a href={`mailto:${profile.email}`} aria-label="Correo" className="p-3 text-xl text-ink-300 transition-colors hover:text-white">
                      <Mail size={20} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="hero-in relative mx-auto h-60 w-60 sm:h-72 sm:w-72 lg:h-[22rem] lg:w-[22rem]" style={d(240)}>
                {/* Uróboros del logo en línea: contorno trazado del PNG original, gira alrededor del hueco */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  className="spin-slow absolute"
                  style={{ width: "167%", height: "167%", left: "-30.3%", top: "-32.8%", transformOrigin: "48.1% 49.6%" }}
                >
                  <path d={URO_PATH} fillRule="evenodd" className="fill-cycle-400/10 stroke-cycle-400" strokeWidth={1.4} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                </svg>
                <div className="absolute inset-[22%] overflow-hidden rounded-full border border-white/10 bg-ink-800">
                  <Image
                    src={profile.photo}
                    alt={`Retrato de ${profile.name}`}
                    width={768}
                    height={1088}
                    priority
                    sizes="(min-width: 1024px) 13rem, 10rem"
                    className="h-full w-full object-cover object-top grayscale-[35%]"
                  />
                </div>
              </div>
            </div>

            <dl className="hero-in grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3" style={d(440)}>
              {heroFacts.map((f) => (
                <div key={f.k} className="bg-ink-950 px-5 py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-400">{f.k}</dt>
                  <dd className="mt-1 font-display text-lg text-white">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- 01 Perfil ---------- */}
        <section id="perfil" className="section-pad border-b border-white/10 bg-ink-900 py-24 md:py-32">
          <div className="content-width">
            <SectionHead
              n="01"
              label="Perfil"
              title="Cuatro capacidades, una misma forma de trabajar."
              intro="Cada una viene con algo que se puede revisar. Las herramientas están junto a lo que hice con ellas, no en una lista suelta."
            />
            <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
              {capabilities.map((c, i) => (
                <article key={c.title} data-reveal style={d(i * 80)} className="flex flex-col gap-5 bg-ink-900 p-7 md:p-9">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm text-cycle-400">{c.n}</span>
                    <h3 className="text-2xl font-semibold tracking-tight text-white">{c.title}</h3>
                  </div>
                  <p className="leading-relaxed text-ink-300">{c.desc}</p>
                  <p className="flex gap-2 border-l-2 border-cycle-500 pl-3 text-sm text-ink-100">
                    <span className="sr-only">Evidencia:</span>
                    {c.proof}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {c.tools.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- 02 Experiencia ---------- */}
        <section id="experiencia" className="section-pad border-b border-white/10 py-24 md:py-32">
          <div className="content-width">
            <SectionHead
              n="02"
              label="Experiencia"
              title="Dos laboratorios en paralelo."
              intro="Como asistente de investigación del programa SNI de SECIHTI trabajé al mismo tiempo en cómputo de alto rendimiento y en óptica experimental, de 2024 a 2026."
            />

            <ol className="mt-14 grid gap-6 lg:grid-cols-2">
              {experience.map((job, i) => (
                <li key={job.org} data-reveal style={d(i * 100)} className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.02] p-7 md:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.15em]">
                    <span className="text-cycle-400">{job.period}</span>
                    <span className="text-ink-400">{job.funding}</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold leading-tight text-white">{job.org}</h3>
                  <p className="mt-2 text-ink-200">{job.role}</p>
                  <p className="mt-4 rounded-xl bg-white/[0.03] px-4 py-3 text-sm leading-relaxed text-ink-400">{job.context}</p>
                  <ul className="mt-6 space-y-3">
                    {job.items.map((it) => (
                      <li key={it} className="relative pl-5 leading-relaxed text-ink-300">
                        <span aria-hidden="true" className="absolute left-0 top-2.5 h-1.5 w-1.5 rounded-full bg-cycle-400" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-7">
                    {job.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </li>
              ))}
            </ol>

            <div data-reveal className="mt-6 grid gap-6 md:grid-cols-[1.4fr_1fr]">
              <div className="rounded-3xl border border-white/10 p-7">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-ink-400">Formación · {education.period}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{education.degree}</h3>
                <p className="mt-1 text-cycle-400">{education.school}</p>
                <p className="mt-3 leading-relaxed text-ink-300">{education.desc}</p>
              </div>
              <div className="rounded-3xl border border-white/10 p-7">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-ink-400">
                  <Languages size={14} aria-hidden="true" /> Idiomas
                </p>
                <ul className="mt-4 space-y-3">
                  {languages.map((l) => (
                    <li key={l.name} className="flex items-baseline justify-between gap-4 border-b border-white/5 pb-3 last:border-0 last:pb-0">
                      <span className="text-white">{l.name}</span>
                      <span className="font-mono text-xs text-ink-400">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 03 Tesis ---------- */}
        <section id="tesis" className="section-pad border-b border-white/10 bg-ink-900 py-24 md:py-32">
          <div className="content-width">
            <SectionHead n="03" label="Tesis" title="Estirar un material de cinco capas atómicas." intro={thesis.oneLiner} />

            {/* Ficha */}
            <div data-reveal className="mt-12 flex flex-col gap-6 rounded-3xl border border-white/10 bg-ink-950/50 p-7 md:flex-row md:items-end md:justify-between md:p-9">
              <div className="max-w-3xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cycle-400">
                  {thesis.degree} · {thesis.date}
                </p>
                <h3 className="mt-3 text-2xl font-semibold leading-tight text-white md:text-3xl">{thesis.title}</h3>
                <p className="mt-3 text-sm text-ink-400">
                  {thesis.institution}. Directores: {thesis.advisors.join(" y ")}.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2">
                <a
                  href={thesis.pdf}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cycle-500 px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-cycle-400"
                >
                  <FileText size={16} aria-hidden="true" /> Leer la tesis
                </a>
                <span className="text-center font-mono text-[11px] text-ink-400">{thesis.pdfInfo}</span>
              </div>
            </div>

            {/* Capa 1: el problema */}
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {thesis.layers.map((l, i) => (
                <article key={l.label} data-reveal style={d(i * 80)} className="rounded-3xl border border-white/10 p-7">
                  <span className="font-mono text-xs text-cycle-400">0{i + 1}</span>
                  <h4 className="mt-2 text-xl font-semibold text-white">{l.label}</h4>
                  <p className="mt-3 leading-relaxed text-ink-300">{l.text}</p>
                </article>
              ))}
            </div>

            {/* Capa 2: resultados */}
            <div className="mt-20">
              <h3 data-reveal className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Lo que encontré</h3>
              <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr_1.1fr]">
                <div data-reveal>
                  <GapBars />
                </div>
                <div data-reveal style={d(80)}>
                  <GapStrain />
                </div>
                <dl data-reveal style={d(160)} className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
                  {thesis.results.map((r) => (
                    <div key={r.value} className="bg-ink-900 px-5 py-4">
                      <dt className="font-display text-2xl font-semibold tabular-nums text-cycle-400">{r.value}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink-300">{r.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Capa 3: decisiones */}
            <div className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div data-reveal>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Decisiones que tomé</h3>
                <p className="mt-4 text-2xl font-semibold leading-snug text-white">
                  La parte que más se parece a un trabajo en la industria: decidir dónde gastar el cómputo y dejarlo por escrito.
                </p>
              </div>
              <div className="space-y-4">
                {thesis.decisions.map((x, i) => (
                  <article key={x.title} data-reveal style={d(i * 80)} className="rounded-2xl border border-white/10 p-6">
                    <h4 className="font-semibold text-white">{x.title}</h4>
                    <p className="mt-2 leading-relaxed text-ink-300">{x.text}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* Capa 4: flujo + habilidades */}
            <div data-reveal className="mt-20 grid items-start gap-6 rounded-3xl border border-white/10 bg-ink-950/50 p-5 md:grid-cols-[minmax(0,21rem)_1fr] md:p-8">
              <figure className="overflow-hidden rounded-xl bg-white p-3">
                <Image
                  src={thesis.figure}
                  alt="Diagrama del flujo de cálculo: relajación PBE, deformación, híbridos, G0W0, BSE, calibración LRC y TDDFT"
                  width={744}
                  height={734}
                  sizes="21rem"
                  className="h-auto w-full"
                />
              </figure>
              <div>
                <span className="eyebrow">Lo que se lleva a otros problemas</span>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {thesis.transferable.map((t) => (
                    <li key={t} className="rounded-xl border border-white/10 px-4 py-3 text-ink-200">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Btn href={thesis.repo}>Inputs y scripts</Btn>
                  <Btn href={`https://doi.org/${publication.doi}`}>Artículo derivado</Btn>
                </div>

                <details className="group mt-8 rounded-2xl border border-white/10">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-mono text-xs uppercase tracking-[0.15em] text-ink-300 hover:text-white">
                    Parámetros técnicos, para especialistas
                    <ChevronDown size={16} aria-hidden="true" className="transition-transform group-open:rotate-180" />
                  </summary>
                  <dl className="grid gap-x-6 gap-y-3 border-t border-white/10 px-5 py-5 sm:grid-cols-[10rem_1fr]">
                    {thesis.params.map(([k, v]) => (
                      <div key={k} className="contents">
                        <dt className="font-mono text-xs text-cycle-400">{k}</dt>
                        <dd className="text-sm text-ink-300">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 04 Publicación ---------- */}
        <section id="publicacion" className="section-pad border-b border-white/10 py-24 md:py-32">
          <div className="content-width grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <SectionHead n="04" label="Publicación" title="Revisado por pares." intro={publication.plain} />
            <article data-reveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-7 md:p-10">
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-cycle-500" />
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cycle-400">
                {publication.journal} · {publication.publisher}
              </p>
              <h3 className="mt-4 text-2xl font-semibold leading-tight text-white md:text-3xl">{publication.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-400">
                {publication.authors.map((a, i) => (
                  <span key={a}>
                    {a === publication.self ? <strong className="whitespace-nowrap font-semibold text-white">{a}</strong> : a}
                    {i < publication.authors.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
              <p className="mt-2 font-mono text-xs text-ink-400">
                {publication.citation} · {publication.online}
              </p>

              <div className="mt-8 grid gap-6 sm:grid-cols-[auto_1fr]">
                <div className="flex flex-wrap gap-2 sm:flex-col">
                  {publication.roles.map((r) => (
                    <span key={r} className="rounded-full bg-cycle-500/10 px-3 py-1.5 text-center text-sm font-semibold text-cycle-300">
                      {r}
                    </span>
                  ))}
                </div>
                <p className="leading-relaxed text-ink-200">{publication.contribution}</p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Btn href={`https://doi.org/${publication.doi}`} primary>
                  Leer en IOP
                </Btn>
                <span className="font-mono text-xs text-ink-400">DOI {publication.doi}</span>
              </div>
            </article>
          </div>
        </section>

        {/* ---------- 05 Proyectos ---------- */}
        <section id="proyectos" className="section-pad border-b border-white/10 bg-ink-900 py-24 md:py-32">
          <div className="content-width">
            <SectionHead
              n="05"
              label="Proyectos"
              title="Código que se puede revisar."
              intro="Repositorios públicos de investigación y datos. Al final, mi proyecto personal de desarrollo web."
            />

            <h3 data-reveal className="mt-16 font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Investigación, datos y ML</h3>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {researchProjects.map((p) => (
                <ResearchCard key={p.title} p={p} />
              ))}
            </div>

            <h3 data-reveal className="mt-20 font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Web y producto</h3>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
              {/* Uruboros: tarjeta principal */}
              <article data-reveal className="group scanlines relative flex flex-col justify-between gap-10 overflow-hidden rounded-3xl border border-white/10 bg-ink-950 p-7 transition-colors hover:border-cycle-500/40 md:p-10">
                <Image
                  src="/uruboros-logo.png"
                  alt=""
                  width={480}
                  height={480}
                  sizes="28rem"
                  className="spin-slow pointer-events-none absolute -right-24 -top-24 h-[26rem] w-[26rem] opacity-[0.07] invert"
                />
                <div className="relative">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cycle-400">{uruboros.kind}</span>
                  <h4 className="glitch-hover mt-4 flex items-center gap-4 text-4xl font-semibold tracking-tighter text-white md:text-5xl">
                    <Image src="/uruboros-logo.png" alt="" width={48} height={48} className="h-10 w-10 invert md:h-12 md:w-12" />
                    {uruboros.name}
                  </h4>
                  <p className="mt-5 max-w-xl leading-relaxed text-ink-300">{uruboros.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {uruboros.stack.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <Btn href={uruboros.link} primary>
                    uruboros.vercel.app
                  </Btn>
                </div>
              </article>

              {/* Proyecto de Uruboros */}
              <article data-reveal style={d(100)} className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] transition-colors hover:border-cycle-500/40">
                <div className="bg-[#1b45a7]/15 p-5">
                  <Image
                    src={nexoVitae.image.src}
                    alt="Página de inicio del sitio de Nexo Vitae"
                    width={nexoVitae.image.width}
                    height={nexoVitae.image.height}
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="h-auto w-full rounded-xl border border-white/10 shadow-2xl shadow-black/40 transition-transform duration-500 group-hover:-translate-y-1"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-7">
                  <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cycle-400">
                    <span className="rec-dot h-1.5 w-1.5 rounded-full bg-cycle-400" aria-hidden="true" />
                    {nexoVitae.kind}
                  </span>
                  <h4 className="text-2xl font-semibold text-white">{nexoVitae.title}</h4>
                  <p className="text-[15px] leading-relaxed text-ink-300">{nexoVitae.desc}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    <Btn href={nexoVitae.link}>Ver sitio</Btn>
                    <Btn href={nexoVitae.caseStudy}>Caso de estudio</Btn>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ---------- 06 Contacto ---------- */}
        <section id="contacto" className="section-pad py-24 md:py-32">
          <div className="content-width grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div data-reveal className="scanlines relative flex flex-col justify-between gap-12 overflow-hidden rounded-3xl border border-white/10 bg-ink-900 p-8 md:p-12">
              <div>
                <span className="eyebrow">06 / Contacto</span>
                <h2 className="mt-5 text-4xl font-semibold leading-[1] tracking-tighter text-white md:text-6xl">
                  Construyamos algo <span className="text-cycle-400">que valga la pena medir.</span>
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300">
                  Busco oportunidades en ciencia de datos, desarrollo de software e IA aplicada, donde pueda llevar el rigor de
                  un laboratorio a problemas reales. Escríbeme y te respondo por correo.
                </p>
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-cycle-500 px-4 py-4 text-ink-950 sm:px-5 transition-colors hover:bg-cycle-400 sm:col-span-2"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Mail size={20} aria-hidden="true" className="shrink-0" />
                    <span className="break-all text-[13px] font-semibold sm:text-base">{profile.email}</span>
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" className="hidden shrink-0 transition-transform sm:block group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/15 px-5 py-4 font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300"
                >
                  <FaLinkedin aria-hidden="true" /> LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/15 px-5 py-4 font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300"
                >
                  <FaGithub aria-hidden="true" /> GitHub
                </a>
                <a
                  href={profile.resumeUrl}
                  download
                  className="flex items-center gap-3 rounded-2xl border border-white/15 px-5 py-4 font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300"
                >
                  <Download size={18} aria-hidden="true" /> CV en español
                </a>
                <a
                  href={profile.resumeUrlEn}
                  download
                  hrefLang="en"
                  className="flex items-center gap-3 rounded-2xl border border-white/15 px-5 py-4 font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300"
                >
                  <Download size={18} aria-hidden="true" /> CV in English
                </a>
              </div>

            </div>
            <div data-reveal style={d(120)}>
              <AsciiBlackHole />
            </div>
          </div>
        </section>
      </main>

      <footer className="section-pad border-t border-white/10 py-8">
        <div className="content-width flex flex-col gap-4 font-mono text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {profile.name}</span>
          <div className="flex items-center gap-5">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              LinkedIn
            </a>
            <a href={uruboros.link} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Uruboros
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
