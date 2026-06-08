var boton = document.getElementById("convertir");

boton.addEventListener("click", function() {

    var numero = document.getElementById("numero").value;

    var baseOrigen = document.getElementById("baseOrigen").value;

    var baseDestino = document.getElementById("baseDestino").value;

    var decimal = parseInt(numero, baseOrigen);

    var resultado = decimal.toString(baseDestino);

    alert("Resultado: " + resultado.toUpperCase());

});
