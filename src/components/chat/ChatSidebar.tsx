import ChatUserItem from "./ChatUserItem";
import {useState} from "react";

interface ChatSidebarProps {
    chats: any[];
    contacts: any[];
    showContacts: boolean;
    onSelectChat: (item: any) => void;
}

export default function ChatSidebar({chats, contacts, showContacts, onSelectChat}: ChatSidebarProps) {

    const [search, setSearch] = useState("");
    // Lista base
    const baseList = showContacts ? contacts : chats;

    // Filtrado
    const filteredList = baseList.filter((item: any) => {
        const name = showContacts ? item.name : item.contact_name;
        return name.toLowerCase().includes(search.toLowerCase());
    });

    return (
        <div className="flex flex-col w-2/5 border-r-2 overflow-y-auto h-full">

            {/* SEARCH BAR */}
            <div className="border-b-2 py-4 px-2">
                <input
                    type="text"
                    placeholder={showContacts ? "Buscar contacto" : "Buscar chat"}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="py-2 px-2 border-2 border-gray-200 rounded-2xl w-full"
                />
            </div>

            {filteredList.length === 0 && (
                <p className="text-gray-400 text-center p-4">Sin datos</p>
            )}

            {filteredList.map((item: any, index: number) => (
                <div key={index} onClick={() => onSelectChat(item)}>
                    <ChatUserItem
                        key={index}
                        name={showContacts ? item.name : item.contact_name}
                        message={showContacts ? "" : item.last_message}
                        selected={false}
                    />
                </div>
            ))}
        </div>
    );
}
