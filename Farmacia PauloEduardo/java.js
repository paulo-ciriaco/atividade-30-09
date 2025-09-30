function mostrarPromocao() {
    let medicamento = document.getElementById("medicamento").value;
    let preco = Number(document.getElementById("preco").value);
  
  
    let total = preco * 2;
  
  
    let desconto = total % 1;
  
  
    let valorPromo = total - desconto;
  
    document.getElementById("promocao").innerHTML =
      "Promoção de " + medicamento + "<br>" +
      "Leve 2 por apenas R$: " + valorPromo.toFixed(2);
  }
  