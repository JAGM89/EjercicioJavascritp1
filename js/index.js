const calcular=()=>{
    let b=document.getElementById("base").value;
    let a=document.getElementById("altura").value;



    if (b==="") {
        alerta('Valor de Base en Blanco')
       
    } else if (a==="") {
        alerta('Valor de Altura en Blanco')
    } else {
        let area=b*a;
        document.getElementById("area").value=area;
    }

}

const limpiar = () => {
    document.getElementById("base").value = "";
    document.getElementById("altura").value = "";
    document.getElementById("area").value = "";
   
}

const alerta = (mensaje) => {
    Swal.fire({
        title: mensaje,
        icon: "warning"
    });
}


const bloquearNegativos = (id) => {
    const input = document.getElementById(id);

    input.addEventListener('keydown', function(e) {
        if (e.key === '-' || e.key === 'Subtract') {
            e.preventDefault();
        }
    });


}


bloquearNegativos("base");
bloquearNegativos("altura");



