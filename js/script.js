$(document).ready(function() {
    
    // ==========================================
    // 1. INICIALIZACIÓN DE DATOS (Lección 5)
    // ==========================================
    
    // Obtenemos el saldo guardado o fijamos el inicial de $1.250.000
    let saldo = parseFloat(localStorage.getItem('saldo')) || 1250000;
    
    // Obtenemos el historial o empezamos uno vacío
    let historial = JSON.parse(localStorage.getItem('historial')) || [];

    // Función para actualizar el saldo en la pantalla y en la memoria
    function actualizarInterfaz() {
        // Formateamos el número a moneda chilena para que se vea profesional
        $('.display-4').text('$ ' + saldo.toLocaleString('es-CL'));
        localStorage.setItem('saldo', saldo);
        localStorage.setItem('historial', JSON.stringify(historial));
    }

    // Ejecutamos la actualización al cargar cualquier página
    actualizarInterfaz();

    // ==========================================
    // 2. REGISTRO E INICIO DE SESIÓN (Lección 2)
    // ==========================================

    // Evento para REGISTRAR un nuevo usuario
    $('#registerForm').on('submit', function(e) {
        e.preventDefault();
        const email = $('#regEmail').val();
        const pass = $('#regPass').val();
        const passConfirm = $('#regPassConfirm').val();

        // Validación de coincidencia de contraseñas
        if (pass !== passConfirm) {
            alert("¡Error! Las contraseñas no coinciden.");
            return;
        }

        const nuevoUsuario = {
            email: email,
            pass: pass
        };

        // Guardamos el usuario con una llave única
        localStorage.setItem('usuarioAlke', JSON.stringify(nuevoUsuario));
        alert("¡Registro exitoso! Ahora puedes iniciar sesión.");
        window.location.href = 'login.html';
    });

    // Evento para INICIAR SESIÓN
    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        
        // Buscamos el usuario que se registró anteriormente
        const guardado = JSON.parse(localStorage.getItem('usuarioAlke'));
        const emailIngresado = $('#email').val();
        const passIngresado = $('#password').val();

        if (guardado && emailIngresado === guardado.email && passIngresado === guardado.pass) {
            alert("¡Bienvenida a Alke Wallet!");
            window.location.href = 'menu.html';
        } else {
            alert("Credenciales incorrectas o usuario no registrado.");
        }
    });

    // ==========================================
    // 3. MOVIMIENTOS FINANCIEROS (Lección 5 y 6)
    // ==========================================

    // Evento para REALIZAR DEPÓSITO
    $('#formDeposito').on('submit', function(e) {
        e.preventDefault();
        let monto = parseFloat($('#montoDeposito').val());

        if (monto > 0) {
            saldo += monto;
            historial.push({
                desc: 'Depósito Recibido', 
                monto: '+' + monto.toLocaleString('es-CL'), 
                fecha: new Date().toLocaleDateString()
            });
            actualizarInterfaz();
            alert("Depósito realizado con éxito");
            window.location.href = 'menu.html';
        } else {
            alert("Por favor, ingresa un monto válido.");
        }
    });

    // Evento para REALIZAR TRANSFERENCIA
    $('#formEnviar').on('submit', function(e) {
        e.preventDefault();
        let monto = parseFloat($('#montoEnviar').val());
        let destinatario = $('#buscarContacto').val();

        if (monto > 0 && monto <= saldo) {
            saldo -= monto;
            historial.push({
                desc: 'Envío a ' + destinatario, 
                monto: '-' + monto.toLocaleString('es-CL'), 
                fecha: new Date().toLocaleDateString()
            });
            actualizarInterfaz();
            alert("Transferencia enviada a " + destinatario);
            window.location.href = 'menu.html';
        } else if (monto > saldo) {
            alert("Saldo insuficiente para esta operación.");
        } else {
            alert("Monto inválido.");
        }
    });

    // Evento para AGREGAR CONTACTO (Dinámico)
    $('#formNuevoContacto').on('submit', function(e) {
        e.preventDefault();
        let nombre = $('#nombreContacto').val();
        let rut = $('#rutContacto').val();

        // Añadir a la lista visual de contactos
        $('#listaAgendados').append('<div class="list-group-item">' + nombre + ' - ' + rut + '</div>');
        
        // Añadir al autocompletado del buscador
        $('#listaContactos').append('<option value="' + nombre + '">');

        $('#modalContacto').modal('hide'); // Cerramos el modal de Bootstrap
        this.reset(); // Limpiamos el formulario
        alert("Contacto guardado correctamente.");
    });

});