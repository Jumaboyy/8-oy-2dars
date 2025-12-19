import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-teal-800 via-cyan-900 to-blue-900 text-white flex flex-col items-center justify-center overflow-hidden px-6">

      <div className="z-10 text-center space-y-6">
        <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight">
          Hikoyalar olamiga xush kelibsiz ✨
        </h1>
        <p className="text-gray-200 text-lg sm:text-xl max-w-xl mx-auto">
          Comedy, drama, romance va adventure janridagi eng qiziqarli hikoyalarni bir joyda o‘qing.
        </p>
        <Link href="/CSR">
          <Button className="bg-cyan-600 hover:bg-cyan-500 text-white px-12 py-4 sm:py-5 rounded-xl shadow-2xl text-lg sm:text-xl transition-transform hover:scale-105">
            Hikoyalarni ko‘rish →
          </Button>
        </Link>
      </div>

      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 flex flex-wrap justify-center gap-4 shadow-xl">
        {["CSR", "ISR", "SSG", "SSR"].map((type) => (
          <Link key={type} href={`/${type}`}>
            <Button className="bg-white text-teal-800 font-semibold px-6 py-3 rounded-xl shadow-md hover:bg-cyan-400 hover:text-white transition-transform hover:scale-105">
              {type}
            </Button>
          </Link>
        ))}
      </div>
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-teal-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
    </div>
  );
}
