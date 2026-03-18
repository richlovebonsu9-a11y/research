import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section style={{ position: 'relative', height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e5e5e5', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80" alt="Fashion background" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.3)' }} />
        </div>
        
        <div className="container glass" style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: '#fff', padding: '3.5rem 2rem', borderRadius: '1rem', background: 'rgba(255,255,255,0.1)' }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 700, letterSpacing: '0.1em', marginBottom: '1rem', textTransform: 'uppercase' }}>
            New Collection
          </h1>
          <p style={{ fontSize: '1.125rem', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem auto', color: '#f5f5f5', lineHeight: 1.6 }}>
            Discover our latest arrivals designed specifically for the modern aesthetic. Elegant, comfortable, and timeless pieces to elevate your wardrobe.
          </p>
          <Link href="/products">
            <Button variant="primary" style={{ fontSize: '1.125rem', padding: '0.875rem 2.5rem', borderRadius: '999px', backgroundColor: '#fff', color: '#111' }}>Shop Collection</Button>
          </Link>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '1rem', textTransform: 'uppercase' }}>Shop by Category</h2>
        <div style={{ width: '60px', height: '2px', backgroundColor: 'var(--primary)', margin: '0 auto 3rem auto' }} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            { id: 1, name: 'Women', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80', link: '/products?category=women' },
            { id: 2, name: 'Men', img: 'https://images.unsplash.com/photo-1490578474895-699bc4e3f44f?w=600&q=80', link: '/products?category=men' },
            { id: 3, name: 'Accessories', img: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?w=600&q=80', link: '/products?category=accessories' }
          ].map(cat => (
            <Link key={cat.id} href={cat.link} className="card" style={{ position: 'relative', height: '400px', display: 'flex', alignItems: 'flex-end', padding: '2rem', overflow: 'hidden' }}>
              <img src={cat.img} alt={cat.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0, transition: 'transform 0.5s ease' }} className="cat-img" />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent 60%)', zIndex: 1 }} />
              <div style={{ position: 'relative', zIndex: 2, width: '100%', textAlign: 'left' }}>
                <h3 style={{ color: '#fff', fontSize: '1.75rem', fontWeight: 500, letterSpacing: '0.05em' }}>{cat.name}</h3>
                <span style={{ color: '#d9b897', textTransform: 'uppercase', fontSize: '0.875rem', letterSpacing: '0.1em', marginTop: '0.75rem', display: 'inline-block', fontWeight: 600 }}>Explore &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      
      {/* Inline styles for hover effect */}
      <style dangerouslySetInnerHTML={{__html: `
        .card:hover .cat-img {
          transform: scale(1.05);
        }
      `}} />
    </div>
  );
}
