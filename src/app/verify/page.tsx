import CertificateScanner from "@/components/ui/CertificateScanner";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: 'VERIFY | ALTITUDE',
}

export default function VerifyPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-neutral-800 flex flex-col relative overflow-hidden">
      {/* Brutalist Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      <header className="p-6 md:p-12 relative z-10 flex justify-between items-center border-b border-neutral-900">
        <Link href="/" className="flex items-center gap-2 text-neutral-500 hover:text-white transition-colors font-mono text-xs tracking-widest uppercase">
          <ArrowLeft className="w-4 h-4" /> Return to Base
        </Link>
        <span className="font-mono text-xs text-neutral-600 tracking-widest">SECURE CONNECTION</span>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-6 relative z-10">
        <CertificateScanner />
      </div>
    </main>
  );
}
