'use client';
import { useCart } from '@/components/providers/CartProvider';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center', minHeight: '60vh' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 600, marginBottom: '2rem' }}>Your Cart</h1>
        <p style={{ color: 'var(--muted-foreground)', marginBottom: '2rem' }}>Your cart is currently empty.</p>
        <Link href="/products">
          <Button variant="primary">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 600, marginBottom: '2rem' }}>Your Cart</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {cart.map(item => (
            <div key={item.id} style={{ display: 'flex', gap: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
              <div style={{ width: '100px', height: '100px', backgroundColor: '#f5f5f5', borderRadius: '0.5rem', overflow: 'hidden' }}>
                {item.image ? (
                  <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : null}
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 500 }}>{item.name}</h3>
                <div style={{ marginTop: '0.5rem', color: 'var(--muted-foreground)' }}>${item.price.toFixed(2)}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <input 
                  type="number" 
                  min="1" 
                  value={item.quantity} 
                  onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                  style={{ width: '60px', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '0.25rem' }}
                />
                <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--error)', fontSize: '0.875rem', textDecoration: 'underline', border: 'none', background: 'transparent', cursor: 'pointer' }}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ alignSelf: 'flex-end', width: '100%', maxWidth: '400px', padding: '1.5rem', backgroundColor: '#f9f9f9', borderRadius: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.125rem' }}>
            <span>Subtotal</span>
            <span style={{ fontWeight: 600 }}>${cartTotal.toFixed(2)}</span>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', marginBottom: '1.5rem' }}>Shipping and taxes calculated at checkout.</p>
          <Link href="/checkout" style={{ display: 'block', width: '100%' }}>
            <Button variant="primary" style={{ width: '100%', padding: '1rem' }}>Proceed to Checkout</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
