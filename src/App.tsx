/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Inspiration } from './components/Inspiration';
import { About } from './components/About';
import { MenuGallery } from './components/MenuGallery';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="bg-stone-950 min-h-screen text-stone-200 font-sans font-light selection:bg-amber-500/30 selection:text-amber-200">
      <Navbar />
      <Hero />
      <Inspiration />
      <About />
      <MenuGallery />
      <Testimonials />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
