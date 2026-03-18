import { prisma } from '@/lib/prisma';
import { Card } from '@/components/ui/Card';

export const dynamic = 'force-dynamic';

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    include: { user: true },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 600, marginBottom: '2rem' }}>Orders</h1>
      
      <Card style={{ padding: '2rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ borderBottom: '2px solid var(--border)' }}>
            <tr>
              <th style={{ padding: '1rem' }}>Order ID</th>
              <th style={{ padding: '1rem' }}>Customer</th>
              <th style={{ padding: '1rem' }}>Date</th>
              <th style={{ padding: '1rem' }}>Total</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr><td colSpan={6} style={{ padding: '2rem', textAlign: 'center', color: 'var(--muted-foreground)' }}>No orders found.</td></tr>
            ) : (
              orders.map((o: any) => (
                <tr key={o.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '1rem' }}>{o.id.slice(0,8)}...</td>
                  <td style={{ padding: '1rem' }}>{o.user?.name || o.user?.email || 'Guest'}</td>
                  <td style={{ padding: '1rem' }}>{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td style={{ padding: '1rem' }}>${o.total.toFixed(2)}</td>
                  <td style={{ padding: '1rem' }}>{o.status}</td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <select 
                      defaultValue={o.status} 
                      style={{ padding: '0.25rem', borderRadius: '0.25rem', border: '1px solid var(--border)' }}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="PAID">PAID</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="DELIVERED">DELIVERED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
