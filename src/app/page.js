import Navheader from '@/app/components/navHeader'
import Camera from '@/app/components/Camera';
import Footer from '@/app/components/Footer';

export default function Home() {
  return (
    <main className="bg-gray-950 min-h-screen py-8">  
      <div>
        <Navheader />
        <Camera />
        <Footer />
      </div>
    </main>
  );
}
