import { Banner } from "@/components/home/banner";
import { Compatibility } from "@/components/home/compatibility";
import { Contact } from "@/components/home/contact";
import { Steps } from "@/components/home/steps";

export default function HomePage() {
  return (
    <>
      <Banner />
      <Compatibility />
      <Steps />
      <Contact />
    </>
  );
}
