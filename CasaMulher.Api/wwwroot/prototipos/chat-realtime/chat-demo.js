const connection =
    new signalR.HubConnectionBuilder()
    .withUrl("/prototipos/chat-realtime/hub")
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