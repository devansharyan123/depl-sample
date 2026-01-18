const About = () => {
  return (
    <div className="min-h-screen bg-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">Our Story</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A passion for food, a commitment to excellence
          </p>
        </div>

        {/* Story Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-10 rounded-2xl shadow-lg">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Bella Tavola was born from a simple dream: to create a dining experience that combines 
              exceptional food with warm hospitality. Our founder, Chef Alessandro Romano, spent years 
              perfecting his craft in kitchens around the world before opening our doors in 2018.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Every dish on our menu tells a story - from our grandmother's secret pasta recipe to 
              our innovative fusion creations. We believe that great food brings people together and 
              creates lasting memories.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Today, we continue that tradition by sourcing the finest local ingredients and 
              preparing each dish with care and attention to detail. When you dine with us, you're 
              not just a customer - you're part of our family.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                emoji: '👨‍🍳',
                name: 'Chef Alessandro Romano',
                role: 'Owner & Head Chef',
                description: '25 years of culinary excellence and innovation'
              },
              {
                emoji: '👨‍🍳',
                name: 'Chef Maria Santos',
                role: 'Sous Chef',
                description: 'Pastry specialist with a passion for desserts'
              },
              {
                emoji: '👨‍💼',
                name: 'David Martinez',
                role: 'Restaurant Manager',
                description: 'Ensuring every guest has a perfect experience'
              }
            ].map((member, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 text-center"
              >
                <div className="text-7xl mb-4">{member.emoji}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-orange-600 font-semibold mb-3 text-lg">{member.role}</p>
                <p className="text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                emoji: '🌿',
                title: 'Fresh & Local',
                description: 'We partner with local farms for the freshest seasonal ingredients'
              },
              {
                emoji: '⭐',
                title: 'Quality First',
                description: 'Every ingredient meets our rigorous quality standards'
              },
              {
                emoji: '❤️',
                title: 'Made with Love',
                description: 'Every dish is prepared with passion and attention to detail'
              },
              {
                emoji: '♻️',
                title: 'Sustainable',
                description: 'Committed to environmentally responsible practices'
              }
            ].map((value, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-6xl mb-4">{value.emoji}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Awards Section */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">Recognition & Awards</h2>
          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                emoji: '🏆',
                award: 'Best Restaurant 2025',
                organization: 'Food Critics Association'
              },
              {
                emoji: '⭐',
                award: 'Five-Star Rating',
                organization: 'National Restaurant Guide'
              },
              {
                emoji: '🍷',
                award: 'Best Wine Selection',
                organization: 'Wine Enthusiast'
              },
              {
                emoji: '👨‍🍳',
                award: "Chef's Choice Award",
                organization: 'Culinary Institute'
              }
            ].map((award, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-100 to-amber-100 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <span className="text-5xl">{award.emoji}</span>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">{award.award}</h3>
                    <p className="text-gray-700">{award.organization}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery Section */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">Our Restaurant</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { emoji: '🏛️', label: 'Elegant Dining Room' },
              { emoji: '🕯️', label: 'Intimate Ambiance' },
              { emoji: '🍽️', label: 'Open Kitchen' },
              { emoji: '🌳', label: 'Garden Patio' },
              { emoji: '🍷', label: 'Wine Cellar' },
              { emoji: '🎵', label: 'Live Music Nights' }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-500 to-amber-600 text-white p-10 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 text-center"
              >
                <div className="text-7xl mb-4">{item.emoji}</div>
                <p className="text-xl font-semibold">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-orange-600 to-amber-600 text-white p-12 rounded-2xl text-center shadow-xl">
          <h2 className="text-4xl font-bold mb-4">Experience Bella Tavola</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Come visit us and discover why we're the neighborhood's favorite restaurant
          </p>
          <a
            href="/contact"
            className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 inline-block shadow-lg"
          >
            Reserve Your Table
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
