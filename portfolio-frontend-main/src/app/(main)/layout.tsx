// src/app/(main)/layout.tsx

import Footer from '@/components/common/Footer';
import Navbar from '@/components/common/Navbar';
import ScrollToTop from '@/components/common/ScrollToTop';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer></Footer>
      <ScrollToTop />
    </>
  );
}
