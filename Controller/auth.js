function autenticateUser(usuario, senha){
    if(usuario === "admin" && senha === "admiradorsecreto123"){
        return "Login realizado com sucesso!";
    }
    return "usuário ou senha incorretos!";
}

console.log(autenticateUser("admin", "admiradorsecreto123")); // Login realizado com sucesso!
console.log(autenticateUser("user", "password")); // usuário ou senha incorretos!git