"use client";
import ChatHeader from "./ChatHeader";
import ChatSidebar from "./ChatSidebar";
import ChatMessages from "./ChatMessages";
import ChatInfo from "./ChatInfo";
import {useEffect, useRef, useState} from "react";
import {WSNode} from "@/lib/wsNode";
import {QRCodeSVG} from "qrcode.react";
import {fetchChats} from "@/lib/api";

export default function ChatLayout() {
    const wsRef = useRef<WSNode | null>(null);
    const [qr, setQr] = useState<string | null>(null);
    const [chats, setChats] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showContacts, setShowContacts] = useState(false);
    const [selectedChat, setSelectedChat] = useState(null);
    const [isReady, setIsReady] = useState(false);

    // Función para cargar chats desde Django
    const loadChats = async () => {
        const res = await fetchChats();

        if (res.length > 0) {
            setChats(res);
            setShowContacts(false);
        } else {
            console.log("sin chats");
            console.log(wsRef.current);
            // No hay chats → pedir contactos a Node
            wsRef.current?.send({type: "get_contacts"});
            setShowContacts(true);
        }
        setLoading(false);
    };

    useEffect(() => {
        const ws =  WSNode.getInstance();
        wsRef.current = ws;
        if (!ws.isConnected()) {
            // ws.connect();
        }

        ws.onOpen(() => {
            ws.send({type: "request_qr"});
        });

        ws.onMessage((msg: any) => {
            if (msg.type === "qr") {
                setQr(msg.qr);
            }

            if (msg.type === "ready") {
                setQr(null);
                setIsReady(true);
                loadChats();
            }

            if (msg.type === "contacts") {
                setContacts(msg.contacts);
            }
        });

    }, []);

    return (
        <div className="container mx-auto shadow-lg rounded-lg h-screen flex flex-col">

            <ChatHeader/>

            {!isReady ? (
                <div className="flex flex-col items-center justify-center flex-1 bg-white">
                    <h2 className="text-xl mb-4">Escanea el código QR</h2>

                    {qr ? (
                        <QRCodeSVG value={qr} size={256} />
                    ) : (
                        <p>Cargando QR...</p>
                    )}
                </div>
            ) : (
                <div className="flex flex-row flex-1 overflow-hidden bg-white">
                    <ChatSidebar
                        chats={chats}
                        contacts={contacts}
                        showContacts={showContacts}
                        onSelectChat={setSelectedChat}
                    />
                    <ChatMessages selectedChat={selectedChat} />
                    <ChatInfo />
                </div>
            )}
        </div>

    );
}
