interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}


export default function Input({ label, ...props }: Props) {
    return (
        <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium">{label}</label>
            <input
                {...props}
                className="border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
    );
}