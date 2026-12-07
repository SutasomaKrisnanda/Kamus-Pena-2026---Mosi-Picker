export function SpotlightBeam() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[68%] left-1/2 z-0 h-[225%] w-[230%] -translate-x-1/2"
    >
      <div
        className="absolute inset-0 blur-[1px]"
        style={{
          clipPath: 'polygon(42% 0%, 58% 0%, 100% 100%, 0% 100%)',
          background:
            'linear-gradient(to bottom, rgba(249,180,73,0.16) 0%, rgba(249,180,73,0.38) 34%, rgba(232,41,43,0.22) 74%, rgba(232,41,43,0) 100%)',
        }}
      />
      <div
        className="absolute inset-y-0 left-1/2 w-[48%] -translate-x-1/2 blur-md"
        style={{
          clipPath: 'polygon(44% 0%, 56% 0%, 100% 100%, 0% 100%)',
          background:
            'linear-gradient(to bottom, rgba(255,243,210,0.27) 0%, rgba(249,180,73,0.38) 42%, rgba(249,180,73,0.04) 100%)',
        }}
      />
      <div className="absolute inset-x-[23%] bottom-0 h-24 rounded-[50%] bg-gold-light/35 blur-3xl" />
      <div className="absolute inset-x-[38%] bottom-2 h-10 rounded-[50%] bg-[#FFF3D2]/35 blur-2xl" />
    </div>
  );
}
