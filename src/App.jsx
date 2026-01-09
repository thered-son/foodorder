import React, { useState, useEffect } from 'react';
import { Menu, Clock, Utensils, Star, Phone, MapPin, ChevronRight, Plus, Edit, Trash, Save, X, ShoppingBag, User, LogIn, LogOut } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('menu');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminMode, setAdminMode] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [newItem, setNewItem] = useState({
    category: 'Breakfast',
    name: '',
    price: '',
    description: '',
    image: 'https://placehold.co/300x200/FFD700/FFFFFF?text=Food+Image'
  });

  // Mock data for menu items with Kenyan foods and actual food images
  const [menuItems, setMenuItems] = useState([
    {
      category: 'Breakfast',
      items: [
        { id: 1, name: 'Mandazi & Tea', price: 'Ksh 150', description: 'Freshly fried mandazi with hot tea', image: 'https://images.unsplash.com/photo-1603948559795-8a9b652e38f7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' },
        { id: 2, name: 'Ugali & Sukuma Wiki', price: 'Ksh 200', description: 'Traditional maize meal with collard greens', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' },
        { id: 3, name: 'Chapati & Eggs', price: 'Ksh 180', description: 'Flaky chapati with scrambled eggs', image: 'https://images.unsplash.com/photo-1588508065126-5677c0592845?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' }
      ]
    },
    {
      category: 'Lunch',
      items: [
        { id: 4, name: 'Nyama Choma & Kachumbari', price: 'Ksh 450', description: 'Grilled meat with fresh tomato salad', image: 'https://images.unsplash.com/photo-1595002615514-c47287357437?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' },
        { id: 5, name: 'Rice & Stew', price: 'Ksh 250', description: 'Steamed rice with vegetable or meat stew', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' },
        { id: 6, name: 'Pilau', price: 'Ksh 300', description: 'Spiced rice with meat and vegetables', image: 'https://images.unsplash.com/photo-1565299554048-8174172a927b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' }
      ]
    },
    {
      category: 'Dinner',
      items: [
        { id: 7, name: 'Githeri', price: 'Ksh 220', description: 'Mixed beans and corn cooked together', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' },
        { id: 8, name: 'Fish & Chips', price: 'Ksh 400', description: 'Crispy fish with fries (International)', image: 'https://images.unsplash.com/photo-1570197774072-063662464180?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' },
        { id: 9, name: 'Biryani', price: 'Ksh 350', description: 'Spiced rice with chicken or beef', image: 'https://images.unsplash.com/photo-1565299554048-8174172a927b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' }
      ]
    },
    {
      category: 'Supper',
      items: [
        { id: 10, name: 'Samosas & Tea', price: 'Ksh 120', description: 'Crispy samosas with hot tea', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' },
        { id: 11, name: 'Chips Mayai', price: 'Ksh 200', description: 'French fries with egg omelette', image: 'https://images.unsplash.com/photo-1588508065126-5677c0592845?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' },
        { id: 12, name: 'Hamburger', price: 'Ksh 250', description: 'Beef patty with lettuce and tomato (International)', image: 'https://images.unsplash.com/photo-1570197774072-063662464180?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' }
      ]
    }
  ]);

  const handleAddItem = () => {
    if (!newItem.name || !newItem.price || !newItem.description) return;
    
    const newId = Date.now();
    const updatedMenu = menuItems.map(category => {
      if (category.category === newItem.category) {
        return {
          ...category,
          items: [...category.items, { ...newItem, id: newId }]
        };
      }
      return category;
    });
    
    setMenuItems(updatedMenu);
    setNewItem({
      category: 'Breakfast',
      name: '',
      price: '',
      description: '',
      image: 'https://placehold.co/300x200/FFD700/FFFFFF?text=Food+Image'
    });
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
  };

  const handleUpdateItem = () => {
    if (!editingItem) return;
    
    const updatedMenu = menuItems.map(category => {
      if (category.category === editingItem.category) {
        return {
          ...category,
          items: category.items.map(item => 
            item.id === editingItem.id ? editingItem : item
          )
        };
      }
      return category;
    });
    
    setMenuItems(updatedMenu);
    setEditingItem(null);
  };

  const handleDeleteItem = (categoryId, itemId) => {
    const updatedMenu = menuItems.map(category => {
      if (category.category === categoryId) {
        return {
          ...category,
          items: category.items.filter(item => item.id !== itemId)
        };
      }
      return category;
    });
    
    setMenuItems(updatedMenu);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setAdminMode(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAdminMode(false);
    setEditingItem(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src="https://placehold.co/120x120/FFD700/FFFFFF?text=Queens+Logo" 
                alt="Queens Hotel Logo" 
                className="w-12 h-12 rounded-full"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Queens Hotel</h1>
                <p className="text-sm text-gray-600">Kiambu, Thika • Always Open</p>
              </div>
            </div>
            
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a 
                href="#menu" 
                className={`text-gray-700 hover:text-amber-600 font-medium transition-colors ${activeTab === 'menu' ? 'border-b-2 border-amber-600' : ''}`}
                onClick={() => setActiveTab('menu')}
              >
                Menu
              </a>
              <a 
                href="#about" 
                className={`text-gray-700 hover:text-amber-600 font-medium transition-colors ${activeTab === 'about' ? 'border-b-2 border-amber-600' : ''}`}
                onClick={() => setActiveTab('about')}
              >
                About
              </a>
              <a 
                href="#contact" 
                className={`text-gray-700 hover:text-amber-600 font-medium transition-colors ${activeTab === 'contact' ? 'border-b-2 border-amber-600' : ''}`}
                onClick={() => setActiveTab('contact')}
              >
                Contact
              </a>
              <a 
                href="#hours" 
                className={`text-gray-700 hover:text-amber-600 font-medium transition-colors ${activeTab === 'hours' ? 'border-b-2 border-amber-600' : ''}`}
                onClick={() => setActiveTab('hours')}
              >
                Hours
              </a>
              
              {isLoggedIn ? (
                <button 
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-red-600 hover:text-red-700 font-medium"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              ) : (
                <button 
                  onClick={handleLogin}
                  className="flex items-center space-x-1 text-gray-700 hover:text-amber-600 font-medium"
                >
                  <LogIn className="w-5 h-5" />
                  <span>Login</span>
                </button>
              )}
            </nav>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="container mx-auto px-4 py-4 space-y-3">
              <a 
                href="#menu" 
                className={`block py-2 text-gray-700 hover:text-amber-600 font-medium ${activeTab === 'menu' ? 'border-l-4 border-amber-600 pl-3' : ''}`}
                onClick={() => {setActiveTab('menu'); setIsMenuOpen(false);}}
              >
                Menu
              </a>
              <a 
                href="#about" 
                className={`block py-2 text-gray-700 hover:text-amber-600 font-medium ${activeTab === 'about' ? 'border-l-4 border-amber-600 pl-3' : ''}`}
                onClick={() => {setActiveTab('about'); setIsMenuOpen(false);}}
              >
                About
              </a>
              <a 
                href="#contact" 
                className={`block py-2 text-gray-700 hover:text-amber-600 font-medium ${activeTab === 'contact' ? 'border-l-4 border-amber-600 pl-3' : ''}`}
                onClick={() => {setActiveTab('contact'); setIsMenuOpen(false);}}
              >
                Contact
              </a>
              <a 
                href="#hours" 
                className={`block py-2 text-gray-700 hover:text-amber-600 font-medium ${activeTab === 'hours' ? 'border-l-4 border-amber-600 pl-3' : ''}`}
                onClick={() => {setActiveTab('hours'); setIsMenuOpen(false);}}
              >
                Hours
              </a>
              
              {isLoggedIn ? (
                <button 
                  onClick={handleLogout}
                  className="block w-full text-left py-2 text-red-600 hover:text-red-700 font-medium"
                >
                  Logout
                </button>
              ) : (
                <button 
                  onClick={handleLogin}
                  className="block w-full text-left py-2 text-gray-700 hover:text-amber-600 font-medium"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-700 to-amber-900 text-white">
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="max-w-3xl mx-auto">
            <img 
              src="https://placehold.co/400x200/FFD700/FFFFFF?text=Queens+Hotel+Logo" 
              alt="Queens Hotel Logo" 
              className="mx-auto mb-6 w-64"
            />
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Queens Hotel
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Serving the finest Kenyan & International cuisine 24/7 - Breakfast, Lunch, Dinner & Supper
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-white text-amber-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors flex items-center">
                View Our Menu
                <ChevronRight className="ml-2 w-5 h-5" />
              </button>
              <div className="flex items-center space-x-2 bg-black bg-opacity-30 px-4 py-2 rounded-full">
                <Clock className="w-5 h-5" />
                <span className="font-medium">Open 24 Hours</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Why Choose Queens Hotel?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience exceptional service and delicious food around the clock
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Utensils className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">All-Day Dining</h3>
              <p className="text-gray-600">
                From sunrise mandazi to midnight samosas, we've got you covered 24/7
              </p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Authentic Flavors</h3>
              <p className="text-gray-600">
                Traditional Kenyan dishes prepared with care and expertise
              </p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Always Ready</h3>
              <p className="text-gray-600">
                No matter the hour, our kitchen is always open and ready to serve
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Delicious Menu
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Carefully crafted dishes for every meal of the day
            </p>
          </div>
          
          {/* Admin Controls */}
          {adminMode && (
            <div className="mb-8 p-6 bg-white rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-4">Admin: Add New Item</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <select 
                  value={newItem.category} 
                  onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                  className="p-3 border rounded-lg"
                >
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Supper">Supper</option>
                </select>
                <input 
                  type="text" 
                  placeholder="Item Name" 
                  value={newItem.name} 
                  onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                  className="p-3 border rounded-lg"
                />
                <input 
                  type="text" 
                  placeholder="Price (e.g. Ksh 200)" 
                  value={newItem.price} 
                  onChange={(e) => setNewItem({...newItem, price: e.target.value})}
                  className="p-3 border rounded-lg"
                />
                <input 
                  type="text" 
                  placeholder="Image URL" 
                  value={newItem.image} 
                  onChange={(e) => setNewItem({...newItem, image: e.target.value})}
                  className="p-3 border rounded-lg"
                />
                <textarea 
                  placeholder="Description" 
                  value={newItem.description} 
                  onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                  className="p-3 border rounded-lg md:col-span-2"
                  rows="3"
                />
                <button 
                  onClick={handleAddItem}
                  className="bg-amber-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-700 transition-colors flex items-center justify-center"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Add Item
                </button>
              </div>
            </div>
          )}

          {/* Menu Categories */}
          <div className="space-y-12">
            {menuItems.map((category, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-amber-600 px-6 py-4">
                  <h3 className="text-2xl font-bold text-white">{category.category}</h3>
                </div>
                <div className="p-6">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.items.map((item) => (
                      <div key={item.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-48 object-cover"
                        />
                        <div className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="text-lg font-semibold text-gray-800">{item.name}</h4>
                            <span className="text-xl font-bold text-amber-600">{item.price}</span>
                          </div>
                          <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                          
                          {adminMode && (
                            <div className="flex space-x-2">
                              <button 
                                onClick={() => handleEditItem(item)}
                                className="p-2 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition-colors"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleDeleteItem(category.category, item.id)}
                                className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors"
                              >
                                <Trash className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Edit Item</h3>
              <button 
                onClick={() => setEditingItem(null)}
                className="p-2 text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Item Name" 
                value={editingItem.name} 
                onChange={(e) => setEditingItem({...editingItem, name: e.target.value})}
                className="w-full p-3 border rounded-lg"
              />
              <input 
                type="text" 
                placeholder="Price (e.g. Ksh 200)" 
                value={editingItem.price} 
                onChange={(e) => setEditingItem({...editingItem, price: e.target.value})}
                className="w-full p-3 border rounded-lg"
              />
              <input 
                type="text" 
                placeholder="Image URL" 
                value={editingItem.image} 
                onChange={(e) => setEditingItem({...editingItem, image: e.target.value})}
                className="w-full p-3 border rounded-lg"
              />
              <textarea 
                placeholder="Description" 
                value={editingItem.description} 
                onChange={(e) => setEditingItem({...editingItem, description: e.target.value})}
                className="w-full p-3 border rounded-lg"
                rows="3"
              />
              
              <div className="flex space-x-2">
                <button 
                  onClick={handleUpdateItem}
                  className="flex-1 bg-amber-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors"
                >
                  <Save className="w-4 h-4 mr-2 inline" />
                  Save Changes
                </button>
                <button 
                  onClick={() => setEditingItem(null)}
                  className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Visit Us Today
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're always here to serve you, day or night
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex items-center mb-6">
                <Phone className="w-6 h-6 text-amber-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-800">Call Us</h3>
              </div>
              <p className="text-2xl font-bold text-amber-600">+254768804246</p>
              <p className="text-gray-600 mt-2">Available 24/7 for orders and inquiries</p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex items-center mb-6">
                <MapPin className="w-6 h-6 text-amber-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-800">Location</h3>
              </div>
              <p className="text-gray-800 font-medium">Kiambu, Thika</p>
              <p className="text-gray-800 font-medium">Kenya</p>
              <p className="text-gray-600 mt-2">Convenient location with delivery available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <img 
              src="https://placehold.co/120x120/FFD700/FFFFFF?text=Queens+Logo" 
              alt="Queens Hotel Logo" 
              className="w-12 h-12"
            />
            <h3 className="text-xl font-bold">Queens Hotel</h3>
          </div>
          <p className="text-gray-400 mb-4">
            Serving exceptional Kenyan & International cuisine 24 hours a day, 7 days a week
          </p>
          <div className="flex items-center justify-center space-x-2 text-gray-400">
            <Clock className="w-4 h-4" />
            <span>Open 24/7 • Delivery Available</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
