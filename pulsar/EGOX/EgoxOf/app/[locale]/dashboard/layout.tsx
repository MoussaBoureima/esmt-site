import Sidebar from "~/components/sidebar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative min-h-full">
      <Sidebar>{children}</Sidebar>
    </div>
  );
}
