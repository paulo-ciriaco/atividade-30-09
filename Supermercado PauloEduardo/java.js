function verPromocao() {
    let produto = document.getElementById("produto").value;
    let preco = Number(document.getElementById("preco").value);
  
   
    let total = (2 * preco) + (preco / 2);
  
    
    let terceiro = preco / 2;
  
    document.getElementById("mensagem1").innerHTML =
      produto + " - Promoção: Leve 3 por R$: " + total.toFixed(2);
  
    document.getElementById("mensagem2").innerHTML =
      "O 3º produto custa apenas R$: " + terceiro.toFixed(2);
  }
  