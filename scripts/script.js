function gerarTicket() {

    const nomeRaw = document.getElementById("input-nome").value;
    const nomeLimpo = nomeRaw.toUpperCase().trim();
    
    // 1
        if (nomeRaw.length < 3) {
            alert("O nome deve ter pelo menos 3 Caracteres.");
            document.getElementById("ticket-resultado").style.display = "none";
            return;
        }
    // 2
    const primeiroNome = nomeLimpo.length[0];
    const ultimoNome = nomeLimpo[nomeLimpo.length - 1];
    const nomeFormatado = primeiroNome + " " + ultimoNome;
    
    // 3
    const diasPrazo = Number(document.getElementById("input-urgencia").value);

    // instanciando a classe date na variável dataAtual se tornando o objeto dataAtual
    const dataAtual = new Date();
    const dataPrazo = new Date();

    //captando a data atual e somando 7 dias incluindo na dataPrazo
    dataPrazo.setDate(dataAtual.getDate() + diasPrazo);

    // Inserindo o resultado dos elemtnos na página
    document.getElementById("out-nome").innerText = nomeLimpo;
    document.getElementById("out-data").innerText = dataAtual.toLocaleDateString('pt-BR');
    document.getElementById("out-prazo").innerText = dataPrazo.toLocaleDateString('pt-BR');

    document.getElementById("ticket-resultado").style.display = "block";
}