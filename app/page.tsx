import { Hero } from "@/app/components/hero";
import { About } from "@/app/components/about";
import { ContactForm } from "@/app/components/contact-form";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ContactForm />
    </>
  );
}
