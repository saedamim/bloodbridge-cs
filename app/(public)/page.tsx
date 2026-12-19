import { Banner } from "@/components/home/banner";
import { Care } from "@/components/home/care";
import { Compatibility } from "@/components/home/compatibility";
import { Contact } from "@/components/home/contact";
import { JoinCta } from "@/components/home/join-cta";
import { Steps } from "@/components/home/steps";

export default function HomePage() {
  return (
    <>
      <Banner />
      <Compatibility />
      <Steps />
      <Care />
      <Contact />
      <JoinCta />
    </>
  );
}
