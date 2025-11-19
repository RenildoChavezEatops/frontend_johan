export default function AuthLayout({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow p-8">
                <h1 className="text-2xl font-bold text-center mb-6">{title}</h1>
                {children}
            </div>
        </div>
    );
}