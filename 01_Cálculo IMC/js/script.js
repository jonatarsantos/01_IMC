const form = document.getElementById("formPessoa");
const lista = document.getElementById("listaPessoas");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const sexo = document.querySelector('input[name="sexo"]:checked')?.value;
    const dataNascimento = document.getElementById("dataNascimento").value;
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    if (!nome || !sexo || !dataNascimento || !peso || !altura) {
        alert("Preencha todos os campos!");
        return;
    }

    const idade = calcularIdade(dataNascimento);
    const imc = calcularIMC(peso, altura);
    const { classificacao, classe } = classificarIMC(imc);

    const li = document.createElement("li");
    li.classList.add(classe);

    li.innerHTML = `
        <strong>${nome}</strong><br>
        Sexo: ${sexo}<br>
        Idade: ${idade} anos<br>
        Peso: ${peso} kg<br>
        Altura: ${altura} m<br>
        IMC: ${imc.toFixed(2)}<br>
        Situação: ${classificacao}
    `;

    // remover ao clicar
    li.addEventListener("click", () => {
        li.remove();
    });

    lista.appendChild(li);

    form.reset();
});

// FUNÇÕES

function calcularIdade(data) {
    const hoje = new Date();
    const nascimento = new Date(data);

    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();

    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        idade--;
    }

    return idade;
}

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) {
        return { classificacao: "Abaixo do peso", classe: "abaixo" };
    } else if (imc < 25) {
        return { classificacao: "Peso normal", classe: "normal" };
    } else if (imc < 30) {
        return { classificacao: "Sobrepeso", classe: "sobrepeso" };
    } else if (imc < 35) {
        return { classificacao: "Obesidade grau I", classe: "obesidade1" };
    } else if (imc < 40) {
        return { classificacao: "Obesidade grau II", classe: "obesidade2" };
    } else {
        return { classificacao: "Obesidade grau III", classe: "obesidade3" };
    }
}