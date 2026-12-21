export default function AuroraLights() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <div
        className="aurora-blob animate-aurora-a -left-[10%] bottom-[-24%] h-[640px] w-[640px]"
        style={{ background: "radial-gradient(circle, rgba(30,144,255,0.50) 0%, transparent 62%)" }}
      />
      <div
        className="aurora-blob animate-aurora-b -right-[8%] bottom-[-22%] h-[600px] w-[600px]"
        style={{ background: "radial-gradient(circle, rgba(140,255,46,0.38) 0%, transparent 62%)" }}
      />
      <div
        className="aurora-blob animate-aurora-c left-[-6%] top-[38%] h-[320px] w-[320px]"
        style={{ background: "radial-gradient(circle, rgba(30,144,255,0.22) 0%, transparent 65%)" }}
      />
      <div
        className="aurora-blob animate-aurora-a right-[-5%] top-[22%] h-[300px] w-[300px]"
        style={{ background: "radial-gradient(circle, rgba(140,255,46,0.16) 0%, transparent 65%)" }}
      />
    </div>
  );
}