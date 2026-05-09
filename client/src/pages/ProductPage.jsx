import useProduct from '../hooks/useProduct';
import Loader from '../components/common/Loader';
import ProductDetailsPanel from '../components/home/ProductDetailsPanel';
import Hero3D from '../components/home/Hero3D';

export default function ProductPage() {
  const { product, loading } = useProduct();
  if (loading) return <Loader />;

  return (
    <main className="container page-pad">
      <Hero3D product={product} />
      <ProductDetailsPanel product={product} />
    </main>
  );
}