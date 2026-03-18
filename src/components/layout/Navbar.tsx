'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/components/providers/CartProvider';
import { useSession, signOut } from 'next-auth/react';

export function Navbar() {
  const { cart } = useCart();
  const { data: session } = useSession();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="glass" style={{ position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '4rem' }}>
        <Link href="/" style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '0.05em' }}>
          BOUTIQUE.
        </Link>
        <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Link href="/products" style={{ fontWeight: 500 }}>Shop</Link>
          <Link href="/cart" style={{ fontWeight: 500 }}>Cart ({cartCount})</Link>
          {session ? (
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.875rem' }}>Hi, {session.user?.name || session.user?.email}</span>
              <Button variant="outline" onClick={() => signOut()}>Logout</Button>
            </div>
          ) : (
            <Link href="/login">
              <Button variant="primary">Login</Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
