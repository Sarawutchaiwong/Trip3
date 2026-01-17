import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const destinations = [
    { name: "Chiang Mai", image: "/img/shutterstock_249672346.jpg", description: "Northern Thailand's cultural capital." },
    { name: "Phuket", image: "/img/shutterstock_249672346.jpg", description: "Beautiful beaches and vibrant nightlife." },
    { name: "Bangkok", image: "/img/shutterstock_249672346.jpg", description: "Bustling metropolis with rich history." },
    { name: "Pai", image: "/img/shutterstock_249672346.jpg", description: "Laid-back town in the mountains." },
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center">
        <Image
          src="/img/shutterstock_249672346.jpg" // Using the previous background image as a placeholder
          alt="Hero Background"
          layout="fill"
          objectFit="cover"
          quality={100}
          className="z-0"
        />
        <div className="absolute inset-0 bg-black opacity-50 z-10"></div> {/* Overlay for better text readability */}
        <div className="z-20 text-center text-white p-4">
          <h1 className="text-5xl font-bold mb-4">Discover Your Next Adventure</h1>
          <p className="text-xl mb-8">Explore amazing destinations and plan your perfect trip.</p>
          <div className="flex justify-center mb-8">
            <input
              type="text"
              placeholder="Search destinations..."
              className="p-3 rounded-l-lg w-full max-w-md text-gray-800 focus:outline-none"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-r-lg">
              Search
            </button>
          </div>
          <Link href="/products" passHref>
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300">
              Explore Destinations
            </button>
          </Link>
        </div>
      </div>

      {/* Destination Showcase */}
      <section className="container mx-auto py-16 px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Popular Destinations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((destination, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105">
              <Image
                src={destination.image}
                alt={destination.name}
                width={400}
                height={250}
                objectFit="cover"
                className="w-full h-48"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{destination.name}</h3>
                <p className="text-gray-700">{destination.description}</p>
                <Link href={`/destinations/${destination.name.toLowerCase().replace(/\s/g, '-')}`} passHref>
                  <button className="mt-4 inline-block bg-blue-500 hover:bg-blue-600 text-white text-sm font-bold py-2 px-4 rounded-full transition duration-300">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Map Teaser Section */}
      <section className="bg-gray-100 py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-gray-800">Explore Our Interactive Map</h2>
          <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
            Discover hidden gems and plan your routes with our comprehensive interactive map.
          </p>
          <div className="relative w-full max-w-4xl mx-auto rounded-lg shadow-xl overflow-hidden mb-12">
            <Image
              src="/Maps/CNX.png" // Static map image
              alt="Chiang Mai Map Preview"
              width={1000}
              height={600}
              layout="responsive"
              objectFit="cover"
            />
          </div>
          <Link href="/maps" passHref>
            <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-10 rounded-full shadow-lg transition duration-300 text-lg">
              Go to Interactive Map
            </button>
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">What Our Travelers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300">
              <p className="text-gray-700 italic mb-4">"This website made planning our trip so easy and enjoyable! The destination recommendations were spot on."</p>
              <p className="text-gray-900 font-semibold">- Jane Doe, Adventure Seeker</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300">
              <p className="text-gray-700 italic mb-4">"The interactive map was a game-changer. We found so many amazing places we would have missed otherwise."</p>
              <p className="text-gray-900 font-semibold">- John Smith, Avid Traveler</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300">
              <p className="text-gray-700 italic mb-4">"A truly unique and inspiring platform. I'm already planning my next journey with them!"</p>
              <p className="text-gray-900 font-semibold">- Emily White, Wanderlust</p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog/Guide Section */}
      <section className="bg-gray-100 py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Travel Guides & Blog</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition duration-300 hover:scale-105">
              <Image
                src="/img/shutterstock_249672346.jpg"
                alt="Blog Post 1"
                width={400}
                height={250}
                objectFit="cover"
                className="w-full h-48"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Top 10 Must-Visit Places in Thailand</h3>
                <p className="text-gray-700 text-sm mb-4">Discover the best of Thailand, from bustling cities to serene beaches.</p>
                <Link href="/blog/top-10-thailand" passHref>
                  <button className="text-blue-600 hover:text-blue-800 font-semibold text-sm">Read More &rarr;</button>
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition duration-300 hover:scale-105">
              <Image
                src="/img/shutterstock_249672346.jpg"
                alt="Blog Post 2"
                width={400}
                height={250}
                objectFit="cover"
                className="w-full h-48"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">A Backpacker's Guide to Southeast Asia</h3>
                <p className="text-gray-700 text-sm mb-4">Tips and tricks for an unforgettable journey through Southeast Asia.</p>
                <Link href="/blog/backpackers-guide" passHref>
                  <button className="text-blue-600 hover:text-blue-800 font-semibold text-sm">Read More &rarr;</button>
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition duration-300 hover:scale-105">
              <Image
                src="/img/shutterstock_249672346.jpg"
                alt="Blog Post 3"
                width={400}
                height={250}
                objectFit="cover"
                className="w-full h-48"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Hidden Beaches of Southern Thailand</h3>
                <p className="text-gray-700 text-sm mb-4">Escape the crowds and find your perfect paradise on these secluded beaches.</p>
                <Link href="/blog/hidden-beaches" passHref>
                  <button className="text-blue-600 hover:text-blue-800 font-semibold text-sm">Read More &rarr;</button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <p>&copy; 2023 TravelApp. All rights reserved.</p>
          <div className="flex justify-center space-x-4 mt-4">
            <Link href="/about" className="hover:text-blue-400">About Us</Link>
            <Link href="/contact" className="hover:text-blue-400">Contact</Link>
            <Link href="/privacy" className="hover:text-blue-400">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
