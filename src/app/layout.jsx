import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';


export const metadata = {
  title: 'Smart Cuts — Landing Page',
  description: 'Smart Cuts barber landing page built with Next.js and Tailwind'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        
          <div className="min-h-screen flex flex-col">
            <Nav />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        
      </body>
    </html>
  );
}
