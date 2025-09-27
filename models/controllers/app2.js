const form = document.getElementById("foodForm");
const tabla = document.getElementById("tablaComidas").querySelector("tbody");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const hora = document.getElementById("hora").value;
    const calorias = document.getElementById("calorias").value;

    if (!nombre || !hora || !calorias) {
        alert("⚠️ Todos los campos son obligatorios");
        return;
    }

    const fila = document.createElement("tr");
    fila.innerHTML = `
        <td>${nombre}</td>
        <td>${hora}</td>
        <td>${calorias}</td>
    `;
    tabla.appendChild(fila);

    form.reset();
});