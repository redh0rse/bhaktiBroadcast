export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-2xl font-bold">
            Bhakti<span className="text-blue-400">Broadcast</span>
          </h2>
          <p className="mt-4 text-gray-400">
            Make your event eternal through our lens.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Wedding Planning</li>
            <li>Birthday Parties</li>
            <li>Decoration</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <p className="text-gray-400">+91 1548932222</p>
          <p className="text-gray-400">user@gmail.com</p>
        </div>
      </div>

      <div className="text-center py-4 border-t border-white/10 text-gray-500 text-sm">
        © {new Date().getFullYear()} BhaktiBroadcast. All rights reserved.
      </div>
    </footer>
  )
}
