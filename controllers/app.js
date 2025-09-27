// --- Funciones de validación ---
function tieneMinuscula(texto) {
    return /[a-z]/.test(texto);
}

function tieneNumerosConsecutivos(texto) {
    for (let i = 0; i < texto.length - 1; i++) {
        let num1 = parseInt(texto[i]);
        let num2 = parseInt(texto[i+1]);
        if (!isNaN(num1) && !isNaN(num2) && num2 === num1 + 1) {
            return true;
        }
    }
    return false;
}

function tieneCaracteresEspeciales(texto) {
    return /[^a-zA-Z0-9]/.test(texto);
}

// --- Validación del formulario ---
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let usuario = document.getElementById("usuario").value.trim();
    let password = document.getElementById("password").value.trim();
    let mensaje = document.getElementById("mensaje");

    mensaje.textContent = "";
    mensaje.classList.remove("error", "exito");

    if (usuario === "" || password === "") {
        mensaje.textContent = "⚠ No se permiten campos vacíos.";
        mensaje.classList.add("error");
        return;
    }

    if (password.length < 8) {
        mensaje.textContent = "⚠ La contraseña debe tener al menos 8 caracteres.";
        mensaje.classList.add("error");
        return;
    }

    if (!tieneMinuscula(password)) {
        mensaje.textContent = "⚠ La contraseña debe tener al menos una letra minúscula.";
        mensaje.classList.add("error");
        return;
    }

    if (tieneNumerosConsecutivos(password)) {
        mensaje.textContent = "⚠ La contraseña no debe tener números consecutivos.";
        mensaje.classList.add("error");
        return;
    }

    if (tieneCaracteresEspeciales(password)) {
        mensaje.textContent = "⚠ La contraseña no debe contener caracteres especiales.";
        mensaje.classList.add("error");
        return;
    }

    // Si pasa todas las validaciones:
window.location.href = `inicio.html`;

});
