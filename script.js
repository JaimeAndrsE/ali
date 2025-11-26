function calcularEdad() {
    const anioActual = parseInt(document.getElementById("anioActual").value);
    const anioNacimiento = parseInt(document.getElementById("anioNacimiento").value);

    if (isNaN(anioActual) || isNaN(anioNacimiento)) {
        document.getElementById("resultado").innerText = "Por favor ingrese valores válidos.";
        return;
    }

    const edad = anioActual - anioNacimiento;
    document.getElementById("resultado").innerText = "La edad estimada es: " + edad + " años";
}