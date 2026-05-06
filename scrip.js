let n=document.getElementById("nombre")
let d=document.getElementById("dpi")
let g=document.getElementById("gmail")
let div=document.getElementById("caja")
let b=document.getElementById("b")
let arreglo=[]

b.addEventListener("click", suma)

function suma (){

    nombre=n.value
    dpi=d.value
    gmail=g.value

    const objeto ={
        r:nombre,
        r2:dpi,
        r3:gmail
    }

    arreglo.push(objeto)

    div.innerHTML = div.innerHTML + `<div>
    <p>${objeto.r}</p>
    <p>${objeto.r2}</p>
    <p>${objeto.r3}</p>
    </div>`
}