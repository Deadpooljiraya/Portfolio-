export default function AuroraLights() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <div className="aurora-blob animate-aurora-a -left-[10%] top-[5%] h-[520px] w-[520px] bg-cyan-500/20" />
      <div className="aurora-blob animate-aurora-b -right-[8%] top-[20%] h-[560px] w-[560px] bg-violet-600/20" />
      <div className="aurora-blob animate-aurora-c bottom-[-10%] left-[30%] h-[600px] w-[600px] bg-rose-500/15" />
      <div className="aurora-blob animate-aurora-a bottom-[10%] right-[20%] h-[380px] w-[380px] bg-emerald-500/10" />
      <div className="light-beam" />
    </div>
  );
}