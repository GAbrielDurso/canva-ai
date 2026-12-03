
let materias = JSON.parse(localStorage.getItem("materias")) || [];
let materiais = JSON.parse(localStorage.getItem("materiais")) || [];
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvar() {
    localStorage.setItem("materias", JSON.stringify(materias));
    localStorage.setItem("materiais", JSON.stringify(materiais));
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function escapar(valor) {
    return String(valor).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

function adicionarMateria() {
    const campo = document.getElementById("materia");
    const nome = campo.value.trim();

    if (!nome) return alert("Digite uma matéria!");

    if (materias.some(m => m.toLowerCase() === nome.toLowerCase())) {
        return alert("Essa matéria já existe!");
    }

    materias.push(nome);
    campo.value = "";
    atualizar();
}

function adicionarMaterial() {
    const nome = document.getElementById("nomeMaterial").value.trim();
    const tipo = document.getElementById("tipoMaterial").value;
    const link = document.getElementById("linkMaterial").value.trim();
    const materia = document.getElementById("materiaMaterial").value;

    if (!nome || !materia) {
        return alert("Preencha o nome e selecione uma matéria!");
    }

    if (link && !/^https?:\/\//i.test(link)) {
        return alert("Digite um link válido!");
    }

    materiais.push({ nome, tipo, link, materia });

    document.getElementById("nomeMaterial").value = "";
    document.getElementById("linkMaterial").value = "";

    atualizar();
}

function adicionarTarefa() {
    const campo = document.getElementById("nomeTarefa");
    const nome = campo.value.trim();

    if (!nome) return alert("Digite uma tarefa!");

    tarefas.push({ nome, feita: false });
    campo.value = "";

    atualizar();
}

function concluirTarefa(index) {
    tarefas[index].feita = !tarefas[index].feita;
    atualizar();
}

function removerMaterial(index) {
    materiais.splice(index, 1);
    atualizar();
}

function removerTarefa(index) {
    tarefas.splice(index, 1);
    atualizar();
}

function atualizar() {
    salvar();

    document.getElementById("totalMaterias").textContent = materias.length;
    document.getElementById("totalMateriais").textContent = materiais.length;
    document.getElementById("totalFeitas").textContent =
        tarefas.filter(t => t.feita).length;

    document.getElementById("listaMaterias").innerHTML =
        materias.map(m => `
            <div class="item">📘 ${escapar(m)}</div>
        `).join("");

    document.getElementById("materiaMaterial").innerHTML =
        '<option value="">Selecione uma matéria</option>' +
        materias.map(m => `
            <option value="${escapar(m)}">${escapar(m)}</option>
        `).join("");

    document.getElementById("listaMateriais").innerHTML =
        materiais.map((m, i) => `
            <div class="item">
                <strong>${escapar(m.nome)}</strong><br>
                Tipo: ${escapar(m.tipo)}<br>
                Matéria: ${escapar(m.materia)}<br>
                ${m.link
                    ? `<a href="${escapar(m.link)}" target="_blank" rel="noopener noreferrer">Abrir material</a>`
                    : "Sem link cadastrado"}
                <br>
                <button class="excluir" onclick="removerMaterial(${i})">
                    Excluir
                </button>
            </div>
        `).join("");

    document.getElementById("listaTarefas").innerHTML =
        tarefas.map((t, i) => `
            <div class="item">
                ${t.feita ? "✅" : "📌"} ${escapar(t.nome)}
                <button class="feito" onclick="concluirTarefa(${i})">
                    ${t.feita ? "Desmarcar" : "Concluir"}
                </button>
                <button class="excluir" onclick="removerTarefa(${i})">
                    Excluir
                </button>
            </div>
        `).join("");
}

atualizar();
