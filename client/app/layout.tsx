import Navbar from "@/components/Navbar";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="font-sans antialiased">
      <body className="min-h-screen flex flex-col">
        <Navbar/>
          {children}
        
      </body>
    </html>
  );
}