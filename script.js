function calcularProyecto() {
    const largo = parseFloat(document.getElementById('paredLargo').value);
    const alto = parseFloat(document.getElementById('paredAlto').value);
    const anchoP = parseFloat(document.getElementById('puertaAncho').value);
    const anchoV = parseFloat(document.getElementById('ventanaAncho').value);

    // Cálculos de áreas
    const areaPared = largo * alto;
    const areaPuerta = anchoP * 2.10; // Altura estándar
    const areaVentana = anchoV * 1.20; // Altura estándar
    const areaNeta = areaPared - areaPuerta - areaVentana;

    // Estándar de 12.5 blocks por metro cuadrado
    const totalBlocks = Math.ceil(areaNeta * 12.5);
    const conDesperdicio = Math.ceil(totalBlocks * 1.05);

    document.getElementById('output').innerHTML = `
        <p>Área de construcción: <strong>${areaNeta.toFixed(2)} m²</strong></p>
        <p>Blocks necesarios (exactos): <strong>${totalBlocks}</strong></p>
        <p style="color: #2c3e50; font-size: 1.1em;">
            <strong>Total a pedir (con 5% extra): ${conDesperdicio} unidades</strong>
        </p>
    `;
}