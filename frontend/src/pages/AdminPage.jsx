export default function AdminPage() {
    return (
        <div className="flex flex-col justify-center items-center h-[80vh] text-center">
            <h1 className="text-4xl font-bold text-red-600">Admin Dashboard ⚙️</h1>
            <p className="text-gray-600 mt-4">Only admins can access this page.</p>
        </div>
    );
}
