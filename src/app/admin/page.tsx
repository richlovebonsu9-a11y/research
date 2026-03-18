import { prisma } from '@/lib/prisma';
import { Card } from '@/components/ui/Card';

export const dynamic = 'force-dynamic';

export default async function AdminOverviewPage() {
  const totalProducts = await prisma.product.count();
  const totalOrders = await prisma.order.count();
  const recentOrders = await prisma.order.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    include: { user: true },
  });

  const totalRevenueResult = await prisma.order.aggregate({
    _sum: { total: true },
    where: { status: { not: 'CANCELLED' } },
  });
  const revenue = totalRevenueResult._sum.total || 0;

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 600, marginBottom: '2rem' }}>Dashboard Overview</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        <Card style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>Total Revenue</h3>
          <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>${revenue.toFixed(2)}</div>
        </Card>
        <Card style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>Total Orders</h3>
          <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>{totalOrders}</div>
        </Card>
        <Card style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>Total Products</h3>
          <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>{totalProducts}</div>
        </Card>
      </div>

      <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem' }}>Recent Orders</h2>
      <Card style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ backgroundColor: '#f1f1f1' }}>
            <tr>
              <th style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>Order ID</th>
              <th style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>Customer</th>
              <th style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>Date</th>
              <th style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>Status</th>
              <th style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: 600, textAlign: 'right' }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.length === 0 ? (
              <tr><td colSpan={5} style={{ padding: '2rem', textAlign: 'center', color: 'var(--muted-foreground)' }}>No recent orders.</td></tr>
            ) : (
              recentOrders.map((order: any) => (
                <tr key={order.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '1rem', fontSize: '0.875rem' }}>{order.id.slice(0, 8)}...</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem' }}>{order.user?.name || order.user?.email || 'Guest'}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem' }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem' }}>
                    <span style={{ padding: '0.25rem 0.5rem', backgroundColor: 'var(--muted)', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 500 }}>{order.status}</span>
                  </td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', textAlign: 'right', fontWeight: 500 }}>${order.total.toFixed(2)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
