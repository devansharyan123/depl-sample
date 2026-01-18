const Menu = () => {
  const menuCategories = [
    {
      category: 'Appetizers',
      items: [
        {
          emoji: '🥖',
          name: 'Bruschetta',
          description: 'Grilled bread with fresh tomatoes, garlic, basil, and olive oil',
          price: '$12'
        },
        {
          emoji: '🥗',
          name: 'Caesar Salad',
          description: 'Fresh romaine lettuce, parmesan, croutons, classic dressing',
          price: '$14'
        },
        {
          emoji: '🦑',
          name: 'Calamari Fritti',
          description: 'Crispy fried squid served with lemon aioli',
          price: '$16'
        },
        {
          emoji: '🧀',
          name: 'Cheese Platter',
          description: 'Selection of artisan cheeses, crackers, honey, and fruit',
          price: '$22'
        }
      ]
    },
    {
      category: 'Main Courses',
      items: [
        {
          emoji: '🍝',
          name: 'Truffle Pasta',
          description: 'Fresh pasta with black truffle, cream, and aged parmesan cheese',
          price: '$32'
        },
        {
          emoji: '🥩',
          name: 'Prime Ribeye Steak',
          description: 'Premium aged beef with roasted vegetables and herb butter',
          price: '$48'
        },
        {
          emoji: '🦞',
          name: 'Lobster Risotto',
          description: 'Creamy arborio rice with fresh lobster meat and saffron',
          price: '$42'
        },
        {
          emoji: '🐟',
          name: 'Grilled Salmon',
          description: 'Atlantic salmon with lemon herb sauce and seasonal greens',
          price: '$36'
        },
        {
          emoji: '🍗',
          name: 'Herb Roasted Chicken',
          description: 'Free-range chicken with rosemary, garlic, and root vegetables',
          price: '$28'
        },
        {
          emoji: '🍤',
          name: 'Shrimp Scampi',
          description: 'Jumbo shrimp in white wine garlic butter sauce over linguine',
          price: '$34'
        }
      ]
    },
    {
      category: 'Pasta & Risotto',
      items: [
        {
          emoji: '🍝',
          name: 'Spaghetti Carbonara',
          description: 'Classic Roman pasta with bacon, egg yolk, and pecorino',
          price: '$24'
        },
        {
          emoji: '🍝',
          name: 'Penne Arrabbiata',
          description: 'Penne pasta in spicy tomato sauce with garlic and herbs',
          price: '$22'
        },
        {
          emoji: '🍝',
          name: 'Fettuccine Alfredo',
          description: 'Rich cream sauce with butter and parmesan cheese',
          price: '$24'
        },
        {
          emoji: '🍚',
          name: 'Mushroom Risotto',
          description: 'Creamy arborio rice with mixed mushrooms and truffle oil',
          price: '$26'
        }
      ]
    },
    {
      category: 'Vegetarian',
      items: [
        {
          emoji: '🥗',
          name: 'Quinoa Buddha Bowl',
          description: 'Quinoa, roasted vegetables, avocado, tahini dressing',
          price: '$20'
        },
        {
          emoji: '🍅',
          name: 'Margherita Pizza',
          description: 'Fresh mozzarella, tomatoes, basil on wood-fired crust',
          price: '$18'
        },
        {
          emoji: '🥬',
          name: 'Grilled Vegetable Stack',
          description: 'Layered grilled vegetables with balsamic reduction',
          price: '$22'
        },
        {
          emoji: '🧆',
          name: 'Eggplant Parmesan',
          description: 'Breaded eggplant with marinara and melted mozzarella',
          price: '$24'
        }
      ]
    },
    {
      category: 'Desserts',
      items: [
        {
          emoji: '🍰',
          name: 'Chocolate Soufflé',
          description: 'Warm chocolate soufflé with vanilla ice cream',
          price: '$14'
        },
        {
          emoji: '🍮',
          name: 'Crème Brûlée',
          description: 'Classic vanilla custard with caramelized sugar',
          price: '$12'
        },
        {
          emoji: '🍨',
          name: 'Gelato Selection',
          description: 'Choice of three flavors: vanilla, chocolate, pistachio, or berry',
          price: '$10'
        },
        {
          emoji: '🍰',
          name: 'New York Cheesecake',
          description: 'Rich cream cheese cake with berry compote',
          price: '$12'
        }
      ]
    },
    {
      category: 'Beverages',
      items: [
        {
          emoji: '🍷',
          name: 'House Wine',
          description: 'Red or White by the glass',
          price: '$12'
        },
        {
          emoji: '🍾',
          name: 'Premium Wine',
          description: 'Selection from our sommelier',
          price: '$15+'
        },
        {
          emoji: '☕',
          name: 'Espresso',
          description: 'Traditional Italian espresso',
          price: '$4'
        },
        {
          emoji: '🍹',
          name: 'Craft Cocktails',
          description: 'Ask your server for today\'s selections',
          price: '$14'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">Our Menu</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our selection of carefully crafted dishes prepared with the finest ingredients
          </p>
        </div>

        {menuCategories.map((category, categoryIndex) => (
          <div key={categoryIndex} className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 pb-2 border-b-4 border-orange-600">
              {category.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {category.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-4xl">{item.emoji}</span>
                        <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                      </div>
                      <p className="text-gray-600 ml-14">{item.description}</p>
                    </div>
                    <span className="text-2xl font-bold text-orange-600 ml-4">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-16 bg-gradient-to-br from-orange-600 to-amber-600 text-white p-10 rounded-2xl text-center shadow-xl">
          <h3 className="text-3xl font-bold mb-4">Special Dietary Requirements?</h3>
          <p className="text-lg mb-6">
            We're happy to accommodate vegetarian, vegan, and gluten-free options. 
            Please inform your server about any allergies or dietary restrictions.
          </p>
          <a
            href="tel:5551234567"
            className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 inline-block shadow-lg"
          >
            Call to Discuss
          </a>
        </div>
      </div>
    </div>
  );
};

export default Menu;
