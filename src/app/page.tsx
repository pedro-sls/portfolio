import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Course } from "@/components/home/Course";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Projects } from "@/components/home/Projects";
import { ToolMap } from "@/components/home/ToolMap";
import { getCopy } from "@/data/copy";
import { getLocalHour } from "@/lib/day";
import { getPreferredLocale } from "@/lib/locale";

export default async function Home() {
  const locale = await getPreferredLocale();
  const copy = getCopy(locale);

  return (
    <div data-page>
      <main>
        <Hero copy={copy.hero} locale={locale} initialHour={getLocalHour()} />
        <Projects copy={copy.projects} locale={locale} />
        <About copy={copy.about} />
        <Experience copy={copy.experience} />
        <Course copy={copy.course} />
        <ToolMap copy={copy.tools} />
      </main>
      <Contact copy={copy.contact} locale={locale} />
    </div>
  );
}
