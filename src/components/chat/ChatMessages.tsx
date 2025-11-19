import { useEffect, useState } from "react";
import ChatInput from "./ChatInput";
import { fetchMessages } from "@/lib/api";

interface IMessage {
    sender: string;
    message: string;
    timestamp: string;
    receiver: string;
    wa_id: string;
}

export default function ChatMessages({ selectedChat }: { selectedChat: any }) {
    const [messages, setMessages] = useState<IMessage[] | []>([]);

    useEffect(() => {
        if (!selectedChat) return;

        async function load() {
            const res: IMessage[] = await fetchMessages(selectedChat.id);
            setMessages(res);
        }

        load();
    }, [selectedChat]);

    return (
        <div className="w-full px-5 flex flex-col justify-between overflow-y-auto">

            {!selectedChat && (
                <p className="text-gray-400 text-center mt-10">
                    Selecciona un chat o contacto
                </p>
            )}

            <div className="flex flex-col mt-5">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex mb-4 ${(msg.sender == msg.wa_id) ? "justify-end" : "justify-start"}`}
                    >

                        <div
                            className={`py-3 px-4 rounded-3xl text-white ${
                                (msg.sender == msg.wa_id) ? "bg-blue-400" : "bg-gray-400"
                            }`}
                        >
                            {msg.message}
                        </div>
                    </div>
                ))}
            </div>

            {selectedChat && (
                <ChatInput selectedChat={selectedChat} />
            )}
        </div>
    );
}
