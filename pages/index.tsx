import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import WhatWeOffer from '../components/WhatWeOffer';
import WhyChooseUs from '../components/WhyChooseUs';
import ShowcaseProject from '../components/ShowcaseProject';
import Team from '../components/Team';
import ContactForm from '../components/ContactForm';

export default function Home() {
  return (
    <div>
      <Head>
        <title>Summit Creative</title>
        <meta name="description" content="XR experiences that convert" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="offer">
          <WhatWeOffer />
        </section>

        <section id="why-choose-us">
          <WhyChooseUs />
        </section>

        <section id="showcase-project">
          <ShowcaseProject />
        </section>

        <section id="team">
          <Team />
        </section>

        <section id="contact">
          <ContactForm />
        </section>
      </main>

      <footer>
        {/* Footer content */}
      </footer>
    </div>
  );
}
