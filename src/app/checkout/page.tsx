'use client';
import { useCart } from '@/components/providers/CartProvider';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center', minHeight: '60vh' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 600, marginBottom: '2rem' }}>Checkout</h1>
        <p style={{ color: 'var(--muted-foreground)', marginBottom: '2rem' }}>No items to checkout.</p>
        <Button variant="primary" onClick={() => router.push('/products')}>Back to Shop</Button>
      </div>
    );
  }

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate Stripe payment gateway loading
    setTimeout(() => {
      setLoading(false);
      clearCart();
      alert('Payment successful! Your order has been placed.');
      router.push('/');
    }, 2000);
  };

  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 600, marginBottom: '2rem' }}>Checkout</h1>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem' }}>
        <form onSubmit={handleCheckout} style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Contact Information</h2>
            <Input type="email" placeholder="Email Address" required />
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Shipping Address</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Input type="text" placeholder="First Name" required style={{ flex: 1 }} />
                <Input type="text" placeholder="Last Name" required style={{ flex: 1 }} />
              </div>
              <Input type="text" placeholder="Address" required />
              <Input type="text" placeholder="Apartment, suite, etc. (optional)" />
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Input type="text" placeholder="City" required style={{ flex: 1 }} />
                <Input type="text" placeholder="Postal Code" required style={{ flex: 1 }} />
              </div>
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Payment (Stripe Test)</h2>
            <CardElementPlaceholder />
          </div>

          <Button type="submit" variant="primary" disabled={loading} style={{ padding: '1rem', fontSize: '1.125rem' }}>
            {loading ? 'Processing...' : `Pay $${cartTotal.toFixed(2)}`}
          </Button>

        </form>

        <div style={{ flex: '1 1 300px', padding: '2rem', backgroundColor: '#f9f9f9', borderRadius: '0.5rem', height: 'fit-content' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem' }}>Order Summary</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            {cart.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <span>{item.quantity}x {item.name}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: '1.125rem' }}>
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardElementPlaceholder() {
  return (
    <div style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: '0.5rem', backgroundColor: 'var(--background)' }}>
      <div style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }}>Card number</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
        <span>**** **** **** ****</span>
        <span>MM/YY CVC</span>
      </div>
    </div>
  );
}
