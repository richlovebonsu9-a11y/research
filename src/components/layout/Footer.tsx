import React from 'react';

export function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '3rem 0', marginTop: '4rem', backgroundColor: 'var(--background)' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
        <div>
          <h3 style={{ fontWeight: 700, marginBottom: '1rem', letterSpacing: '0.05em' }}>BOUTIQUE.</h3>
          <p style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem', lineHeight: 1.6 }}>
            Elevating everyday fashion with curated, premium pieces designed for modern sensibilities.
          </p>
        </div>
        <div>
          <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Shop</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--muted-foreground)', fontSize: '0.875rem' }}>
            <li><a href="/products?category=women">Women</a></li>
            <li><a href="/products?category=men">Men</a></li>
            <li><a href="/products?category=accessories">Accessories</a></li>
          </ul>
        </div>
        <div>
          <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Support</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--muted-foreground)', fontSize: '0.875rem' }}>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/shipping">Shipping & Returns</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="container" style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--muted-foreground)', fontSize: '0.875rem' }}>
        &copy; {new Date().getFullYear()} Boutique. All rights reserved.
      </div>
    </footer>
  );
}
