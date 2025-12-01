# Mini CRM - Sistema de Gestión de Relaciones con Clientes

Una aplicación completa de CRM (Customer Relationship Management) construida con Next.js 16, React 19, TypeScript y Tailwind CSS.

## 🚀 Características

### 📇 Gestión de Contactos
- ✅ Añadir, editar y eliminar contactos
- ✅ Campos completos: nombre, email, teléfono, empresa, notas
- ✅ Sistema de etiquetas personalizadas
- ✅ Búsqueda y filtrado por nombre, email, empresa o etiquetas
- ✅ Agrupación por empresa o etiqueta
- ✅ Vista de tarjetas con información detallada

### 💼 Seguimiento de Tratos
- ✅ Crear y gestionar tratos asociados a contactos
- ✅ Campos: título, valor, estado, fecha de cierre esperada
- ✅ Estados: Lead, En Progreso, Ganado, Perdido
- ✅ Pipeline visual con 4 columnas por estado
- ✅ Estadísticas en tiempo real (total tratos, valor total, tasa de éxito)

### 📊 Registro de Actividad
- ✅ Registrar llamadas, emails y reuniones
- ✅ Timeline visual organizado por fecha
- ✅ Asociación con contactos y tratos
- ✅ Filtros por tipo, contacto o trato

### 🏠 Dashboard Completo
- ✅ Resumen general con estadísticas clave
- ✅ Tarjetas de métricas principales
- ✅ Estado de tratos por fase

### 💾 Persistencia de Datos
- ✅ Almacenamiento local con localStorage
- ✅ Datos persistentes entre sesiones

## 🛠️ Tecnologías

- Next.js 16, React 19, TypeScript
- Tailwind CSS 4
- Context API + LocalStorage

## 📦 Instalación

\`\`\`bash
npm install
npm run dev
\`\`\`

La aplicación estará disponible en: http://localhost:3000

## 📝 Uso

- **Contactos**: Añadir, editar, buscar y filtrar contactos
- **Tratos**: Pipeline visual con estados Lead → En Progreso → Ganado/Perdido
- **Actividades**: Registrar llamadas, emails y reuniones
- **Dashboard**: Vista general con métricas clave