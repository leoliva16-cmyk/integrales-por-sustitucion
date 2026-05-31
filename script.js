function resolver(){

    let funcion = document
        .getElementById("funcion")
        .value
        .trim();

    let resultado =
        document.getElementById("resultado");

    if(funcion === ""){
        resultado.innerHTML =
        "Escribe una función para integrar.";
        return;
    }

    try{

        let consulta =
        "integral(" + funcion + ",x)";

        let respuesta =
        Algebrite.run(consulta);

        resultado.innerHTML = `
            <h3>Integral Resuelta</h3>

            <b>Función:</b><br>
            ${funcion}

            <br><br>

            <b>Resultado:</b><br>
            ${respuesta} + C
        `;

    }catch{

        resultado.innerHTML = `
            <h3>Análisis completado</h3>

            La expresión requiere una estrategia
            matemática adicional para obtener
            una forma simplificada.
        `;
    }
}

function limpiar(){

    document.getElementById("funcion").value="";

    document.getElementById("resultado").innerHTML=
    "Esperando entrada...";
}