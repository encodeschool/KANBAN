import SockJS from "sockjs-client";
import Stomp from 'stompjs';

let stompClient = null;
let isConnected = false;
let messageQueue = [];

export const connectSocket = (boardId, onMessage) => {
    const socket = new SockJS("http://localhost:8080/ws");
    stompClient = Stomp.over(socket);

    stompClient.connect({}, () => {
        console.log("WebSocket connected for board", boardId);
        isConnected = true;

        // subscribe only after connected
        if (stompClient) {
            stompClient.subscribe(`/topic/board/${boardId}`, (msg) => {
                try {
                    onMessage(JSON.parse(msg.body));
                } catch (err) {
                    console.error("Failed to parse WebSocket message", err);
                }
            });
        }

        // flush queued messages
        while (messageQueue.length > 0) {
            const { destination, body } = messageQueue.shift();
            stompClient.send(destination, {}, body);
        }
    }, (err) => {
        console.error("WebSocket connection failed:", err);
    });
};

export const sendMove = (data) => {
    const body = JSON.stringify(data);
    if (stompClient && isConnected) {
        try {
            stompClient.send('/app/task/move', {}, body);
        } catch (err) {
            console.error("Failed to send WebSocket message", err);
            messageQueue.push({ destination: '/app/task/move', body });
        }
    } else {
        // queue messages until connected
        messageQueue.push({ destination: '/app/task/move', body });
        console.warn("WebSocket not ready, message queued");
    }
};
