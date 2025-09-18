// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // Obtener referencias a los elementos del formulario
    const formulario = document.getElementById('registroForm');
    const campoNombre = document.getElementById('nombre');
    const campoCorreo = document.getElementById('correo');
    const campoContraseña = document.getElementById('contraseña');
    
    // Función para validar formato de correo electrónico
    function validarFormatoCorreo(correo) {
        const patronCorreo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return patronCorreo.test(correo);
    }
    
    // Función para validar longitud de contraseña
    function validarContraseña(contraseña) {
        return contraseña.length >= 8;
    }
    
    // Función para validar campo nombre (no vacío)
    function validarNombre(nombre) {
        return nombre.trim().length > 0;
    }
    
    // Función principal de validación
    function validarFormulario(evento) {
        // Prevenir el envío por defecto del formulario
        evento.preventDefault();
        
        // Obtener valores de los campos
        const nombre = campoNombre.value;
        const correo = campoCorreo.value;
        const contraseña = campoContraseña.value;
        
        // Array para almacenar errores
        let errores = [];
        
        // Validar nombre
        if (!validarNombre(nombre)) {
            errores.push('El nombre no puede estar vacío');
        }
        
        // Validar correo
        if (correo.trim() === '') {
            errores.push('El correo electrónico no puede estar vacío');
        } else if (!validarFormatoCorreo(correo)) {
            errores.push('El formato del correo electrónico no es válido');
        }
        
        // Validar contraseña
        if (!validarContraseña(contraseña)) {
            errores.push('La contraseña debe tener al menos 8 caracteres');
        }
        
        // Mostrar errores o mensaje de éxito
        if (errores.length > 0) {
            // Mostrar todos los errores
            alert('Se encontraron los siguientes errores:\n\n• ' + errores.join('\n• '));
        } else {
            // Formulario válido
            alert('¡Registro exitoso!\n\nDatos válidos:\n• Nombre: ' + nombre + '\n• Correo: ' + correo + '\n• Contraseña: Válida');
            
            // Aquí podrías enviar los datos al servidor
            // formulario.submit();
        }
    }
    
    // Agregar event listener al formulario
    formulario.addEventListener('submit', validarFormulario);
    
    // Validaciones en tiempo real (opcional - para mejor experiencia de usuario)
    campoCorreo.addEventListener('blur', function() {
        const correo = this.value;
        if (correo && !validarFormatoCorreo(correo)) {
            this.style.borderColor = '#e53e3e';
        } else {
            this.style.borderColor = '#e2e8f0';
        }
    });
    
    campoContraseña.addEventListener('input', function() {
        const contraseña = this.value;
        if (contraseña && !validarContraseña(contraseña)) {
            this.style.borderColor = '#e53e3e';
        } else {
            this.style.borderColor = '#e2e8f0';
        }
    });
    
});