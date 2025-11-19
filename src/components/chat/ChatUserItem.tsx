export default function ChatUserItem({ name, message, selected }: any) {
    return (
        <div
            className={`flex flex-row py-4 px-2 items-center border-b-2 cursor-pointer ${
                selected ? "border-l-4 border-blue-400 bg-blue-50" : ""
            }`}
        >

            <div className="w-full">
                <div className="text-lg font-semibold">{name}</div>
                <span className="text-gray-500">{message}</span>
            </div>
        </div>
    );
}