import { CheckCircle2, ShieldAlert } from "lucide-react";

export default function VerifiedBadge({ isValid }: { isValid: boolean }) {
  if (isValid) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-emerald-950/30 border border-emerald-900 rounded-2xl animate-in fade-in zoom-in duration-500">
        <div className="relative">
          <div className="absolute inset-0 bg-emerald-500 blur-xl opacity-20 animate-pulse rounded-full"></div>
          <CheckCircle2 className="text-emerald-500 relative z-10 w-24 h-24 mb-4" />
        </div>
        <h2 className="text-2xl font-bold text-emerald-400 tracking-widest uppercase mt-2">Verified Original</h2>
        <p className="text-emerald-600/80 text-sm mt-2 text-center">NFC Authenticator Signature Matched.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-red-950/30 border border-red-900 rounded-2xl animate-in fade-in zoom-in duration-500">
      <ShieldAlert className="text-red-500 w-24 h-24 mb-4" />
      <h2 className="text-2xl font-bold text-red-400 tracking-widest uppercase mt-2">Counterfeit Warning</h2>
      <p className="text-red-600/80 text-sm mt-2 text-center">This NFC signature is not recognized by the ALTITUDE database.</p>
    </div>
  );
}
