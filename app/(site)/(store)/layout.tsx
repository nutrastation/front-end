import { AnnouncementBar } from '@/components/store/AnnouncementBar';
import { Header } from '@/components/store/Header';
import { Footer } from '@/components/store/Footer';
import { WhatsAppFab } from '@/components/store/WhatsAppFab';
import { CartDrawer } from '@/components/store/CartDrawer';

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <div>
        <AnnouncementBar />
        <Header />
        <main>{children}</main>
      </div>
      <Footer />
      <WhatsAppFab />
      <CartDrawer />
    </div>
  );
}
