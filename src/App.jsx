import { Fragment } from 'react'
import React, { useState } from 'react';
import { Menu, X, Star, ArrowRight, Clock, Award } from 'lucide-react';

const App = () => {
  return (
    <Fragment>
      <Navbar />
      <SpecialDish />
      <MostPopularFoods />
      <HowItWorks />
      <CustomerReviews />
      <OrderNow />
      <Footer />
    </Fragment>
  );
};

export default App;


const Navbar = () => {

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1D1A39] via-[#451952] to-[#862549]"></div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#F39F5A] rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-80 h-80 bg-[#AE445A] rounded-full opacity-15 animate-bounce"></div>
        <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-[#E8BCB9] rounded-full opacity-20"></div>
      </div>

      {/* Content Wrapper */}
      <div className="relative z-10">
        {/* Navbar */}
        <nav className="backdrop-blur-sm bg-white/10 border-b border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-12 h-12 bg-gradient-to-r from-[#F39F5A] to-[#AE445A] rounded-xl flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">H</span>
                </div>
                <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#F39F5A] to-[#E8BCB9] bg-clip-text text-transparent">
                  Food
                </span>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex space-x-8">
                {['Home', 'Speciality', 'Popular', 'MostPopularFoods', 'Review', 'Order'].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-white/80 hover:text-[#F39F5A] transition-all duration-300 font-medium relative group"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#F39F5A] to-[#AE445A] group-hover:w-full transition-all duration-300"></span>
                  </a>
                ))}
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden text-white/80 hover:text-[#F39F5A] transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
              <div className="md:hidden mt-4 pb-4 space-y-3 backdrop-blur-sm bg-black/20 rounded-lg p-4">
                {['#Home', 'SpecialDish', 'MostPopularFoods', 'Gallery', 'Review', 'Order'].map((item) => (
                  <a
                    key={item}
                    href={item}
                    className="block text-white/80 hover:text-[#F39F5A] transition-colors py-2 font-medium"
                  >
                    {item}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-4 text-center md:text-left">
                {/* Badge */}
                <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                  <Award className="w-4 h-4 text-[#F39F5A]" />
                  <span className="text-white/90 text-sm font-medium">Award Winning Restaurant</span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-white via-[#E8BCB9] to-[#F39F5A] bg-clip-text text-transparent">
                    Food Made
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-[#F39F5A] to-[#AE445A] bg-clip-text text-transparent">
                    With Love
                  </span>
                </h1>

                <p className="text-lg text-white/70 leading-relaxed max-w-lg mx-auto md:mx-0">
                  Experience culinary excellence with our handcrafted dishes made from the finest ingredients.
                  Every bite tells a story of passion and dedication.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <button className="group relative px-8 py-4 bg-gradient-to-r from-[#F39F5A] to-[#AE445A] rounded-xl text-white font-semibold transition-all duration-300 hover:shadow-2xl hover:shadow-[#F39F5A]/25 hover:scale-105 cursor-pointer">
                    <span className="flex items-center space-x-2 cursor-pointer">
                      <button className='cursor-pointer'>Order Now</button>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </button>

                  <button className="px-8 py-4 border-2 border-white/30 text-white rounded-xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300 font-semibold cursor-pointer">
                    View Menu
                  </button>
                </div>

                {/* Stats */}
                <div className="flex justify-center md:justify-start space-x-8 pt-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#F39F5A]">500+</div>
                    <div className="text-white/60 text-sm">Happy Customers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#E8BCB9]">4.9</div>
                    <div className="flex items-center justify-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#F39F5A] text-[#F39F5A]" />
                      ))}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center text-2xl font-bold text-[#AE445A]">
                      <Clock className="w-6 h-6 mr-1" />
                      30m
                    </div>
                    <div className="text-white/60 text-sm">Delivery Time</div>
                  </div>
                </div>
              </div>

              {/* Right Content - Enhanced Food Image */}
              <div className="relative mt-8 md:mt-0">
                {/* Glowing Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#F39F5A]/30 to-[#AE445A]/30 rounded-full blur-3xl scale-150"></div>

                {/* Main Food Container */}
                <div className="relative z-10 group">
                  <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm border border-white/20 p-8">
                    <img
                      src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80"
                      alt="Delicious Gourmet Burger"
                      className="w-full max-w-md mx-auto drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-500 rounded-2xl"
                    />

                    {/* Floating Price Tag */}
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-[#F39F5A] to-[#AE445A] text-white px-4 py-2 rounded-full font-bold shadow-lg">
                      $12.99
                    </div>

                    {/* Floating Rating */}
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full flex items-center space-x-1 shadow-lg">
                      <Star className="w-4 h-4 fill-[#F39F5A] text-[#F39F5A]" />
                      <span className="text-sm font-semibold text-gray-800">4.8</span>
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-8 -left-8 w-24 h-24 bg-gradient-to-br from-[#E8BCB9] to-[#F39F5A] rounded-full opacity-60 animate-pulse"></div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#AE445A] to-[#862549] rounded-full opacity-40"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: "🚀", title: "Fast Delivery", desc: "Quick and reliable delivery to your doorstep" },
                { icon: "👨‍🍳", title: "Expert Chefs", desc: "Prepared by world-class culinary experts" },
                { icon: "🌟", title: "Premium Quality", desc: "Only the finest ingredients in every dish" }
              ].map((feature, index) => (
                <div key={index} className="group">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
                    <div className="text-4xl mb-4">{feature.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-white/70">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};


const SpecialDish = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const specialities = [
    {
      id: 1,
      title: "Classic Beef Burger",
      description: "Juicy grass-fed beef patty with fresh lettuce, tomato, pickles, and our signature sauce on a brioche bun. Served with crispy seasoned fries.",
      icon: "🍔",
      price: "$12.99",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      gradient: "from-[#F39F5A] to-[#AE445A]"
    },
    {
      id: 2,
      title: "Margherita Pizza",
      description: "Wood-fired pizza with fresh mozzarella, San Marzano tomatoes, basil leaves, and extra virgin olive oil on our handmade sourdough crust.",
      icon: "🍕",
      price: "$15.99",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      gradient: "from-[#AE445A] to-[#862549]"
    },
    {
      id: 3,
      title: "Artisan Gelato",
      description: "Creamy Italian-style gelato made fresh daily. Choose from vanilla bean, chocolate hazelnut, or seasonal fruit flavors. Served in a waffle cone.",
      icon: "🍦",
      price: "$6.99",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      gradient: "from-[#E8BCB9] to-[#F39F5A]"
    },
    {
      id: 4,
      title: "Fresh Smoothies",
      description: "Nutrient-packed smoothies made with organic fruits, yogurt, and superfoods. Available in tropical mango, berry blast, or green goddess varieties.",
      icon: "🥤",
      price: "$4.99",
      image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      gradient: "from-[#451952] to-[#AE445A]"
    },
    {
      id: 5,
      title: "Gourmet Cupcakes",
      description: "Moist vanilla or chocolate cupcakes topped with rich buttercream frosting and artisanal decorations. Perfect for celebrating special moments.",
      icon: "🧁",
      price: "$8.99",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      gradient: "from-[#862549] to-[#F39F5A]"
    },
    {
      id: 6,
      title: "Gourmet Pasta",
      description: "Handcrafted fresh pasta with rich truffle cream sauce, topped with parmesan shavings and wild mushrooms. A luxurious Italian experience in every bite.",
      icon: "🍝",
      price: "$18.99",
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d946?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      gradient: "from-[#451952] to-[#862549]"
    },
    {
      id: 7,
      title: "Craft Sushi Roll",
      description: "Premium sushi roll with fresh salmon, avocado, and cucumber, topped with spicy mayo and sesame seeds. Expertly prepared by our sushi master chef.",
      icon: "🍣",
      price: "$22.99",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      gradient: "from-[#AE445A] to-[#E8BCB9]"
    },
    {
      id: 8,
      title: "Artisan Tacos",
      description: "Three soft corn tortillas filled with slow-cooked carnitas, fresh pico de gallo, avocado crema, and cilantro. Authentic Mexican street food elevated.",
      icon: "🌮",
      price: "$14.99",
      image: "https://images.unsplash.com/photo-1565299585323-38174c264d96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      gradient: "from-[#F39F5A] to-[#AE445A]"
    }

  ];

  return (
    <section className="py-16 lg:py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1D1A39] via-[#451952] to-[#862549]"></div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-[#F39F5A] rounded-full opacity-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-16 w-48 h-48 bg-[#E8BCB9] rounded-full opacity-15"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 uppercase">
            <span className="text-gray-400">Our</span>{' '}
            <span className="bg-gradient-to-r from-[#F39F5A] to-[#AE445A] bg-clip-text text-transparent uppercase">
              Special Dishes
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#F39F5A] to-[#AE445A] mx-auto rounded-full"></div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {specialities.map((item, index) => (
            <div
              key={item.id}
              className="group relative"
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Main Card */}
              <div className={`
                relative h-80 sm:h-96 bg-white/10 backdrop-blur-sm rounded-2xl p-6 
                border border-white/20 transition-all duration-500 transform cursor-pointer
                ${hoveredCard === item.id
                  ? 'scale-105 bg-white/20 shadow-2xl shadow-[#F39F5A]/20'
                  : 'hover:scale-102 hover:bg-white/15'
                }
              `}>

                {/* Icon Container */}
                <div className={`
                  size-18 mx-auto mb-6 rounded-2xl flex items-center justify-center 
                  bg-gradient-to-r ${item.gradient} transform transition-all duration-500
                  ${hoveredCard === item.id ? 'scale-110 rotate-12' : ''}
                `}>
                  <span className="text-2xl">{item.icon}</span>
                </div>

                {/* Content */}
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-medium text-white group-hover:text-[#F39F5A] transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-md text-white/70 leading-relaxed line-clamp-4">
                    {item.description}
                  </p>

                  {/* Price Badge */}
                  <div className={`
                    inline-block px-14 py-5 my-2 rounded-full bg-gradient-to-r ${item.gradient} 
                    text-white font-semibold text-sm transform transition-all duration-300
                    ${hoveredCard === item.id ? 'scale-110' : ''}
                  `}>
                    {item.price}
                  </div>
                </div>

                {/* Hover Overlay with Image */}
                <div className={`
                  absolute inset-0 rounded-2xl transition-all duration-500 overflow-hidden
                  ${hoveredCard === item.id
                    ? 'opacity-100 transform scale-100'
                    : 'opacity-0 transform scale-95 pointer-events-none'
                  }
                `}>
                  {/* Image Background */}
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${item.image})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  </div>

                  {/* Overlay Content */}
                  <div className="relative h-full flex flex-col justify-end p-6 text-white">
                    <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-sm opacity-90 mb-4 line-clamp-3">
                        Fresh ingredients, expertly crafted for an unforgettable taste experience.
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-[#F39F5A]">{item.price}</span>
                        <button className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg text-sm font-semibold hover:bg-white/30 transition-colors">
                          Order Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Glow Effect */}
                <div className={`
                  absolute -inset-1 rounded-2xl bg-gradient-to-r ${item.gradient} opacity-0 
                  blur-xl transition-all duration-500 -z-10
                  ${hoveredCard === item.id ? 'opacity-30' : ''}
                `}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


const MostPopularFoods = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const popularFoods = [
    {
      id: 1,
      title: "Tasty Burger",
      price: "$5 - $20",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      gradient: "from-[#F39F5A] to-[#AE445A]"
    },
    {
      id: 2,
      title: "Tasty Cake",
      price: "$5 - $20",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      gradient: "from-[#AE445A] to-[#862549]"
    },
    {
      id: 3,
      title: "Tasty Sweets",
      price: "$5 - $20",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      gradient: "from-[#E8BCB9] to-[#F39F5A]"
    },
    {
      id: 4,
      title: "Tasty Muffin",
      price: "$5 - $20",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      gradient: "from-[#451952] to-[#AE445A]"
    },
    {
      id: 5,
      title: "Fresh Juice",
      price: "$5 - $20",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      gradient: "from-[#862549] to-[#F39F5A]"
    },
    {
      id: 6,
      title: "Fresh Salad",
      price: "$5 - $20",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      gradient: "from-[#1D1A39] to-[#451952]"
    }
  ];

  // Star Rating Component
  const StarRating = ({ rating, maxStars = 5 }) => {
    return (
      <div className="flex items-center justify-center space-x-1">
        {[...Array(maxStars)].map((_, index) => (
          <svg
            key={index}
            className={`w-4 h-4 ${index < Math.floor(rating)
              ? 'text-[#F39F5A] fill-current'
              : index < rating
                ? 'text-[#F39F5A] fill-current opacity-50'
                : 'text-gray-300 fill-current'
              }`}
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <section className="py-16 lg:py-24 relative overflow-hidden">
      {/* Background with Your Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1D1A39] via-[#451952] to-[#862549]"></div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-[#F39F5A] rounded-full opacity-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-16 w-48 h-48 bg-[#E8BCB9] rounded-full opacity-15"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 uppercase">
              <span className="bg-gradient-to-r from-[#F39F5A] to-[#AE445A] bg-clip-text text-transparent uppercase">
                Most popular foods
              </span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#F39F5A] to-[#AE445A] mx-auto rounded-full"></div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularFoods.map((food) => (
            <div
              key={food.id}
              className="relative group"
              onMouseEnter={() => setHoveredCard(food.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Main Card */}
              <div className={`
                relative bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden 
                border border-white/20 transition-all duration-500 transform
                ${hoveredCard === food.id
                  ? 'scale-105 bg-white/20 shadow-2xl shadow-[#F39F5A]/20'
                  : 'hover:scale-102 hover:bg-white/15'
                }
              `}>

                {/* Price Badge with Gradient */}
                <div className="absolute top-4 left-4 z-10">
                  <span className={`
                    bg-gradient-to-r ${food.gradient} text-white px-3 py-1 rounded-lg 
                    text-sm font-semibold shadow-lg transform transition-all duration-300
                    ${hoveredCard === food.id ? 'scale-110' : ''}
                  `}>
                    {food.price}
                  </span>
                </div>

                {/* Food Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={food.image}
                    alt={food.title}
                    className={`w-full h-full object-cover transition-all duration-500 ${hoveredCard === food.id ? 'scale-110 brightness-110' : 'scale-100'
                      }`}
                  />

                  {/* Gradient Overlay on Hover */}
                  <div className={`
                    absolute inset-0 bg-gradient-to-t ${food.gradient} opacity-0 
                    transition-opacity duration-500 mix-blend-overlay
                    ${hoveredCard === food.id ? 'opacity-30' : ''}
                  `}></div>
                </div>

                {/* Card Content */}
                <div className="p-6 text-center">
                  {/* Title */}
                  <h3 className={`
                    text-xl font-bold mb-3 transition-colors duration-300
                    ${hoveredCard === food.id
                      ? 'bg-gradient-to-r from-[#F39F5A] to-[#AE445A] bg-clip-text text-transparent'
                      : 'text-white'
                    }
                  `}>
                    {food.title}
                  </h3>

                  {/* Star Rating */}
                  <div className="mb-4">
                    <StarRating rating={food.rating} />
                  </div>

                  {/* Order Button with Gradient */}
                  <button className={`
                    w-full px-6 py-3 rounded-xl font-semibold transition-all duration-300 
                    transform hover:scale-105 bg-gradient-to-r ${food.gradient}
                    text-white hover:shadow-2xl hover:shadow-[#F39F5A]/25 cursor-pointer
                  `}>
                    Order Now
                  </button>
                </div>

                {/* Glow Effect */}
                <div className={`
                  absolute -inset-1 rounded-2xl bg-gradient-to-r ${food.gradient} opacity-0 
                  blur-xl transition-all duration-500 -z-10
                  ${hoveredCard === food.id ? 'opacity-30' : ''}
                `}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      title: "Choose Your",
      subtitle: "Favorite Food",
      icon: "🍕",
      description: "Browse our extensive menu and select from hundreds of delicious options",
      gradient: "from-[#F39F5A] to-[#AE445A]"
    },
    {
      id: 2,
      title: "Free And Fast",
      subtitle: "Delivery",
      icon: "🛵",
      description: "Our delivery team will bring your order to your doorstep quickly and safely",
      gradient: "from-[#AE445A] to-[#862549]"
    },
    {
      id: 3,
      title: "Easy Payment",
      subtitle: "Methods",
      icon: "💳",
      description: "Pay securely with multiple payment options including cards, digital wallets",
      gradient: "from-[#862549] to-[#451952]"
    },
    {
      id: 4,
      title: "And Finally, Enjoy",
      subtitle: "Your Food",
      icon: "😋",
      description: "Sit back, relax and enjoy your freshly prepared meal delivered hot",
      gradient: "from-[#451952] to-[#F39F5A]"
    }
  ];

  return (
    <section className="py-16 lg:py-24 relative overflow-hidden">
      {/* Background with Your Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1D1A39] via-[#451952] to-[#862549]"></div>

      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 w-40 h-40 bg-[#F39F5A] rounded-full opacity-10 animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-64 h-64 bg-[#E8BCB9] rounded-full opacity-15"></div>
      <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-[#AE445A] rounded-full opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 uppercase">
              <span className="bg-gradient-to-r from-[#F39F5A] to-[#AE445A] bg-clip-text text-transparent uppercase">
                How It Works
              </span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#F39F5A] to-[#AE445A] mx-auto rounded-full"></div>
          </div>
        </div>

        {/* Steps Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {steps.map((step, index) => (
            <div key={step.id} className="group relative">
              {/* Connecting Line (hidden on mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-white/30 to-transparent transform translate-x-4 z-0"></div>
              )}

              {/* Step Card */}
              <div className="relative text-center group-hover:transform group-hover:scale-105 transition-all duration-300">
                {/* Icon Circle */}
                <div className="relative mx-auto mb-6">
                  {/* Gradient Background Circle */}
                  <div className={`
                    size-28 mx-auto rounded-full bg-gradient-to-br ${step.gradient} 
                    flex items-center justify-center shadow-2xl relative z-10
                    group-hover:shadow-[#F39F5A]/30 group-hover:shadow-2xl transition-all duration-300
                  `}>
                    <span className="text-5xl inset-0">{step.icon}</span>
                  </div>

                  {/* Glow Effect */}
                  <div className={`
                    absolute inset-0 w-24 h-24 mx-auto rounded-full bg-gradient-to-br ${step.gradient} 
                    opacity-0 group-hover:opacity-40 blur-xl transition-all duration-300 -z-10
                  `}></div>

                  {/* Outer Ring */}
                  <div className={`
                    absolute inset-0 w-28 h-28 mx-auto rounded-full border-2 border-gradient-to-br 
                    opacity-30 group-hover:opacity-60 transition-all duration-300 -z-5
                    bg-gradient-to-br ${step.gradient} p-0.5
                  `}>
                    <div className="w-full h-full rounded-full bg-transparent"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  {/* Title */}
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-white/90 group-hover:text-white transition-colors duration-300">
                      {step.title}
                    </h3>
                    <h4 className={`
                      text-xl font-bold bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent
                      group-hover:scale-105 transition-transform duration-300 inline-block
                    `}>
                      {step.subtitle}
                    </h4>
                  </div>

                  {/* Description */}
                  <p className="text-white/70 text-sm leading-relaxed group-hover:text-white/90 transition-colors duration-300 max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>

                {/* Step Number */}
                <div className="absolute -top-2 -right-2 z-20">
                  <div className={`
                    w-8 h-8 rounded-full bg-gradient-to-r ${step.gradient} 
                    flex items-center justify-center text-white text-sm font-bold shadow-lg
                  `}>
                    {step.id}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="px-8 py-4 bg-gradient-to-r from-[#F39F5A] to-[#AE445A] rounded-xl text-white font-semibold transition-all duration-300 hover:shadow-2xl hover:shadow-[#F39F5A]/25 hover:scale-105">
              Start Ordering Now
            </button>
            <div className="flex items-center space-x-2 text-white/80">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">Free delivery on orders over $25</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


const CustomerReviews = () => {
  const reviews = [
    {
      id: 1,
      name: "John Deo",
      rating: 4,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b647?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      review: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Suspendisse Imperdiet Tempore Commodi. Quasi Soluta Perspiciatis Qui. A Debitis Numquam Beatae.",
      gradient: "from-[#F39F5A] to-[#AE445A]"
    },
    {
      id: 2,
      name: "John Deo",
      rating: 4,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      review: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Suspendisse Imperdiet Tempore Commodi. Quasi Soluta Perspiciatis Qui. A Debitis Numquam Beatae.",
      gradient: "from-[#AE445A] to-[#862549]"
    },
    {
      id: 3,
      name: "John Deo",
      rating: 4,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      review: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Suspendisse Imperdiet Tempore Commodi. Quasi Soluta Perspiciatis Qui. A Debitis Numquam Beatae.",
      gradient: "from-[#862549] to-[#451952]"
    }
  ];

  // Star Rating Component
  const StarRating = ({ rating, maxStars = 5, gradient }) => {
    return (
      <div className="flex items-center justify-center space-x-1 mb-4">
        {[...Array(maxStars)].map((_, index) => (
          <svg
            key={index}
            className={`w-5 h-5 ${index < rating
                ? 'text-red-500 fill-current'
                : 'text-gray-400 fill-current'
              }`}
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <section className="py-16 lg:py-24 relative overflow-hidden">
      {/* Background with Your Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1D1A39] via-[#451952] to-[#862549]"></div>

      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 w-40 h-40 bg-[#F39F5A] rounded-full opacity-10 animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-64 h-64 bg-[#E8BCB9] rounded-full opacity-15"></div>
      <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-[#AE445A] rounded-full opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 uppercase">

            <span className="bg-gradient-to-r from-[#F39F5A] to-[#AE445A] bg-clip-text text-transparent uppercase">
              Our Customer Reviews
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#F39F5A] to-[#AE445A] mx-auto rounded-full"></div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="group relative">
              {/* Review Card */}
              <div className="relative bg-gray-800 rounded-2xl p-8 h-full transition-all duration-500 hover:transform hover:scale-105">

                {/* Profile Picture - Positioned at top center, overlapping the card */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="relative">
                    {/* Gradient Border Ring */}
                    <div className={`
                      w-20 h-20 rounded-full bg-gradient-to-br ${review.gradient} p-1
                      group-hover:shadow-2xl group-hover:shadow-[#F39F5A]/30 transition-all duration-300
                    `}>
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>

                    {/* Glow Effect */}
                    <div className={`
                      absolute inset-0 w-20 h-20 rounded-full bg-gradient-to-br ${review.gradient} 
                      opacity-0 group-hover:opacity-40 blur-xl transition-all duration-300 -z-10
                    `}></div>
                  </div>
                </div>

                {/* Content - Starts below the profile picture */}
                <div className="pt-12 text-center">
                  {/* Name */}
                  <h3 className="text-xl font-bold text-white mb-4">
                    {review.name}
                  </h3>

                  {/* Star Rating */}
                  <StarRating rating={review.rating} gradient={review.gradient} />

                  {/* Review Text */}
                  <p className="text-white/80 text-sm leading-relaxed">
                    {review.review}
                  </p>
                </div>

                {/* Card Glow Effect on Hover */}
                <div className={`
                  absolute -inset-0.5 rounded-2xl bg-gradient-to-br ${review.gradient} opacity-0 
                  group-hover:opacity-30 blur-xl transition-all duration-500 -z-10
                `}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats Section */}
        <div className="text-center mt-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-[#F39F5A] to-[#AE445A] bg-clip-text text-transparent mb-2">
                10,000+
              </div>
              <div className="text-white/70 text-sm">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-[#AE445A] to-[#862549] bg-clip-text text-transparent mb-2">
                4.8/5
              </div>
              <div className="text-white/70 text-sm">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-[#862549] to-[#F39F5A] bg-clip-text text-transparent mb-2">
                98%
              </div>
              <div className="text-white/70 text-sm">Satisfied Reviews</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-[#F39F5A] to-[#AE445A] rounded-xl text-white font-semibold transition-all duration-300 hover:shadow-2xl hover:shadow-[#F39F5A]/25 hover:scale-105">
            Read More Reviews
          </button>
        </div>
      </div>
    </section>
  );
};


const OrderNow = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    foodName: '',
    address: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Order submitted:', formData);
    // Handle form submission here
  };

  return (
    <section className="py-16 lg:py-24 relative overflow-hidden">
      {/* Background with Your Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1D1A39] via-[#451952] to-[#862549]"></div>

      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 w-40 h-40 bg-[#F39F5A] rounded-full opacity-10 animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-64 h-64 bg-[#E8BCB9] rounded-full opacity-15"></div>
      <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-[#AE445A] rounded-full opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
           <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 uppercase">

            <span className="bg-gradient-to-r from-[#F39F5A] to-[#AE445A] bg-clip-text text-transparent uppercase">
             order now
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#F39F5A] to-[#AE445A] mx-auto rounded-full"></div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Restaurant Image */}
          <div className="relative group">
            <div className="relative overflow-hidden rounded-3xl">
              {/* Image with Gradient Overlay */}
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Professional Waitress"
                  className="w-full h-[500px] lg:h-[600px] object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              </div>

              {/* Floating Elements */}
              <div className="absolute top-8 right-8 bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-white">
                <div className="text-2xl font-bold">⭐ 4.9</div>
                <div className="text-sm opacity-90">Rating</div>
              </div>

              <div className="absolute bottom-8 left-8 bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-white">
                <div className="text-2xl font-bold">🚚 30min</div>
                <div className="text-sm opacity-90">Delivery</div>
              </div>
            </div>

            {/* Card Glow Effect */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#F39F5A] to-[#AE445A] opacity-0 group-hover:opacity-30 blur-xl transition-all duration-500 -z-10"></div>
          </div>

          {/* Right Side - Order Form */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 lg:p-10 border border-white/20">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* First Row - Name and Email */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-white/90 text-sm font-medium">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="name"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#F39F5A] focus:border-transparent transition-all duration-300"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-white/90 text-sm font-medium">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="email"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#F39F5A] focus:border-transparent transition-all duration-300"
                    required
                  />
                </div>
              </div>

              {/* Second Row - Number and Food Name */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-white/90 text-sm font-medium">Phone Number</label>
                  <input
                    type="tel"
                    name="number"
                    value={formData.number}
                    onChange={handleInputChange}
                    placeholder="number"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#F39F5A] focus:border-transparent transition-all duration-300"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-white/90 text-sm font-medium">Food Name</label>
                  <input
                    type="text"
                    name="foodName"
                    value={formData.foodName}
                    onChange={handleInputChange}
                    placeholder="food name"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#F39F5A] focus:border-transparent transition-all duration-300"
                    required
                  />
                </div>
              </div>

              {/* Third Row - Address (Full Width) */}
              <div className="space-y-2">
                <label className="text-white/90 text-sm font-medium">Delivery Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="address"
                  rows="4"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#F39F5A] focus:border-transparent transition-all duration-300 resize-none"
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#F39F5A] to-[#AE445A] text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#F39F5A]/25 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#F39F5A] focus:ring-offset-2 focus:ring-offset-transparent"
                >
                  Order Now
                </button>
              </div>
            </form>

            {/* Additional Information */}
            <div className="mt-8 pt-8 border-t border-white/20">
              <div className="grid sm:grid-cols-2 gap-6 text-center">
                <div className="flex items-center justify-center space-x-2 text-white/80">
                  <span className="text-2xl">🚚</span>
                  <div>
                    <div className="font-semibold text-white">Free Delivery</div>
                    <div className="text-sm">On orders over $25</div>
                  </div>
                </div>

                <div className="flex items-center justify-center space-x-2 text-white/80">
                  <span className="text-2xl">⏰</span>
                  <div>
                    <div className="font-semibold text-white">Quick Service</div>
                    <div className="text-sm">30 min or less</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


const Footer = () => {
  const socialLinks = [
    {
      name: 'Facebook',
      url: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    {
      name: 'Twitter',
      url: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987c6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.73-3.016-1.8L4.27 17.33c.568 1.07 1.719 1.8 3.016 1.8h7.135c1.297 0 2.448-.73 3.016-1.8l1.163-2.142c-.568-1.07-1.719-1.8-3.016-1.8H8.449z"/>
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      url: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    },
    {
      name: 'Pinterest',
      url: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.111.221.082.343-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z"/>
        </svg>
      )
    }
  ];

  return (
    <footer className="relative py-8 overflow-hidden">
      {/* Background with Your Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1D1A39] via-[#451952] to-[#862549]"></div>
      
      {/* Subtle decorative elements */}
      <div className="absolute top-0 left-1/4 w-32 h-32 bg-[#F39F5A] rounded-full opacity-5 blur-2xl"></div>
      <div className="absolute bottom-0 right-1/3 w-24 h-24 bg-[#E8BCB9] rounded-full opacity-5 blur-2xl"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center space-y-6">
          
          {/* Social Media Links */}
          <div className="flex items-center justify-center space-x-4 sm:space-x-6">
            {socialLinks.map((social, index) => (
              <a
                key={social.name}
                href={social.url}
                className="group relative"
                aria-label={social.name}
              >
                {/* Social Icon Button */}
                <div className="relative p-3 border-2 border-[#AE445A] rounded-lg text-white/80 hover:text-white transition-all duration-300 hover:border-[#F39F5A] hover:bg-[#F39F5A]/10 group-hover:scale-110">
                  {social.icon}
                  
                  {/* Gradient glow effect on hover */}
                  <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-[#F39F5A] to-[#AE445A] opacity-0 group-hover:opacity-30 blur-sm transition-all duration-300 -z-10"></div>
                </div>
                
                {/* Social name tooltip */}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs text-white/60 bg-black/30 px-2 py-1 rounded whitespace-nowrap">
                    {social.name}
                  </span>
                </div>
              </a>
            ))}
          </div>
          
          {/* Copyright Text */}
          <div className="text-center">
            <p className="text-white/70 text-sm">
              Created By{' '}
              <span className="bg-gradient-to-r from-[#F39F5A] to-[#AE445A] bg-clip-text text-transparent font-semibold">
                Mr. Web Designer
              </span>
              {' '}| All Rights Reserved!
            </p>
          </div>
          
          {/* Decorative dot */}
          <div className="w-2 h-2 bg-gradient-to-r from-[#F39F5A] to-[#AE445A] rounded-full opacity-60"></div>
        </div>
      </div>
    </footer>
  );
};