export default function CommsLink() {
  return (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto h-[60vh]">
      <div className="bg-[#151822]/80 border border-gray-800 rounded-2xl p-12 shadow-2xl backdrop-blur-md text-center">
        <svg className="w-16 h-16 text-purple-500 mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.14 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
        </svg>
        <h1 className="text-4xl font-extrabold tracking-tight text-white mb-4">Deep Space Communications</h1>
        <p className="text-gray-400 text-lg leading-relaxed">
          Establishing quantum-encrypted communication link with the vessel. Connection stability is currently at 99.99%.
        </p>
        <div className="mt-8 flex flex-col gap-3 max-w-md mx-auto">
          <div className="flex justify-between text-sm font-mono text-gray-500 border-b border-gray-800 pb-2">
            <span>Uplink Rate</span>
            <span className="text-green-400">12.4 Gbps</span>
          </div>
          <div className="flex justify-between text-sm font-mono text-gray-500 border-b border-gray-800 pb-2">
            <span>Downlink Rate</span>
            <span className="text-green-400">45.8 Gbps</span>
          </div>
          <div className="flex justify-between text-sm font-mono text-gray-500">
            <span>Encryption Status</span>
            <span className="text-blue-400">Quantum AES-256</span>
          </div>
        </div>
      </div>
    </div>
  );
}
