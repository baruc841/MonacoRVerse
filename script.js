// =====================
// REGISTRO
// =====================

document.getElementById("registroForm").addEventListener("submit", function(e){
    e.preventDefault();

    let nuevoUsuario = {
        nombre: document.getElementById("nombre").value,
        direccion: document.getElementById("direccion").value,
        edad: document.getElementById("edad").value,
        telefono: document.getElementById("telefono").value,
        usuario: document.getElementById("usuario").value,
        password: document.getElementById("password").value
    };

    // obtener usuarios existentes
    let usuarios = JSON.parse(localStorage.getItem("usuariosMRV")) || [];

    // verificar si ya existe
    let existe = usuarios.find(u =>
        u.usuario === nuevoUsuario.usuario ||
        u.telefono === nuevoUsuario.telefono
    );

    if(existe){
        alert("Este usuario ya está registrado");
        return;
    }

    usuarios.push(nuevoUsuario);

    localStorage.setItem("usuariosMRV", JSON.stringify(usuarios));

    alert("Cuenta creada correctamente");

    cerrarRegistro();
    entrar();
});


// =====================
// LOGIN
// =====================

function login(){

    let usuarios = JSON.parse(localStorage.getItem("usuariosMRV")) || [];

    let inputUser = document.getElementById("loginUser").value;
    let inputPass = document.getElementById("loginPass").value;

    let usuarioEncontrado = usuarios.find(u =>
        (u.usuario === inputUser || u.telefono === inputUser) &&
        u.password === inputPass
    );

    if(usuarioEncontrado){
        entrar();
    } else {
        alert("Usuario, teléfono o contraseña incorrectos");
    }
}

// =====================
// ENTRAR A TIENDA
// =====================

function entrar(){
    document.getElementById("login").style.display = "none";
    document.getElementById("tienda").style.display = "block";
}


// =====================
// MODAL
// =====================

function abrirRegistro(){
    document.getElementById("registroModal").style.display = "flex";
}

function cerrarRegistro(){
    document.getElementById("registroModal").style.display = "none";
}

window.onclick = function(event){
    let modal = document.getElementById("registroModal");
    if(event.target == modal){
        modal.style.display = "none";
    }
}


// =====================
// AUTO LOGIN (localStorage)
// =====================

window.onload = function(){

    let usuarios = JSON.parse(localStorage.getItem("usuariosMRV")) || [];

    if(usuarios.length > 0){
        document.getElementById("login").style.display = "flex";
        document.getElementById("tienda").style.display = "none";
    }
}
// =====================
// CERRAR SESIÓN
// =====================

function cerrarSesion(){


    document.getElementById("tienda").style.display = "none";
    document.getElementById("login").style.display = "flex";

    document.getElementById("loginUser").value = "";
    document.getElementById("loginPass").value = "";

}