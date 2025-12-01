document.addEventListener("DOMContentLoaded", () => {
  const creditos = {
    inversion: {
      nombre: "Crédito Libre Inversión",
      tasa: 0.015,
      montoMin: 1000000,
      montoMax: 50000000,
      plazoMax: 60,
    },
    vehiculo: {
      nombre: "Crédito Vehículo",
      tasa: 0.012,
      montoMin: 5000000,
      montoMax: 80000000,
      plazoMax: 72,
    },
    vivienda: {
      nombre: "Crédito Vivienda",
      tasa: 0.01,
      montoMin: 30000000,
      montoMax: 500000000,
      plazoMax: 240,
    },
    educativo: {
      nombre: "Crédito Educativo",
      tasa: 0.009,
      montoMin: 1000000,
      montoMax: 30000000,
      plazoMax: 48,
    },
    empresarial: {
      nombre: "Crédito Empresarial",
      tasa: 0.013,
      montoMin: 10000000,
      montoMax: 200000000,
      plazoMax: 84,
    },
  };

  const form = document.getElementById("simForm");
  const resultado = document.getElementById("resultado");
  const tabla = document.getElementById("tablaAmortizacion");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const tipo = document.getElementById("tipoCredito").value;
    const monto = Number(document.getElementById("monto").value);
    const cuotas = Number(document.getElementById("cuotas").value);

    const credito = creditos[tipo];

    if (!credito) {
      resultado.innerHTML = "<p>Selecciona un crédito válido.</p>";
      return;
    }

    if (monto < credito.montoMin || monto > credito.montoMax) {
      resultado.innerHTML = `<p>Monto fuera de rango permitido.</p>`;
      tabla.innerHTML = "";
      return;
    }

    if (cuotas < 1 || cuotas > credito.plazoMax) {
      resultado.innerHTML = `<p>Cuotas máximas: ${credito.plazoMax}</p>`;
      tabla.innerHTML = "";
      return;
    }

    const interesTotal = monto * credito.tasa * cuotas;
    const totalPagar = monto + interesTotal;
    const cuotaMensual = totalPagar / cuotas;

    resultado.innerHTML = `
      <div class="card" style="max-width:500px;margin:20px auto;">
        <div class="card__icon">💰</div>
        <h3 class="card__title">Resultado</h3>
        <ul class="card__details">
          <li><strong>Crédito:</strong> ${credito.nombre}</li>
          <li><strong>Monto:</strong> $${monto.toLocaleString()}</li>
          <li><strong>Cuotas:</strong> ${cuotas}</li>
          <li><strong>Interés mensual:</strong> ${(credito.tasa * 100).toFixed(
            2
          )}%</li>
          <li><strong>Total intereses:</strong> $${interesTotal.toLocaleString()}</li>
          <li><strong>Total a pagar:</strong> $${totalPagar.toLocaleString()}</li>
          <li><strong>Cuota mensual:</strong> $${cuotaMensual.toLocaleString()}</li>
        </ul>
      </div>
    `;

    // Tabla amortización simple
    let saldo = monto;
    let html = `
      <h3 style="text-align:center;margin-top:20px;">Tabla de amortización</h3>
      <table style="width:100%;border-collapse:collapse;margin-top:10px;">
        <thead>
          <tr style="background:#00a36c;color:white;">
            <th>Mes</th>
            <th>Saldo inicial</th>
            <th>Interés</th>
            <th>Abono capital</th>
            <th>Saldo final</th>
          </tr>
        </thead>
        <tbody>
    `;

    for (let mes = 1; mes <= cuotas; mes++) {
      let interesMes = saldo * credito.tasa;
      let abonoCapital = cuotaMensual - interesMes;
      let saldoFinal = saldo - abonoCapital;

      html += `
        <tr>
          <td>${mes}</td>
          <td>$${saldo.toLocaleString()}</td>
          <td>$${interesMes.toFixed(0)}</td>
          <td>$${abonoCapital.toFixed(0)}</td>
          <td>$${saldoFinal.toLocaleString()}</td>
        </tr>
      `;

      saldo = saldoFinal;
    }

    html += "</tbody></table>";

    tabla.innerHTML = html;
  });
});
