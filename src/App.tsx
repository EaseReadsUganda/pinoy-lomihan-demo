/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { HeroAndCraftSections } from './components/HeroAndCraftSections';
import { ProductsAndDetailSections } from './components/ProductsAndDetailSections';
import { TestimonialsSeasonFooterSections } from './components/TestimonialsSeasonFooterSections';
import { MobileNavDrawer } from './components/MobileNavDrawer';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F6F3EC] text-[#0E0E0E]">
      <main>
        <HeroAndCraftSections onOpenMenu={() => setMenuOpen(true)} />
        <ProductsAndDetailSections />
        <TestimonialsSeasonFooterSections />
      </main>

      <MobileNavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}
