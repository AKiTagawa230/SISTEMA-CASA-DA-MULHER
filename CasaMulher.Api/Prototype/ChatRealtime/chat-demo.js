document
    .getElementById("btnEnviar")
    .addEventListener("click", () => {

        const usuario =
            document.getElementById("usuario").value;

        const mensagem =
            document.getElementById("textoMensagem").value;

        const chat =
            document.getElementById("mensagens");

        chat.innerHTML +=
            `<p><strong>${usuario}:</strong> ${mensagem}</p>`;
    });