import React, { useState } from "react";

const foodItems = [
  { id: 1, name: "Delicious Burger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80", description: "Fresh beef burger with toppings", basePrice: 300, category: "Burger" },
  { id: 2, name: "Pizza Margherita", image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=400&q=80", description: "Classic Italian pizza", basePrice: 1200, category: "Pizza" },
  { id: 3, name: "Momo Dumplings", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=400&q=80", description: "Steamed Asian dumplings", basePrice: 500, category: "Dumplings" },
  { id: 4, name: "Barbecue Platter", image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=400&q=80", description: "Grilled meat platter", basePrice: 1800, category: "BBQ" },
  { id: 5, name: "Falafel Wrap", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80", description: "Crispy chickpea falafel", basePrice: 300, category: "Wrap" },
  { id: 6, name: "Grilled Chicken", image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=85", description: "Tender grilled chicken", basePrice: 900, category: "BBQ" }
];

const extrasList = [
  { name: "Extra Cheese", price: 50 },
  { name: "Extra Sauce", price: 30 },
  { name: "Cold Drink", price: 80 }
];

export default function FoodCard() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("Half");
  const [deal, setDeal] = useState("none");
  const [extras, setExtras] = useState({});
  const [searchTerm, setSearchTerm] = useState("");

  const openModal = (item) => {
    setSelectedItem(item);
    setQuantity(1);
    setSize("Half");
    setDeal("none");
    setExtras({});
    const modal = new window.bootstrap.Modal(document.getElementById("itemModal"));
    modal.show();
  };

  const toggleExtra = (name) => {
    setExtras(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  const calculatePrice = () => {
    if (!selectedItem) return 0;
    let price = selectedItem.basePrice;
    if (size === "Full") price += 150;
    if (deal === "2-person") price += 200;
    if (deal === "3-person") price += 350;
    if (deal === "4-person") price += 500;
    Object.keys(extras).forEach(extra => {
      if (extras[extra]) {
        const item = extrasList.find(e => e.name === extra);
        if (item) price += item.price;
      }
    });
    price *= Number(quantity);
    return price;
  };

  const filteredItems = foodItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Related items: same category, excluding the selected item
  const relatedItems = selectedItem
    ? foodItems.filter(item => item.category === selectedItem.category && item.id !== selectedItem.id)
    : [];

  // Other items: different categories
  const otherItems = selectedItem
    ? foodItems.filter(item => item.id !== selectedItem.id && item.category !== selectedItem.category)
    : [];

  return (
    <div className="container">

      {/* Search Bar */}
      <div className="my-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search food..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ backgroundColor: "#fffae6", color: "#333", border: "2px solid #ffa500", borderRadius: "8px", padding: "10px" }}
        />
      </div>

      {/* Food Cards */}
      <div className="row g-3">
        {filteredItems.length > 0 ? filteredItems.map(item => (
          <div className="col-md-6 col-lg-4" key={item.id}>
            <div className="card mt-3" style={{ cursor: "pointer" }} onClick={() => openModal(item)}>
              <img src={item.image} className="card-img-top" alt={item.name} style={{ height: "200px", objectFit: "cover" }} />
              <div className="card-body text-white bg-dark">
                <h5 className="card-title">{item.name}</h5>
                <p className="card-text">{item.description}</p>
                <p className="fw-bold">Starting Price: Rs {item.basePrice}</p>
              </div>
            </div>
          </div>
        )) : (
          <p className="text-center text-muted mt-4">No food items found</p>
        )}
      </div>

      {/* MODAL */}
      <div className="modal fade" id="itemModal" tabIndex="-1">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content bg-dark text-white p-3">
            {selectedItem && (
              <>
                <div className="modal-header">
                  <h5 className="modal-title">{selectedItem.name}</h5>
                  <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>

                <img src={selectedItem.image} alt="" className="img-fluid rounded mb-3" />
                <p>{selectedItem.description}</p>

                {/* Options */}
                <div className="mb-3 d-flex flex-wrap gap-3">
                  <div>
                    <label>Quantity</label>
                    <select className="form-select" value={quantity} onChange={(e) => setQuantity(e.target.value)}>
                      {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>

                  <div>
                    <label>Size</label>
                    <select className="form-select" value={size} onChange={(e) => setSize(e.target.value)}>
                      <option value="Half">Half</option>
                      <option value="Full">Full</option>
                    </select>
                  </div>

                  <div>
                    <label>Deal</label>
                    <select className="form-select" value={deal} onChange={(e) => setDeal(e.target.value)}>
                      <option value="none">No Deal</option>
                      <option value="2-person">Deal for 2 (+200)</option>
                      <option value="3-person">Deal for 3 (+350)</option>
                      <option value="4-person">Deal for 4 (+500)</option>
                    </select>
                  </div>
                </div>

                {/* Extras */}
                <div className="mb-3">
                  <label>Extras:</label>
                  <div className="d-flex flex-wrap gap-3 mt-2">
                    {extrasList.map(extra => (
                      <div className="form-check" key={extra.name}>
                        <input className="form-check-input" type="checkbox" id={extra.name} checked={extras[extra.name] || false} onChange={() => toggleExtra(extra.name)} />
                        <label className="form-check-label" htmlFor={extra.name}>
                          {extra.name} (+{extra.price})
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <h4>Total Price: <span className="text-success">Rs {calculatePrice()}</span></h4>

                {/* Related Items */}
                {relatedItems.length > 0 && (
                  <div className="mt-4">
                    <h5>Related Items:</h5>
                    <div className="d-flex flex-wrap gap-3">
                      {relatedItems.map(item => (
                        <div key={item.id} className="card text-dark" style={{ width: "150px", cursor: "pointer" }} onClick={() => openModal(item)}>
                          <img src={item.image} alt={item.name} className="card-img-top" style={{ height: "100px", objectFit: "cover" }} />
                          <div className="card-body p-2">
                            <p className="card-title small">{item.name}</p>
                            <p className="card-text small">Rs {item.basePrice}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Other Items */}
                {otherItems.length > 0 && (
                  <div className="mt-4">
                    <h5>Other Items:</h5>
                    <div className="d-flex flex-wrap gap-3">
                      {otherItems.map(item => (
                        <div key={item.id} className="card text-dark" style={{ width: "150px", cursor: "pointer" }} onClick={() => openModal(item)}>
                          <img src={item.image} alt={item.name} className="card-img-top" style={{ height: "100px", objectFit: "cover" }} />
                          <div className="card-body p-2">
                            <p className="card-title small">{item.name}</p>
                            <p className="card-text small">Rs {item.basePrice}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="modal-footer">
                  <button className="btn btn-success">Add to Cart</button>
                  <button className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
