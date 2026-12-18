export default function AuroraLights() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <div
        className="aurora-blob animate-aurora-a -left-[10%] top-[5%] h-[700px] w-[700px]"
        style={{ background: "radial-gradient(circle, rgba(34,211,238,0.16) 0%, transparent 65%)" }}
      />
      <div
        className="aurora-blob animate-aurora-b -right-[10%] top-[25%] h-[760px] w-[760px]"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.16) 0%, transparent 65%)" }}
      />
      <div
        className="aurora-blob animate-aurora-c bottom-[-15%] left-[30%] h-[760px] w-[760px]"
        style={{ background: "radial-gradient(circle, rgba(244,63,94,0.11) 0%, transparent 65%)" }}
      />
    </div>
  );
}