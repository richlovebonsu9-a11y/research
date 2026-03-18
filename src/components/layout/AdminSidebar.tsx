import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function AdminSidebar() {
  return (
    <aside style={{ width: '250px', backgroundColor: '#fdfdfd', borderRight: '1px solid var(--border)', padding: '2rem 1rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '0.05em', textAlign: 'center' }}>
        ADMIN PANEL
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <Link href="/admin" style={{ padding: '0.75rem 1rem', borderRadius: '0.5rem', fontWeight: 500, display: 'block' }} className="btn-outline">
          Overview
        </Link>
        <Link href="/admin/products" style={{ padding: '0.75rem 1rem', borderRadius: '0.5rem', fontWeight: 500, display: 'block' }} className="btn-outline">
          Products
        </Link>
        <Link href="/admin/orders" style={{ padding: '0.75rem 1rem', borderRadius: '0.5rem', fontWeight: 500, display: 'block' }} className="btn-outline">
          Orders
        </Link>
      </nav>
      <div style={{ marginTop: 'auto' }}>
        <Link href="/">
          <Button variant="secondary" style={{ width: '100%' }}>Back to Store</Button>
        </Link>
      </div>
    </aside>
  );
}
