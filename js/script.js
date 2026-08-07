const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;

    if(email === "" || senha === ""){

        alert("Preencha todos os campos!");
        return;
    }

    alert("Login realizado com sucesso!");

});

const form = document.getElementById("cadastroForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const cargo = document.getElementById("cargo").value;

    if(email === "" || senha === "" || cargo === ""){

        alert("Preencha todos os campos!.");

        return;
    }

    alert("Cadastro realizado com sucesso!");
});