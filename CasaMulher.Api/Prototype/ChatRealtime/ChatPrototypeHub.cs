using Microsoft.AspNetCore.SignalR;

namespace CasaMulher.Api.Prototype.ChatRealtime;

public class ChatPrototypeHub : Hub
{
    public async Task SendMessage(
        string usuario,
        string mensagem)
    {
        await Clients.All.SendAsync(
            "ReceiveMessage",
            usuario,
            mensagem
        );
    }
}