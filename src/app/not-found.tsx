export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B0F14] text-[#E5E7EB] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-[#22D3EE] mb-4">404 - Page Not Found</h1>
        <p className="text-gray-400 mb-8">The page you're looking for doesn't exist.</p>
        <a href="/" className="bg-[#22D3EE] text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#1AB8CC] transition-colors">
          Go Home
        </a>
      </div>
    </div>
  )
}