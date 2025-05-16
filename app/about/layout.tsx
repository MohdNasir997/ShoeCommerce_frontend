import FooterComponent from "@/components/custom/Footer/Footer";
import NavbarComponent from "@/components/custom/Navbar/Navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
<>
<NavbarComponent />
{children}
<FooterComponent/>
</>
  );
}