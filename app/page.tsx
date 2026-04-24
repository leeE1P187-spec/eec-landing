import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhatWeClean from "@/components/WhatWeClean";
import Packages from "@/components/Packages";
import OneOffOngoing from "@/components/OneOffOngoing";
import BookTrust from "@/components/BookTrust";
import Accreditations from "@/components/Accreditations";
import KeyFigures from "@/components/KeyFigures";
import CaseStudy from "@/components/CaseStudy";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";
import GapsChecklist from "@/components/GapsChecklist";

export default function Page() {
  return (
    <div className="root with-noise">
      <Nav />
      <Hero />
      <WhatWeClean />
      <Packages />
      <OneOffOngoing />
      <BookTrust />
      <Accreditations />
      <KeyFigures />
      <CaseStudy />
      <QuoteForm />
      <Footer />
      {process.env.NODE_ENV !== "production" && <GapsChecklist />}
    </div>
  );
}
