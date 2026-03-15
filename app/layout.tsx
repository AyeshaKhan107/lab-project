import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Time from "./components/Time";

export const metadata = {
  title: "City Clinics",
  description: "Healthcare Made Simple",
  viewport: "width=device-width, initial-scale=1", 
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: 0,
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <Navbar />

      
        <main
          style={{
            flex: 1,
            paddingTop: "", 
          }}
        >
          {children}
        </main>

        <Footer />

        <Time />
      
      </body>
    </html>
  );
}