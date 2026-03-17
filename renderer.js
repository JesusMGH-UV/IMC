const btnCalcular = document.getElementById('btnCalcular');
const lista = document.getElementById('listaHistorial');

window.electronAPI.obtenerHistorial().then(datos => {
    actualizarVistaHistorial(datos);
});

btnCalcular.addEventListener('click', async () => {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);

    if (peso > 0 && altura > 0) {
        const imc = (peso / (altura * altura)).toFixed(2);
        document.getElementById('resultado').innerText = imc;

        const registro = {
            fecha: new Date().toLocaleString(),
            imc: imc,
            peso: peso,
            altura: altura
        };

        const historialActualizado = await window.electronAPI.guardarIMC(registro);
        actualizarVistaHistorial(historialActualizado);
    } else {
        alert("Por favor, ingresa valores válidos.");
    }
});

function actualizarVistaHistorial(datos) {
    lista.innerHTML = '';
    datos.reverse().forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.fecha}: IMC ${item.imc} (Peso: ${item.peso}kg)`;
        lista.appendChild(li);
    });
}