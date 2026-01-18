import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">Contact Us</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Reserve your table or get in touch with us
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Get In Touch</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl">📍</div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Address</h3>
                  <p className="text-gray-600">
                    123 Gourmet Street<br />
                    Food City, FC 12345<br />
                    United States
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl">📞</div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Phone</h3>
                  <p className="text-gray-600">
                    <a href="tel:5551234567" className="hover:text-orange-600 transition-colors">
                      (555) 123-4567
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl">✉️</div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Email</h3>
                  <p className="text-gray-600">
                    <a href="mailto:info@bellatavola.com" className="hover:text-orange-600 transition-colors">
                      info@bellatavola.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl">🕐</div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Hours</h3>
                  <ul className="text-gray-600 space-y-1">
                    <li>Monday - Friday: 11:00 AM - 10:00 PM</li>
                    <li>Saturday: 12:00 PM - 11:00 PM</li>
                    <li>Sunday: 12:00 PM - 9:00 PM</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-8 bg-gradient-to-br from-orange-200 to-amber-200 h-64 rounded-2xl flex items-center justify-center shadow-lg">
              <div className="text-center">
                <div className="text-7xl mb-3">🗺️</div>
                <p className="text-gray-700 font-bold text-xl">Interactive Map</p>
                <p className="text-gray-600">Location Preview</p>
              </div>
            </div>
          </div>

          {/* Reservation Form */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Make a Reservation</h2>
            
            {submitted ? (
              <div className="bg-green-50 border-2 border-green-500 text-green-800 p-8 rounded-2xl text-center shadow-lg">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-2xl font-bold mb-3">Reservation Received!</h3>
                <p className="text-lg">We'll confirm your booking shortly via email.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-600 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-600 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-600 transition-colors"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label htmlFor="guests" className="block text-gray-700 font-semibold mb-2">
                      Number of Guests *
                    </label>
                    <select
                      id="guests"
                      name="guests"
                      required
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-600 transition-colors"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                      <option value="9+">9+ Guests</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="date" className="block text-gray-700 font-semibold mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="time" className="block text-gray-700 font-semibold mb-2">
                      Time *
                    </label>
                    <select
                      id="time"
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-600 transition-colors"
                    >
                      <option value="">Select a time</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="11:30">11:30 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="12:30">12:30 PM</option>
                      <option value="13:00">1:00 PM</option>
                      <option value="13:30">1:30 PM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="17:00">5:00 PM</option>
                      <option value="17:30">5:30 PM</option>
                      <option value="18:00">6:00 PM</option>
                      <option value="18:30">6:30 PM</option>
                      <option value="19:00">7:00 PM</option>
                      <option value="19:30">7:30 PM</option>
                      <option value="20:00">8:00 PM</option>
                      <option value="20:30">8:30 PM</option>
                      <option value="21:00">9:00 PM</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                    Special Requests
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-600 transition-colors"
                    placeholder="Any dietary restrictions, allergies, or special occasions?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-6 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg"
                >
                  Reserve Table
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-orange-100 to-amber-100 p-10 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold text-gray-800 mb-4 text-center">
              Private Events & Catering
            </h3>
            <p className="text-gray-700 text-center mb-6 text-lg">
              Planning a special event? We offer private dining rooms and full catering services 
              for weddings, corporate events, and celebrations of all kinds.
            </p>
            <div className="text-center">
              <a
                href="mailto:events@bellatavola.com"
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 inline-block shadow-lg"
              >
                Inquire About Events
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
