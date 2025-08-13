# Design Document

## Overview

Este documento define el diseño completo para modernizar la interfaz de usuario de la aplicación de tienda online. El objetivo es transformar la UI actual en una experiencia moderna, elegante y profesional utilizando las mejores prácticas de diseño contemporáneo, manteniendo toda la funcionalidad existente intacta.

La modernización se enfocará en:
- Sistema de diseño cohesivo con paleta de colores moderna
- Componentes visuales mejorados con micro-interacciones
- Animaciones fluidas y transiciones elegantes
- Tipografía mejorada y jerarquía visual clara
- Diseño responsivo optimizado para todos los dispositivos

## Architecture

### Design System Foundation

**Color Palette Moderna:**
- Primary: Gradiente azul-púrpura (#3B82F6 → #8B5CF6)
- Secondary: Gris neutro moderno (#F8FAFC, #E2E8F0, #64748B)
- Accent: Verde esmeralda (#10B981) para acciones positivas
- Warning: Ámbar (#F59E0B) para presupuesto y alertas
- Error: Rojo coral (#EF4444) para acciones destructivas
- Background: Gradiente sutil (#FAFBFC → #F1F5F9)

**Typography Scale:**
- Headings: Inter font family con pesos 600-800
- Body: Inter font family con pesos 400-500
- Monospace: JetBrains Mono para números y códigos

**Spacing System:**
- Base unit: 4px (0.25rem)
- Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80px
- Container max-width: 1200px con padding responsivo

### Component Architecture

**Card System:**
- Base card con border-radius: 16px
- Sombras en capas: shadow-sm, shadow-md, shadow-lg, shadow-xl
- Estados hover con elevación y transformación sutil
- Bordes sutiles con colores de acento

**Button System:**
- Primary: Gradiente con hover effects
- Secondary: Outline con fill en hover
- Destructive: Rojo sólido con hover más oscuro
- Tamaños: sm, md, lg con padding y font-size escalados

**Animation System:**
- Duración base: 200ms para micro-interacciones
- Duración media: 300ms para transiciones de estado
- Duración larga: 500ms para animaciones complejas
- Easing: cubic-bezier(0.4, 0, 0.2, 1) para naturalidad

## Components and Interfaces

### 1. Layout Principal (page.tsx)

**Header Modernizado:**
- Título con gradiente de texto animado
- Subtítulo descriptivo con mejor tipografía
- Breadcrumb navigation sutil
- Background con gradiente y pattern sutil

**Grid Layout Mejorado:**
- CSS Grid responsivo con gap consistente
- Breakpoints: mobile (1 col), tablet (2 col), desktop (3 col)
- Sidebar sticky en desktop para carrito y optimizador

### 2. ProductList Component

**Product Cards Rediseñadas:**
```jsx
// Estructura visual mejorada
- Header con imagen placeholder moderna y gradiente overlay
- Badge de "Nuevo" o "Popular" con animación
- Título con tipografía mejorada
- Descripción truncada con "Ver más" expandible
- Precio destacado con formato mejorado
- Botón CTA con gradiente y micro-animaciones
- Hover effects con elevación y transformación
```

**Estados Visuales:**
- Loading: Skeleton loaders animados
- Empty: Ilustración SVG con mensaje amigable
- Error: Alert component con retry action

**Animaciones:**
- Entrada: `animate-in fade-in slide-in-from-bottom-4 duration-300`
- Hover: `hover:scale-105 hover:shadow-xl transition-all duration-200`
- Click: `active:scale-95 transition-transform duration-100`

### 3. Cart Component

**Diseño Mejorado:**
```jsx
// Header del carrito
- Icono animado con contador de items
- Título con badge de cantidad
- Estado expandible/colapsable

// Lista de items
- Cards individuales para cada producto
- Imagen thumbnail circular
- Información organizada en grid
- Controles de cantidad con botones +/-
- Precio individual y total destacados

// Footer del carrito
- Total prominente con tipografía grande
- Botones de acción con jerarquía visual clara
- Animación de "vaciar carrito" con confirmación
```

**Estados Especiales:**
- Vacío: Ilustración SVG animada con call-to-action
- Cargando: Shimmer effect en items
- Actualización: Micro-animación en totales

### 4. BudgetOptimizer Component

**Interfaz Rediseñada:**
```jsx
// Control de presupuesto
- Slider moderno con track gradiente
- Valor actual en badge flotante
- Indicadores visuales de rango
- Animación suave en cambios de valor

// Resultados optimizados
- Cards de productos con badges de "Optimizado"
- Indicadores visuales de valor/precio ratio
- Resumen financiero con gráficos simples
- Animaciones de entrada escalonadas
```

**Visualización de Datos:**
- Progress bars para mostrar uso del presupuesto
- Badges con colores semánticos para categorías
- Tooltips informativos en hover

### 5. Micro-Interactions y Animations

**Button Interactions:**
```css
/* Botón primario con gradiente animado */
.btn-primary {
  background: linear-gradient(135deg, #3B82F6, #8B5CF6);
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
  background: linear-gradient(135deg, #2563EB, #7C3AED);
}

.btn-primary:active {
  transform: translateY(0);
  transition-duration: 0.1s;
}
```

**Card Hover Effects:**
```css
.product-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.product-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}
```

**Loading States:**
```jsx
// Skeleton loader animado
<div className="animate-pulse">
  <div className="h-48 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg"></div>
  <div className="space-y-3 mt-4">
    <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded"></div>
    <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded w-3/4"></div>
  </div>
</div>
```

## Data Models

### Theme Configuration
```typescript
interface ThemeConfig {
  colors: {
    primary: {
      50: string;
      500: string;
      600: string;
      700: string;
    };
    secondary: {
      50: string;
      100: string;
      500: string;
      600: string;
    };
    accent: {
      500: string;
      600: string;
    };
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  borderRadius: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}
```

### Animation Configuration
```typescript
interface AnimationConfig {
  duration: {
    fast: string;
    normal: string;
    slow: string;
  };
  easing: {
    default: string;
    bounce: string;
    elastic: string;
  };
  keyframes: {
    fadeIn: string;
    slideUp: string;
    scaleIn: string;
    shimmer: string;
  };
}
```

## Error Handling

### Visual Error States

**Loading Failures:**
- Skeleton loaders que se transforman en error states
- Retry buttons con iconografía clara
- Mensajes de error amigables y accionables

**Network Errors:**
- Toast notifications no intrusivas
- Indicadores de estado de conexión
- Fallbacks visuales para contenido no disponible

**Validation Errors:**
- Inline validation con animaciones suaves
- Color coding semántico (rojo para errores)
- Tooltips explicativos en hover

## Testing Strategy

### Visual Regression Testing
- Screenshots automatizados de componentes clave
- Comparación pixel-perfect entre versiones
- Testing en múltiples breakpoints y navegadores

### Accessibility Testing
- Contraste de colores WCAG AA compliant
- Navegación por teclado fluida
- Screen reader compatibility
- Focus indicators visibles y consistentes

### Performance Testing
- Métricas de Core Web Vitals
- Bundle size analysis para CSS/JS
- Animation performance profiling
- Mobile performance optimization

### Cross-Browser Testing
- Chrome, Firefox, Safari, Edge
- iOS Safari y Chrome Mobile
- Fallbacks para navegadores legacy

## Implementation Notes

### CSS Architecture
```scss
// Estructura de archivos CSS
src/styles/
├── globals.css          // Variables globales y reset
├── components/          // Estilos por componente
│   ├── buttons.css
│   ├── cards.css
│   ├── forms.css
│   └── animations.css
└── utilities/           // Utilidades personalizadas
    ├── gradients.css
    ├── shadows.css
    └── transitions.css
```

### Tailwind Configuration
```javascript
// tailwind.config.js extensiones
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      }
    }
  }
}
```

### Performance Optimizations
- CSS-in-JS evitado en favor de Tailwind utilities
- Animaciones usando transform y opacity para mejor performance
- Lazy loading para imágenes y componentes pesados
- Debounced inputs para búsquedas y filtros
- Memoización de componentes costosos

### Responsive Design Strategy
```css
/* Mobile-first approach */
.component {
  /* Mobile styles (default) */
  @apply p-4 text-sm;
  
  /* Tablet */
  @screen md {
    @apply p-6 text-base;
  }
  
  /* Desktop */
  @screen lg {
    @apply p-8 text-lg;
  }
  
  /* Large desktop */
  @screen xl {
    @apply p-10 text-xl;
  }
}
```

Este diseño asegura una transformación completa de la UI manteniendo toda la funcionalidad existente, con un enfoque en la experiencia del usuario moderna y accesible.