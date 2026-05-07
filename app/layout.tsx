import type { Metadata } from 'next';
import './globals.css';
import { I18nProvider } from '@/lib/i18n';

export const metadata: Metadata = {
  title: "Loan's App — Treino, dieta e progresso. No seu bolso.",
  description:
    'Plataforma onde personal trainers entregam programas e atletas seguem com clareza absoluta — treinos, dieta, fotos de evolução e feedback em um só lugar.',
  themeColor: '#0E0F11',
  openGraph: {
    title: "Loan's App",
    description: 'O app de fitness do seu treinador, no seu bolso.',
    type: 'website'
  }
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <body>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
