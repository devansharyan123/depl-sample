import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-orange-600 via-orange-500 to-amber-600">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg">
            Welcome to Bella Tavola
          </h1>
          <p className="text-xl md:text-2xl mb-8 drop-shadow-md">
            Experience culinary excellence with dishes crafted from the finest ingredients and served with passion
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              View Our Menu
            </Link>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-orange-600 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4">
            Why Choose Bella Tavola?
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg max-w-2xl mx-auto">
            We're committed to providing an unforgettable dining experience
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl hover:shadow-2xl transition-shadow bg-gradient-to-br from-orange-50 to-amber-50">
              <div className="text-6xl mb-4">👨‍🍳</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Expert Chefs</h3>
              <p className="text-gray-600">
                Our master chefs bring decades of culinary expertise and creativity to every dish
              </p>
            </div>

            <div className="text-center p-8 rounded-xl hover:shadow-2xl transition-shadow bg-gradient-to-br from-orange-50 to-amber-50">
              <div className="text-6xl mb-4">🌿</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Fresh Ingredients</h3>
              <p className="text-gray-600">
                We source only the finest, locally-grown organic ingredients daily for peak freshness
              </p>
            </div>

            <div className="text-center p-8 rounded-xl hover:shadow-2xl transition-shadow bg-gradient-to-br from-orange-50 to-amber-50">
              <div className="text-6xl mb-4">⭐</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Premium Quality</h3>
              <p className="text-gray-600">
                Every detail matters - from presentation to taste, we maintain the highest standards
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Dishes Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4">
            Signature Dishes
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg max-w-2xl mx-auto">
            Discover our most beloved culinary creations
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                emoji: '🍝',
                name: 'Truffle Pasta',
                description: 'Fresh pasta with black truffle, cream, and aged parmesan',
                price: '$32'
              },
              {
                emoji: '🥩',
                name: 'Prime Ribeye',
                description: 'Premium aged beef with roasted vegetables and herb butter',
                price: '$48'
              },
              {
                emoji: '🦞',
                name: 'Lobster Risotto',
                description: 'Creamy arborio rice with fresh lobster and saffron',
                price: '$42'
              },
              {
                emoji: '🐟',
                name: 'Grilled Salmon',
                description: 'Atlantic salmon with lemon herb sauce and seasonal greens',
                price: '$36'
              },
              {
                emoji: '🥗',
                name: 'Caesar Salad',
                description: 'Fresh romaine, parmesan, croutons, classic caesar dressing',
                price: '$16'
              },
              {
                emoji: '🍰',
                name: 'Chocolate Soufflé',
                description: 'Warm chocolate soufflé with vanilla ice cream',
                price: '$14'
              }
            ].map((dish, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl transition-all transform hover:-translate-y-1"
              >
                <div className="text-5xl mb-4">{dish.emoji}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{dish.name}</h3>
                <p className="text-gray-600 mb-4">{dish.description}</p>
                <p className="text-2xl font-bold text-orange-600">{dish.price}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-block shadow-lg"
            >
              See Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4">
            What Our Guests Say
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Don't just take our word for it
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                rating: 5,
                review: 'Absolutely incredible! The food was perfection and the service was impeccable. Best restaurant in the city!'
              },
              {
                name: 'Michael Chen',
                rating: 5,
                review: 'The ambiance is romantic and the food is divine. The truffle pasta alone is worth the visit. Highly recommend!'
              },
              {
                name: 'Emma Davis',
                rating: 5,
                review: 'A true gem! Authentic flavors, generous portions, and the staff made us feel like family. Will definitely return!'
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-500 text-2xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.review}"</p>
                <p className="font-bold text-gray-900">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-orange-600 to-amber-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready for an Unforgettable Experience?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Reserve your table today and let us create a memorable dining experience for you
          </p>
          <Link
            to="/contact"
            className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-block shadow-lg"
          >
            Book Your Table Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
