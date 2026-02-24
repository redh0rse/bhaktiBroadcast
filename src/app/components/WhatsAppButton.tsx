"use client"

export default function WhatsAppButton() {
  const phoneNumber = "919073437102" // without +
  const message = encodeURIComponent(
    "Hello BhaktiBroadcast, I would like to get quick information about your event services."
  )

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <div className="relative">
        {/* Pulse Glow */}
        <span className="absolute inset-0 rounded-full bg-green-500 opacity-75 blur-xl animate-pulse"></span>

        {/* Main Button */}
        <div className="relative bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110">

          {/* WhatsApp SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            fill="white"
            className="w-6 h-6"
            >
            <path d="M16 .396C7.163.396 0 7.56 0 16.396c0 2.89.755 5.706 2.188 8.197L0 32l7.632-2.153A15.94 15.94 0 0016 32c8.837 0 16-7.164 16-16.004C32 7.56 24.837.396 16 .396zm0 29.185c-2.62 0-5.18-.704-7.4-2.04l-.53-.316-4.53 1.276 1.208-4.41-.345-.548A13.95 13.95 0 012.05 16.396c0-7.684 6.266-13.95 13.95-13.95 7.684 0 13.95 6.266 13.95 13.95 0 7.684-6.266 13.95-13.95 13.95zm7.646-10.42c-.418-.21-2.475-1.22-2.86-1.36-.386-.14-.667-.21-.948.21-.28.418-1.087 1.36-1.333 1.64-.246.28-.49.314-.908.104-.418-.21-1.766-.65-3.363-2.07-1.242-1.105-2.08-2.47-2.326-2.888-.245-.418-.026-.643.184-.853.188-.187.418-.49.627-.734.21-.246.28-.418.418-.697.14-.28.07-.523-.035-.734-.104-.21-.948-2.286-1.3-3.135-.34-.817-.687-.707-.948-.72-.245-.013-.523-.016-.8-.016-.28 0-.734.104-1.12.523-.385.418-1.472 1.44-1.472 3.51 0 2.07 1.507 4.07 1.716 4.35.21.28 2.97 4.537 7.2 6.36 1.006.434 1.79.693 2.4.886 1.01.32 1.93.275 2.657.167.81-.12 2.475-1.01 2.825-1.986.35-.977.35-1.813.246-1.986-.105-.173-.386-.28-.804-.49z" />
          </svg>

        </div>
      </div>
    </a>
  )
}
