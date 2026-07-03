function PremiumPageBackground({ children }) {
  return (
    <div className="premium-page-bg relative min-h-screen overflow-hidden bg-slate-100 transition-colors duration-500">
      {/* Light background */}
      <div className="premium-light-glow absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.18),_transparent_35%)]"></div>

      {/* Dark background */}
      <div className="premium-dark-glow absolute inset-0 hidden bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.45),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.35),_transparent_35%)]"></div>

      {/* Glow effects */}
      <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"></div>
      <div className="absolute bottom-[-160px] right-[-140px] h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"></div>
      <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/5 blur-3xl"></div>

      {/* Soft overlay */}
      <div className="premium-soft-overlay absolute inset-0 bg-slate-100/80 backdrop-blur-[2px] transition-colors duration-500"></div>

      <div className="relative z-10">{children}</div>
    </div>
  )
}

export default PremiumPageBackground