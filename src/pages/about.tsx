import { Header } from "@/components/common/header";
import { Card } from "@/components/ui/card";
import { Footer } from "@/components/common/footer";
import pink from "@/assets/pinkabout.svg";

export default function AboutPage() {
  return (
    <>
      <Header />

      {/* backgroundImage */}
      <div
        style={{ backgroundImage: `url(${pink})` }}
        className="bg-cover bg-center bg-no-repeat min-h-screen"
      >
        <div className="min-h-screen flex items-start justify-center px-4 sm:px-6 pt-8 sm:pt-12 pb-12">
          <Card
            title="ABOUT ME"
            description="Hello! I'm Casandra Ycong, a Bachelor of Science in Information Technology (BSIT) student with a strong passion for technology, programming, and continuous learning. I enjoy exploring different areas of IT, from web development and database management to user interface design and software development.
Every project I work on is an opportunity to improve my skills, solve real-world problems, and create meaningful digital solutions.

Throughout my academic journey, I have gained experience working with programming languages and technologies such as HTML, CSS, JavaScript, PHP, MySQL, Java, and C#. I also enjoy designing responsive and user-friendly interfaces while learning modern development practices. Whether I'm building websites, creating database-driven applications, or collaborating on team projects, I strive to write clean, efficient, and maintainable code.

Beyond technical skills, I value teamwork, communication, adaptability, and problem-solving. I believe that technology is not only about writing code but also about understanding users' needs and creating solutions that make a positive impact. I enjoy taking on new challenges that push me to think creatively and expand my knowledge.

This portfolio represents my journey as an aspiring IT professional. Here, you'll find a collection of my projects, technical skills, and achievements that reflect my dedication to learning and personal growth. As I continue developing my expertise, I look forward to contributing to innovative projects, collaborating with talented individuals, and building solutions that make a difference."
            buttonLabel="Contact me"
            to="/contact"
          />
        </div>
      </div>
      <Footer />
    </>
  );
}