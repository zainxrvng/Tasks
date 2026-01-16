import Header from "./Header";
import Sidebar from "./Sidebar";
import Hero from "./Hero";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <Hero>{children}</Hero>
      </div>
      <Footer />
    </div>
  );
}
