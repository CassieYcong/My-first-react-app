import { Header } from "@/components/common/header";
import pink from "@/assets/contact.svg";
import { Footer } from "@/components/common/footer";
import { Contact } from "@/components/ui/contactform";

export default function ContactPage() {
  return (
    <>
      <Header />

    {/* backgroundImage */}
      <div
        style={{ backgroundImage: `url(${pink})` }}
        className="bg-cover bg-center bg-no-repeat min-h-screen"
      >
        <div className="min-h-screen flex flex-col items-center pt-40 justify-start  gap-30 ">

        <Contact
          title="Get In Touch"
          description="Have a project in mind? Send me a message below."
        />
        
        </div>
      </div>
      <Footer />
    </>
  );
}
