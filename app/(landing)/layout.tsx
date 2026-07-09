import Header from "@/app/components/Layouts/Header";
import Footer from "@/app/components/Layouts/Footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col w-full min-h-screen relative">
      <div className="fixed top-0 left-0 right-0 h-24 z-20">
        <Header />
      </div>
      <main className="flex flex-col flex-1">{children}</main>
      <Footer />
    </div>
  );
}
