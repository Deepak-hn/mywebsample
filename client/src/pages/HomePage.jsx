import { useEffect, useMemo, useState } from 'react';
import Hero3D from '../components/home/Hero3D';
import ProductCard from '../components/home/ProductCard';
import ProductModal from '../components/home/ProductModal';
import fallbackProducts from '../data/fallbackProducts';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export default function Home() {
  const [products, setProducts] = useState(fallbackProducts);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(
    fallbackProducts[0] || null
  );
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    let ignore = false;

    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/products`);
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }

        const data = await response.json();

        if (!ignore && Array.isArray(data) && data.length > 0) {
          setProducts(data);
          setSelectedProduct((current) => current || data[0]);
        }
      } catch (error) {
        console.error('Using fallback products:', error.message);
        if (!ignore) {
          setProducts(fallbackProducts);
          setSelectedProduct((current) => current || fallbackProducts[0] || null);
        }
      }
    };

    fetchProducts();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    if (!selectedProduct) return;

    const palette = selectedProduct.heroAccent?.length
      ? selectedProduct.heroAccent
      : selectedProduct.accent?.length
      ? selectedProduct.accent
      : ['#5e1614', '#12090b', '#d69a57'];

    const root = document.documentElement;
    root.style.setProperty('--hero-1', palette[0] || '#5e1614');
    root.style.setProperty('--hero-2', palette[1] || '#12090b');
    root.style.setProperty('--hero-3', palette[2] || '#d69a57');
  }, [selectedProduct]);

  const brands = ['All', ...new Set(products.map((p) => p.brand))];

  const filteredProducts = useMemo(() => {
    if (selectedBrand === 'All') return products;
    return products.filter((p) => p.brand === selectedBrand);
  }, [selectedBrand, products]);

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const handleBrandChange = (brand) => {
    setSelectedBrand(brand);

    const nextProducts =
      brand === 'All'
        ? products
        : products.filter((p) => p.brand === brand);

    if (nextProducts.length > 0) {
      setSelectedProduct(nextProducts[0]);
    }
  };

  const scrollToCollection = () => {
    const section = document.getElementById('collection');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="home-page">
      <div className="container">
        <Hero3D product={selectedProduct} onExplore={scrollToCollection} />

        <section className="home-lower" id="collection">
          <div className="product-grid-section">
            <div className="grid-head">
              <p className="eyebrow">Brand collection</p>
              <h2>Switch the spotlight</h2>
              <p className="grid-subtitle">
                A multi-brand catalog with strong visuals and quick product access.
              </p>

              <div className="filter-row">
                {brands.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    className={`filter-pill ${
                      selectedBrand === brand ? 'active' : ''
                    }`}
                    onClick={() => handleBrandChange(brand)}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  active={selectedProduct?._id === product._id}
                  onSelect={handleSelectProduct}
                />
              ))}
            </div>
          </div>
        </section>
      </div>

      <ProductModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        product={selectedProduct}
      />
    </main>
  );
}