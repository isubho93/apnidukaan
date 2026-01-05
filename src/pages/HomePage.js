import { useTitle } from "../Hooks/useTitle"
import { ProductCard } from '../components';

export const HomePage = () => {

  useTitle("Home");

  const products = [
    { "id": 1, "name": "Sony Wh-Ch510 Bluetooth Wireless", "price": 300, "image": "/images/1001.png" },
    { "id": 2, "name": "boAt Rockerz 450", "price": 500, "image": "/images/1002.png" },
    { "id": 3, "name": "JBL Tune 760NC", "price": 800, "image": "/images/1003.png" },
    { "id": 4, "name": "Logitech H111 Wired", "price": 150, "image": "/images/1004.png" },
    { "id": 5, "name": "APPLE Airpods Max Bluetooth Headset", "price": 220, "image": "/images/1005.png" },
    { "id": 6, "name": "ZEBRONICS Zeb-Thunder Wired", "price": 100, "image": "/images/1006.png" }
  ]

  return (
    <main>
      <section className="products">
        {products.map((product) => (
          <ProductCard key={product.id} list={product} />
        ))}
      </section>
    </main>
  )
}