const connection =
    new signalR.HubConnectionBuilder()
        .withUrl("https://scaling-space-palm-tree-x55wxx6vg7pp3vvwg-5001.app.github.dev/prototipo/chat")
        .build();

connection.on(
    "ReceiveMessage",
    (usuario, mensagem) => {

        const mensagens =
            document.getElementById("mensagens");

        mensagens.innerHTML +=
            `<p><strong>${usuario}:</strong> ${mensagem}</p>`;
    }
);

connection.start()
    .then(() => {
        console.log("Conectado ao SignalR");
    })
    .catch(err => {
        console.error(err);
    });

document
    .getElementById("btnEnviar")
    .addEventListener("click", async () => {

        const usuario =
            document.getElementById("usuario").value;

        const mensagem =
            document.getElementById("textoMensagem").value;

        try {

            await connection.invoke(
                "SendMessage",
                usuario,
                mensagem
            );

            document.getElementById(
                "textoMensagem"
            ).value = "";

        } catch (err) {

            console.error(err);
        }
    });