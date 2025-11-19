export default function Button({ children, ...props }: any) {
    return (
        <button
            {...props}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
        >
            {children}
        </button>
    );
}