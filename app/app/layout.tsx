import { PhoneFrame } from '@/components/app/phone-frame';
import { StatusBar } from '@/components/app/top-bar';
import { BottomNav } from '@/components/app/bottom-nav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <PhoneFrame>
      <div className="relative min-h-full bg-bg-surface text-ink pb-[80px]">
        <StatusBar />
        {children}
        <BottomNav />
      </div>
    </PhoneFrame>
  );
}
