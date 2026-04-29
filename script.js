// adicionar nova tarefa
function adicionarTarefa() {
    let input = document.getElementById("tarefa");
    let texto = input.value;

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    criarElementoTarefa(texto, false);

    input.value = "";
    salvarTarefas();
}

// função reutilizável pra criar tarefas
function criarElementoTarefa(texto, concluida) {
    let lista = document.getElementById("lista");

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = texto;

    if (concluida) {
        li.classList.add("concluida");
    }

    // botão concluir
    let botaoConcluir = document.createElement("button");
    botaoConcluir.innerText = "✔️";
    botaoConcluir.onclick = function () {
        li.classList.toggle("concluida");
        salvarTarefas();
    };

    // botão remover
    let botaoRemover = document.createElement("button");
    botaoRemover.innerText = "❌";
    botaoRemover.onclick = function () {
        li.remove();
        salvarTarefas();
    };

    li.appendChild(span);
    li.appendChild(botaoConcluir);
    li.appendChild(botaoRemover);

    lista.appendChild(li);
}

// salvar no navegador
function salvarTarefas() {
    let lista = document.getElementById("lista");
    let tarefas = [];

    lista.querySelectorAll("li").forEach(li => {
        tarefas.push({
            texto: li.querySelector("span").innerText,
            concluida: li.classList.contains("concluida")
        });
    });

    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// carregar ao abrir
function carregarTarefas() {
    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

    tarefas.forEach(tarefa => {
        criarElementoTarefa(tarefa.texto, tarefa.concluida);
    });
}

// executa ao abrir a página
carregarTarefas();