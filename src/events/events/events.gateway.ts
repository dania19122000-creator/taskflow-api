import { SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';
import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*', // Allow all origins for testing purposes, you can restrict this in production
  }
})
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() // эта декоратор позволяет получить доступ к серверу WebSocket
  server!: Server;

  handleConnection(client: Socket) { // вызывается при подключении клиента
    const userId = client.handshake.query.userId;// получаем userId из query параметров подключения
    if (userId) {
      client.join(`user:${userId}`);

      console.log(`Client connected: ${client.id}, userId: ${userId}`);
    }
    
  }

  handleDisconnect(client: Socket) { // вызывается при отключении клиента
    console.log(`Client disconnected: ${client.id}`);
  }

  notifyUser(userId: number, event: string, data: any) { // метод для отправки уведомлений пользователю
    this.server.to(`user:${userId}`).emit(event, data); // отправляем событие только пользователю с userId
  }
}

 
