import './globals.css';

export const metadata = {
  title: 'Cancelaram o Fim do Mundo',
  description: 'Uma história em construção, publicada em posts de Markdown.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
