function apenasNumerosEVirgula(input) {
  let valor = input.value;

  // 1. Troca ponto por vírgula automaticamente (caso o usuário digite ponto)
  valor = valor.replace(/\./g, ',');

  // 2. Remove tudo que NÃO for número (0-9) ou vírgula
  valor = valor.replace(/[^0-9,]/g, '');

  // 3. Garante que exista apenas UMA vírgula (impede "10,50,20")
  const partes = valor.split(',');
  if (partes.length > 2) {
    valor = partes[0] + ',' + partes.slice(1).join('');
  }

  // Atualiza o campo com o valor limpo
  input.value = valor;
}

function calcular() {
  // Base de cálculo
  let peso = document.getElementById("peso").value;
  let pesoParaCalculo = parseFloat(peso.replace(',', '.'));
  let totalLiquido = pesoParaCalculo * 60;

  // Cálculo do Total
  document.getElementById("res-peso").innerText = pesoParaCalculo.toFixed(2).replace('.', ',') + " Kg";
  document.getElementById("res-total-liquido").innerText = Math.round(totalLiquido);
  document.getElementById("res-soro").innerText = Math.round(totalLiquido / 3);
  document.getElementById("res-outros").innerText = Math.round(totalLiquido / 3 * 2);

  // Cálculo da distribuição por período
  document.getElementById("res-manha").innerText = Math.round(totalLiquido * 0.5);
  document.getElementById("res-soro-manha").innerText = Math.round(totalLiquido * 0.5 / 3);
  document.getElementById("res-outros-manha").innerText = Math.round(totalLiquido * 0.5 / 3 * 2);

  document.getElementById("res-tarde").innerText = Math.round(totalLiquido * 0.25);
  document.getElementById("res-soro-tarde").innerText = Math.round(totalLiquido * 0.25 / 3);
  document.getElementById("res-outros-tarde").innerText = Math.round(totalLiquido * 0.25 / 3 * 2);

  document.getElementById("res-noite").innerText = Math.round(totalLiquido * 0.25);
  document.getElementById("res-soro-noite").innerText = Math.round(totalLiquido * 0.25 / 3);
  document.getElementById("res-outros-noite").innerText = Math.round(totalLiquido * 0.25 / 3 * 2);
}

function limpar() {
  document.getElementById("peso").value = "";
  document.getElementById("res-peso").innerText = "0";
  document.getElementById("res-total-liquido").innerText = "0";
  document.getElementById("res-manha").innerText = "0";
  document.getElementById("res-soro-manha").innerText = "0";
  document.getElementById("res-outros-manha").innerText = "0";
  document.getElementById("res-tarde").innerText = "0";
  document.getElementById("res-soro-tarde").innerText = "0";
  document.getElementById("res-outros-tarde").innerText = "0";
  document.getElementById("res-noite").innerText = "0";
  document.getElementById("res-soro-noite").innerText = "0";
  document.getElementById("res-outros-noite").innerText = "0";
}

botaoCalcular = document.querySelector(".calcular");
botaoLimpar = document.querySelector(".limpar");

botaoCalcular.addEventListener("click", calcular);
botaoLimpar.addEventListener("click", limpar);

// peso = document.getElementById("peso").value;
// totalLiquido = peso * 60;

// function teste() {
  // console.log("Teste");
// }

// botaoCalcular.addEventListener("click", teste);
// botaoLimpar.addEventListener("click", limpar);

