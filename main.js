function ValidarLogin(event){
    const usuarioValido = "admin"
    const senhaValida = "12345"

    const validarusuario = document.getElementById("usuario")
    const validarsenha = document.getElementById("Senha")
    const mensagemErro = document.getElementById("mensagemErro")
    mensagemErro.textContent = "Usuário ou Senha Inválida"
    console.log(validarusuario);

    const usuario = validarusuario.value
    const Senha = validarsenha.value
    
    if (usuario === usuarioValido && Senha === senhaValida){
        alert("Login Realizado com Sucesso.")
        window.location.href="agendamento.html"
    }
    else{
        mensagemErro.textContent = "Usuário ou Senha Inválida"
        validarusuario.focus
        validarusuario.value = ""
        validarsenha.value = ""
    }
}

function salvarAgendamento(event){
    //Evitar Envio Padrão
    event.preventDefault()

    const nome = document.getElementById("Nome").value
    const email = document.getElementById("email").value
    const tel = document.getElementById("telefone").value
    const idade = document.getElementById("Idade").value
    const data = document.getElementById("Data").value
    const hora = document.getElementById("Hora").value
    const Esp = document.getElementById("Especialidade").value
    const conve = document.querySelector("input[name='Conveniado']:checked")?.value
    const Serv = document.querySelectorAll("input[name= 'Serv']:checked")
    const SR = document.getElementById("SR").value
    const MR = document.getElementById("MR").vale

    const serviços = Array.from(Serv).map(x => x.value)

    //Declarando as constantes/ Criar Objetos
    const usuario = {
        nome,
        email,
        tel,
        idade,
        data,
        hora,
        Esp,
        conve,
        SR,
        MR
    } 
    localStorage.setItem("usuarioCadastrado",JSON.stringify(usuario))
    alert("Agendamento efetuado com Sucesso.")
    console.log(usuario);
}
