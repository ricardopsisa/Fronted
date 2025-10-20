# MiniKanban

Una aplicación moderna de gestión de tareas estilo Kanban construida con Angular. Esta aplicación del lado del cliente permite crear, ver, actualizar y eliminar tareas en una interfaz de tablero intuitiva. Se conecta a un backend API REST para persistir los datos de las tareas.

## Características

- **Gestión de Tareas**: Crear, editar, actualizar estado y eliminar tareas
- **Tablero Kanban**: Organización visual de tareas con funcionalidad de arrastrar y soltar
- **Diseño Responsivo**: Funciona perfectamente en dispositivos de escritorio y móviles
- **Actualizaciones en Tiempo Real**: Sincronización automática con el backend API
- **UI Moderna**: Construida con Bootstrap e íconos de Material para una experiencia de usuario limpia

## Requisitos Previos

- **Node.js** v18 o superior
- **npm** (viene con Node.js)
- **Backend API**: Asegúrate de que el servidor API de MiniKanban esté ejecutándose (ver `../api-MiniKanban/README.md` para instrucciones de configuración)

## Servidor de Desarrollo

Para iniciar un servidor de desarrollo local, ejecuta:

```bash
ng serve
```

Una vez que el servidor esté ejecutándose, abre tu navegador y navega a `http://localhost:4200/`. La aplicación se recargará automáticamente cada vez que modifiques cualquiera de los archivos fuente.

## Construcción

Para construir el proyecto ejecuta:

```bash
ng build
```

Esto compilará tu proyecto y almacenará los artefactos de construcción en el directorio `dist/`. Por defecto, la construcción de producción optimiza tu aplicación para rendimiento y velocidad.

## Estructura del Proyecto

- `src/app/components/`: Componentes UI reutilizables
- `src/app/pages/`: Páginas y vistas de la aplicación
- `src/app/services/`: Servicios para comunicación con API y gestión de datos
- `src/app/interfaces/`: Interfaces TypeScript para seguridad de tipos

## Recursos Adicionales

Para más información sobre el uso de Angular CLI, incluyendo referencias detalladas de comandos, visita la página [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli).
