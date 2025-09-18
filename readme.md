# Formulario de Registro - Front-End

## Descripción
Este proyecto consiste en un formulario de registro desarrollado con HTML5, CSS3 y JavaScript vanilla. Implementa validaciones del lado del cliente para garantizar la integridad de los datos ingresados.

## Características
- ✅ Formulario HTML5 semánticamente estructurado
- ✅ Diseño responsivo con CSS y Flexbox
- ✅ Validaciones JavaScript en tiempo real
- ✅ Interfaz moderna y amigable
- ✅ Validación de formato de correo electrónico
- ✅ Validación de longitud mínima de contraseña (8 caracteres)

## Estructura del Proyecto
```
formulario-registro/
│
├── index.html      # Estructura HTML del formulario
├── style.css       # Estilos CSS del proyecto
├── script.js       # Validaciones JavaScript
└── README.md       # Documentación del proyecto
```

## Instalación y Ejecución

### Requisitos Previos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- No requiere servidor web ni dependencias adicionales

### Pasos para Ejecutar
1. **Clona o descarga el repositorio:**
   ```bash
   git clone [URL-del-repositorio]
   cd formulario-registro
   ```

2. **Abre el archivo index.html:**
   - **Opción 1:** Doble clic en el archivo `index.html`
   - **Opción 2:** Clic derecho → "Abrir con" → Navegador web
   - **Opción 3:** Arrastra el archivo al navegador

3. **¡Listo!** El formulario se cargará en tu navegador

### Uso con Servidor Local (Opcional)
Si prefieres usar un servidor local:
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (si tienes http-server instalado)
npx http-server

# Luego accede a: http://localhost:8000
```

## Funcionalidades

### Validaciones Implementadas
- **Campo Nombre:** No puede estar vacío
- **Campo Correo:** 
  - No puede estar vacío
  - Debe tener formato válido de email
- **Campo Contraseña:** Mínimo 8 caracteres

### Características de la Interfaz
- Diseño centrado y responsivo
- Efectos visuales en hover y focus
- Retroalimentación visual en validaciones
- Mensajes de error claros y descriptivos

## Tecnologías Utilizadas
- **HTML5:** Estructura semántica del documento
- **CSS3:** Estilos, diseño responsivo y efectos visuales
- **JavaScript ES6:** Validaciones y interactividad

## Navegadores Compatibles
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+


## Autor
**[Angel Javier Urdiales Arcentales]**  
*Estudiante - Desarrollo Front-End*

## Licencia
Este proyecto es de uso académico y educativo.

---
*Desarrollado como parte de la Unidad 1: Lenguaje del lado del cliente (Front-End)*