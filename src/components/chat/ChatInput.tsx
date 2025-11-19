"use client";
import {useRef, useState} from "react";
import {saveMessage} from "@/lib/api";
import {WSNode} from "@/lib/wsNode";

export default function ChatInput({ selectedChat }: { selectedChat: any }) {
    const [text, setText] = useState("");
    const wsRef = useRef<WSNode | null>(null);

    const sendMessage = () => {
        if (!text.trim()) return;

        const ws: WSNode = WSNode.getInstance();
        console.log(selectedChat);
        ws?.send({
            type: "send_message",
            to: selectedChat.wpp_id,
            message: text,
        });

        setText("");

        ws?.onMessage((msg: any) => {
            if (msg.type === "sent") {
                // Aqui guardamos el mensaje en la base de datos a través de django
                // saveMessage(
                //     selectedChat.wa_id,
                //      "me",
                //     msg.message,
                // );
            }
        });
    };

    return (
        <div className="py-5">
            <input
                className="w-full bg-blue-400 py-5 px-3 rounded-xl"
                type="text"
                placeholder="Escribe un mensaje..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
        </div>
    );
}
