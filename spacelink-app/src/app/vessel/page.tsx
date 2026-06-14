export default function VesselSystems() {
  return (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto h-[60vh]">
      <div className="bg-[#151822]/80 border border-gray-800 rounded-2xl p-12 shadow-2xl backdrop-blur-md text-center">
        <svg className="w-16 h-16 text-blue-500 mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
        <h1 className="text-4xl font-extrabold tracking-tight text-white mb-4">Vessel Hardware Diagnostics</h1>
        <p className="text-gray-400 text-lg leading-relaxed">
          Deep diagnostic scans of the spacecraft hull, thruster integrity, and life support systems are currently running. Full reports will be available shortly.
        </p>
        <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20 text-sm font-semibold tracking-wide uppercase">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          Running Scans...
        </div>
      </div>
    </div>
  );
}
