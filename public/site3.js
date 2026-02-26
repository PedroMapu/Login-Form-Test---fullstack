const  Userdigitado = document.getElementById("user")
const Passdigitado = document.getElementById("pass")
const inputBox = document.getElementsByTagName("input")
const botao = document.getElementById("botao")

function logar(evento) {
    /*O método preventDefault() vai cancelar o evento em questão, no caso é a procura do navegador por um endereço */
    evento.preventDefault()
    if (Userdigitado.value === 'login' && Passdigitado.value === 'password') {
        alert("Login bem sucedido!")
        botao.style.outlineColor = 'blue'
    }
    else if (Userdigitado.value === 'login' && Passdigitado.value !== 'password') {
        alert("Senha incorreta")
        Passdigitado.value = ''
        inputBox[1].style.backgroundColor = 'rgba(255, 0, 0, 0.74)'
        
        
    }
    else if (Userdigitado.value !== 'login' && Passdigitado.value === 'password') {
        alert("Usuário incorreto")
        Userdigitado.value = ''
        inputBox[0].style.backgroundColor = 'rgba(255, 0, 0, 0.74)'

    }
    else {
        alert("Usuário e senha incorretos")
        Userdigitado.value = ''
        Passdigitado.value = ''
        inputBox[0].style.backgroundColor = 'rgba(255, 0, 0, 0.74)'
        inputBox[1].style.backgroundColor = 'rgba(255, 0, 0, 0.74)'
    }
}

botao.addEventListener('click', logar)


/*O Userdigitado.addEventListener faz com que o objeto Userdigitado "escute" o evento 'input', ou seja, toda vez que o usuário digitar algo no campo de usuário, ou senha, o código será executado */
Userdigitado.addEventListener('input', function() {
    if (Userdigitado.value !== '' || Passdigitado.value !== '') 
        inputBox[0].style.background = 'transparent'
        inputBox[1].style.background = 'transparent'
    })
    

    
