import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ContextProvider from "./context/context";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <ContextProvider>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ContextProvider>
      </body>
    </html>
  );
}
