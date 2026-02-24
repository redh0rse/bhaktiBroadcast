export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf",
    "https://images.unsplash.com/photo-1519741497674-611481863552",
    "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30",
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622",
  ]

  return (
    <div className="min-h-screen bg-black text-white py-20 px-6">
      <h1 className="text-5xl font-bold text-center mb-16">Event Gallery</h1>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {images.map((img, index) => (
          <div key={index} className="overflow-hidden rounded-xl">
            <img
              src={`${img}?auto=format&fit=crop&w=800&q=80`}
              className="hover:scale-110 transition duration-500"
              alt="event"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

