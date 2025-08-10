import AppHeader from "../component/app-header";
import AppFooter from "../component/app-footer";
export default function NavLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className=" w-full bg-primary">
      <AppHeader />
      <div className="w-full flex flex-col min-h-screen ">{children}</div>
      <AppFooter />
    </main>
  );
}
