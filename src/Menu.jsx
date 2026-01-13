import Navbar from "./components/Navbar"  
import Footer from "./components/Footer"

function Menu() {
  return (
  <div>
    <Navbar />
  <section className="py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Menu</h2>
        <p className="text-xl text-gray-600">Delicious dishes for every taste</p>
      </div>
      {'{'}/* Appetizers */{'}'}
      <div className="mb-12">
        <h3 className="text-3xl font-semibold text-orange-600 mb-6">🍤 Appetizers</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Bruschetta</h4>
              <span className="text-orange-600 font-bold">$8</span>
            </div>
            <p className="text-gray-600">Fresh tomatoes, basil, and mozzarella on toasted bread</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Caesar Salad</h4>
              <span className="text-orange-600 font-bold">$10</span>
            </div>
            <p className="text-gray-600">Crisp romaine lettuce with Caesar dressing and croutons</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Chicken Wings</h4>
              <span className="text-orange-600 font-bold">$12</span>
            </div>
            <p className="text-gray-600">Spicy buffalo wings served with blue cheese dip</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Spring Rolls</h4>
              <span className="text-orange-600 font-bold">$9</span>
            </div>
            <p className="text-gray-600">Fresh vegetables wrapped in crispy pastry</p>
          </div>
        </div>
      </div>
      {'{'}/* Main Courses */{'}'}
      <div className="mb-12">
        <h3 className="text-3xl font-semibold text-orange-600 mb-6">🍝 Main Courses</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Grilled Salmon</h4>
              <span className="text-orange-600 font-bold">$24</span>
            </div>
            <p className="text-gray-600">Fresh salmon with lemon butter sauce and seasonal vegetables</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Beef Steak</h4>
              <span className="text-orange-600 font-bold">$28</span>
            </div>
            <p className="text-gray-600">Tender ribeye steak cooked to perfection with mashed potatoes</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Pasta Carbonara</h4>
              <span className="text-orange-600 font-bold">$18</span>
            </div>
            <p className="text-gray-600">Creamy pasta with bacon, eggs, and parmesan cheese</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Chicken Parmesan</h4>
              <span className="text-orange-600 font-bold">$20</span>
            </div>
            <p className="text-gray-600">Breaded chicken with marinara sauce and melted mozzarella</p>
          </div>
        </div>
      </div>
      {'{'}/* Desserts */{'}'}
      <div className="mb-12">
        <h3 className="text-3xl font-semibold text-orange-600 mb-6">🍰 Desserts</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Chocolate Cake</h4>
              <span className="text-orange-600 font-bold">$8</span>
            </div>
            <p className="text-gray-600">Rich chocolate cake with vanilla ice cream</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Tiramisu</h4>
              <span className="text-orange-600 font-bold">$9</span>
            </div>
            <p className="text-gray-600">Classic Italian dessert with coffee and mascarpone</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Cheesecake</h4>
              <span className="text-orange-600 font-bold">$8</span>
            </div>
            <p className="text-gray-600">Creamy New York style cheesecake with berry sauce</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Ice Cream Sundae</h4>
              <span className="text-orange-600 font-bold">$7</span>
            </div>
            <p className="text-gray-600">Three scoops of ice cream with hot fudge and whipped cream</p>
          </div>
        </div>
      </div>
      <div>
        <h3 className="text-3xl font-semibold text-orange-600 mb-6">🥤 Beverages</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Fresh Lemonade</h4>
              <span className="text-orange-600 font-bold">$4</span>
            </div>
            <p className="text-gray-600">Freshly squeezed lemonade</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Coffee</h4>
              <span className="text-orange-600 font-bold">$3</span>
            </div>
            <p className="text-gray-600">Freshly brewed coffee</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Soft Drinks</h4>
              <span className="text-orange-600 font-bold">$3</span>
            </div>
            <p className="text-gray-600">Assorted soft drinks</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-semibold">Fresh Juice</h4>
              <span className="text-orange-600 font-bold">$5</span>
            </div>
            <p className="text-gray-600">Freshly squeezed fruit juice</p>
          </div>
        </div>
      </div>
    </div>
  </section>
  <Footer />
</div>


  )
}

export default Menu