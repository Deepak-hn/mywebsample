import React from 'react';

const products = [
  { id: 1, name: 'Urban Sprint Red', brand: 'Nike', category: 'Lifestyle runner', price: '8,999' },
  { id: 2, name: 'Street Walk Grey', brand: 'Nike', category: 'Casual', price: '7,499' },
  { id: 3, name: 'Classic White Ease', brand: 'Nike', category: 'Casual', price: '6,999' },
  { id: 4, name: 'Motion Knit Runner', brand: 'Adidas', category: 'Running', price: '9,599' },
  { id: 5, name: 'Air Flex Black', brand: 'Puma', category: 'Sports', price: '7,899' },
  { id: 6, name: 'Daily Move Blue', brand: 'Reebok', category: 'Walking', price: '5,999' }
];

export default function AdminPage() {
  return (
    <main className="page-pad">
      <div className="container admin-page">
        <section className="info-banner admin-banner">
          <h1>Admin Dashboard</h1>
          <p>Total products: {products.length}</p>
        </section>

        <section className="admin-list-section">
          {products.map((item) => (
            <div key={item.id} className="admin-product-box">
              <h3>{item.name}</h3>
              <p><span className="admin-label">Brand:</span> {item.brand}</p>
              <p><span className="admin-label">Category:</span> {item.category}</p>
              <p><span className="admin-label">Price:</span> ₹{item.price}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}