import AdminNamePlate from "../components/AdminNamePlate";

export default function AdminLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"

        >
            <body className="min-h-full flex flex-col">
                <AdminNamePlate></AdminNamePlate>
                {children}</body>
        </html>
    );
}
