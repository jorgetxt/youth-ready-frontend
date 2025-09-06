# Youth Ready Frontend

Frontend para la plataforma de empleo juvenil Youth Ready, desarrollado con React, TypeScript, Vite, Material-UI y Redux Toolkit.

## 🚀 Características

- **Interfaz Moderna y Responsiva** con Material-UI
- **Gestión de Estado** con Redux Toolkit
- **Enrutamiento** con React Router
- **Autenticación JWT** integrada
- **Diseño Adaptativo** para dispositivos móviles y desktop
- **Tema Personalizado** con la identidad visual de Youth Ready
- **Componentes Reutilizables** siguiendo principios de diseño modernos

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático para JavaScript
- **Vite** - Herramienta de construcción rápida
- **Material-UI (MUI)** - Biblioteca de componentes de UI
- **Redux Toolkit** - Gestión de estado de la aplicación
- **React Router** - Enrutamiento de la aplicación
- **Emotion** - CSS-in-JS para estilos

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Auth/           # Componentes de autenticación
│   ├── Layout/         # Componentes de layout principal
│   └── UI/             # Componentes de interfaz general
├── pages/              # Páginas de la aplicación
│   ├── Auth/           # Páginas de autenticación
│   ├── Youth/          # Páginas para jóvenes
│   ├── Company/        # Páginas para empresas
│   ├── Admin/          # Páginas de administración
│   └── Jobs/           # Páginas de empleos
├── store/              # Configuración de Redux
│   └── slices/         # Slices de Redux para cada módulo
├── types/              # Definiciones de tipos TypeScript
├── utils/              # Utilidades y helpers
├── hooks/              # Hooks personalizados
└── assets/             # Recursos estáticos
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Instalación

1. **Clonar el repositorio**

   ```bash
   git clone <repository-url>
   cd youth-ready-frontend
   ```

2. **Instalar dependencias**

   ```bash
   npm install
   ```

3. **Configurar variables de entorno**

   ```bash
   # Crear archivo .env.local (opcional)
   VITE_API_URL=http://localhost:3000
   ```

4. **Ejecutar en modo desarrollo**

   ```bash
   npm run dev
   ```

5. **Construir para producción**
   ```bash
   npm run build
   ```

## 📱 Páginas Principales

### Páginas Públicas

- **HomePage** - Página principal con información de la plataforma
- **LoginPage** - Inicio de sesión para usuarios
- **RegisterPage** - Registro de nuevos usuarios

### Páginas de Jóvenes

- **YouthDashboard** - Panel principal para jóvenes
- **YouthProfilesPage** - Explorar perfiles de otros jóvenes

### Páginas de Empresas

- **CompanyDashboard** - Panel principal para empresas
- **CompanyProfilesPage** - Explorar perfiles de empresas

### Páginas de Administración

- **AdminDashboard** - Panel de administración del sistema

### Páginas de Empleos

- **JobsPage** - Explorar ofertas de empleo disponibles

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter de código

## 🎨 Sistema de Diseño

### Tema Personalizado

- **Colores Primarios**: Azul (#1976d2) para elementos principales
- **Colores Secundarios**: Rosa (#dc004e) para acentos y acciones
- **Tipografía**: Inter como fuente principal para mejor legibilidad
- **Espaciado**: Sistema de espaciado consistente basado en múltiplos de 8px

### Componentes

- **Cards**: Diseño limpio con sombras sutiles y hover effects
- **Botones**: Variantes consistentes con estados hover y disabled
- **Formularios**: Validación en tiempo real con feedback visual
- **Navegación**: Sidebar colapsable y header fijo

## 📊 Gestión de Estado

### Redux Store

- **authSlice**: Manejo de autenticación y sesión de usuario
- **youthSlice**: Gestión de perfiles de jóvenes
- **companiesSlice**: Gestión de perfiles de empresas
- **jobsSlice**: Gestión de ofertas de empleo
- **uiSlice**: Estado de la interfaz (sidebar, notificaciones)

### Características

- **Persistencia**: Token JWT almacenado en localStorage
- **Async Thunks**: Manejo de operaciones asíncronas
- **Optimistic Updates**: Actualizaciones inmediatas de la UI
- **Error Handling**: Manejo centralizado de errores

## 🔐 Autenticación

### Flujo de Autenticación

1. **Registro**: Usuario crea cuenta con email, contraseña y rol
2. **Login**: Usuario inicia sesión con credenciales
3. **JWT Token**: Token almacenado en localStorage
4. **Rutas Protegidas**: Acceso controlado basado en rol y autenticación
5. **Logout**: Limpieza de token y redirección

### Roles de Usuario

- **YOUTH**: Jóvenes buscando empleo
- **COMPANY**: Empresas ofreciendo empleo
- **ADMIN**: Administradores del sistema

## 📱 Responsividad

### Breakpoints

- **xs**: 0px - 599px (móviles)
- **sm**: 600px - 959px (tablets)
- **md**: 960px - 1279px (desktop pequeño)
- **lg**: 1280px - 1919px (desktop)
- **xl**: 1920px+ (desktop grande)

### Características Adaptativas

- **Sidebar**: Colapsable en dispositivos móviles
- **Grid**: Adaptación automática del número de columnas
- **Navegación**: Menú hamburguesa en móviles
- **Tipografía**: Tamaños responsivos según viewport

## 🚀 Despliegue

### Build de Producción

```bash
npm run build
```

### Servidor de Producción

```bash
npm run preview
```

### Despliegue en Servidor

- Copiar archivos de la carpeta `dist/` al servidor web
- Configurar el servidor para servir la aplicación SPA
- Configurar proxy para las llamadas a la API

## 🔧 Configuración de Desarrollo

### Proxy de API

El proyecto incluye configuración de proxy para desarrollo:

```typescript
// vite.config.ts
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ''),
    },
  },
}
```

### Variables de Entorno

```bash
# .env.local
VITE_API_URL=http://localhost:3000
VITE_APP_TITLE=Youth Ready
```

## 📚 Documentación Adicional

- **Material-UI**: [mui.com](https://mui.com/)
- **Redux Toolkit**: [redux-toolkit.js.org](https://redux-toolkit.js.org/)
- **React Router**: [reactrouter.com](https://reactrouter.com/)
- **Vite**: [vitejs.dev](https://vitejs.dev/)

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Para soporte técnico o preguntas sobre el proyecto:

- Crear un issue en el repositorio
- Contactar al equipo de desarrollo
- Revisar la documentación de la API

---

**Youth Ready** - Conectando talento juvenil con oportunidades laborales 🚀
