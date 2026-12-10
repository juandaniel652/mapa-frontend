const PASO = 50;

function dibujarManzana(numero,nombre,color,vertices){

    const NO = vertices[0];

    const fila = NO[0];
    const columna = NO[1];

    const div = document.createElement("div");

    div.className="manzana "+color;

    div.style.left=((columna-1)*PASO)+"px";

    div.style.top=((fila-1)*PASO)+"px";

    div.textContent=(nombre=="a")?numero:nombre;

    mapa.appendChild(div);

}

const mapa=document.getElementById("mapa");

for(const territorio of territorios){

    for(const nombre in territorio.manzanas){

        dibujarManzana(

            territorio.numero,

            nombre,

            territorio.color,

            territorio.manzanas[nombre]

        );

    }

}