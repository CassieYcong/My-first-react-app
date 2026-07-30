import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import { Card } from "@/components/ui/card";
import pink from "@/assets/pink.svg";

export default function HomePage() {
  return (
    <>
      <Header />
      
      {/* backgroundImage */}
      <div
        style={{ backgroundImage: `url(${pink})` }}
        className="bg-cover bg-center bg-no-repeat min-h-screen"
      >
        <div className="min-h-screen flex flex-col items-center pt-40 justify-start  gap-30 ">
          <Card
            title="WELCOME TO MY PORTFORLIO"
            description="I'm a Bachelor of Science in Information Technology student dedicated to learning, building innovative projects, and growing as a future software developer."
            buttonLabel="About Me"
            to="/about"
          />

          <Card
            title="LETS CONNECT!"
            description="Have a project in mind or want to collaborate? Feel free to reach out. I'm always open to new opportunities, ideas, and meaningful conversations."
            buttonLabel="Contact me"
            to="/contact"
          />
        </div>
      </div>
      <Footer />
    </>
  );
}
