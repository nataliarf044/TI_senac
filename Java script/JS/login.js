function login(){

    const usuario='tiao'
    const senha= 'senhaforte123'

    const usuariodigitado= document.getElementById('user').value;
    const senhadigitada= document.getElementById ('pass').value;

    if (usuariodigitado == usuario && senhadigitada == senha){
        alert('Login realizado com sucesso!');
        window.location.href = "/pages/home.html"
    }else{
        alert('Usuário ou senha incorretos');
    }
}