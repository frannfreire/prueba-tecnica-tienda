# Prueba Técnica: API y Carrito de Compras

Este proyecto es una implementación en progreso de una tienda online básica. Actualmente, se ha trabajado en la estructura inicial y en la interfaz de usuario, incluyendo un optimizador de presupuesto. Las funcionalidades de la API y el carrito de compras están pendientes de implementación.

## Tecnologías Utilizadas

- **Frontend**: Next.js con TypeScript y Tailwind CSS
- **Backend**: API Routes de Next.js

## Características

### API (Pendiente de Implementación)

- `/api/products`: Endpoint para devolver una lista estática de productos.
- `/api/cart`: Endpoint para gestionar el carrito (agregar productos y obtener el contenido).
- El carrito se mantendrá en memoria (no persistirá entre reinicios del servidor).

### Frontend (En Progreso)

- **Lista de productos**: Se ha definido la estructura para mostrar productos.
- **Carrito de compras**: Se ha definido la estructura para la vista del carrito.
- **Optimizador de presupuesto**: Implementado para encontrar la mejor combinación de productos sin exceder un presupuesto máximo. La visualización de los productos seleccionados por esta función está pendiente de integración completa.

## Solución Implementada

### Estructura del Proyecto

```
/src
  /app
    /api
      /products
        route.ts     # Endpoint para obtener productos
      /cart
        route.ts     # Endpoint para gestionar el carrito
    page.tsx         # Página principal
  /components
    ProductList.tsx  # Componente para mostrar productos
    Cart.tsx         # Componente para mostrar el carrito
    BudgetOptimizer.tsx # Componente para optimizar presupuesto
  /types
    index.ts         # Definiciones de tipos
  /utils
    findBestCombination.ts # Algoritmo para encontrar la mejor combinación
```

### Algoritmo de Optimización

Para encontrar la mejor combinación de productos que maximiza el valor total sin exceder el presupuesto, se ha implementado un algoritmo en `src/utils/findBestCombination.ts` basado en programación dinámica (problema de la mochila o "knapsack problem"). La integración y visualización de los resultados de esta función en la interfaz de usuario está pendiente.

## Instrucciones de Instalación y Ejecución

### Requisitos Previos

- Node.js (versión 18 o superior)
- npm o yarn

### Instalación

1. Clonar el repositorio

2. Instalar dependencias:
   ```bash
   npm install
   # o
   yarn install
   ```

### Ejecución

1. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   # o
   yarn dev
   ```

2. Abrir [http://localhost:3000](http://localhost:3000) en el navegador para ver la aplicación.