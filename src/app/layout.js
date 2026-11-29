
import "./globals.css";

export const metadata = {
  title: "AI Assistant",
  description: "A general-purpose AI chatbot powered by Groq and LangChain",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
