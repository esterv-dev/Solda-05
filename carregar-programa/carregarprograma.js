const lista = document.getElementById("lista");

/* ================================
RELÓGIO
================================ */

function atualizarRelogio() {

    const agora = new Date();

    document.getElementById(
        "relogio"
    ).innerText =
        agora.toLocaleTimeString("pt-BR");
}

setInterval(
    atualizarRelogio,
    1000
);

atualizarRelogio();

/* ================================
CARREGAR PROGRAMAS
================================ */

function carregarProgramas() {

    if (!lista) return;

    lista.innerHTML = "";

    let totalPontos = 0;
    let quantidadeProgramas = 0;

    for (let i = 0; i < localStorage.length; i++) {

        const chave =
            localStorage.key(i);

        if (chave === "programaAtual")
            continue;

        try {

            const dados =
                localStorage.getItem(chave);

            if (!dados)
                continue;

            const programa =
                JSON.parse(dados);

            if (
                !programa ||
                !programa.pontos
            ) continue;

            quantidadeProgramas++;

            totalPontos +=
                programa.pontos.length;

            const card =
                document.createElement("div");

            card.className =
                "programa";

            card.innerHTML = `

    <div class="nome">
        ${programa.nome || chave}
    </div>

    <div class="status">
        ● PRONTO PARA EXECUÇÃO
    </div>

    <div class="data">
        ${programa.data || "Sem data"}
    </div>

    <div class="pontos">
        ${programa.pontos.length}
        pontos salvos
    </div>

    <div class="acoes">

        <button
            onclick="abrirPrograma('${chave}')">

            CARREGAR PROGRAMA

        </button>

        <button
            class="btnExcluir"
            onclick="excluirPrograma('${chave}')">

            🗑️

        </button>

    </div>

`;

            lista.appendChild(card);

        }
        catch (erro) {

            console.error(
                erro
            );
        }
    }

    document.getElementById(
        "contadorProgramas"
    ).innerText =
        quantidadeProgramas;

    document.getElementById(
        "totalPontos"
    ).innerText =
        totalPontos;
}

/* ================================
ABRIR PROGRAMA
================================ */

function abrirPrograma(nome) {

    localStorage.setItem(
        "programaAtual",
        nome
    );

    window.location.href =
        "../new-program/novoprograma.html";
}
function excluirPrograma(nome) {

    if (
        confirm(
            "Deseja realmente excluir este programa?"
        )
    ) {

        localStorage.removeItem(nome);

        carregarProgramas();
    }
}

// voltar
document
.getElementById("btnVoltar")
.addEventListener(
    "click",
    () => {

        window.location.href =
        "../solda-system/index.html"; // ajuste o caminho

    }
);
/* ================================
INICIAR
================================ */

window.addEventListener(
    "DOMContentLoaded",
    carregarProgramas
);