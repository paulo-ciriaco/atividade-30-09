function calcular() {
    let valor = Number(document.getElementById("valor").value);
    let tempo = Number(document.getElementById("tempo").value);
  
   
    let blocos = Math.ceil(tempo / 15);
  
    
    let total = blocos * valor;
  
    document.getElementById("resultado").innerHTML =
      "Valor a Pagar R$: " + total.toFixed(2);
  }
  