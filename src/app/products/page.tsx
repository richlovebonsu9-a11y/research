import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string; search?: string };
}) {
  const whereClause: any = {};
  
  if (searchParams.category) {
    whereClause.category = {
      slug: searchParams.category,
    };
  }
  
  if (searchParams.search) {
    whereClause.name = {
      contains: searchParams.search,
    };
  }

  const products = await prisma.product.findMany({
    where: whereClause,
    include: { category: true },
  });

  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '2rem', letterSpacing: '0.05em' }}>
        {searchParams.category ? `${searchParams.category.toUpperCase()} COLLECTION` : 'ALL PRODUCTS'}
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
        {products.length === 0 ? (
          <p style={{ color: 'var(--muted-foreground)' }}>No products found in this category.</p>
        ) : (
          products.map((product: any) => (
            <Link key={product.id} href={`/product/${product.id}`} className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', textDecoration: 'none', color: 'inherit' }}>
              <div style={{ position: 'relative', paddingBottom: '125%', backgroundColor: '#f5f5f5' }}>
                {product.images ? (
                  <img src={JSON.parse(product.images)[0] || 'https://via.placeholder.com/600'} alt={product.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ccc' }}>No Image</div>
                )}
              </div>
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {product.category?.name || 'Uncategorized'}
                </div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 500 }}>{product.name}</h2>
                <div style={{ marginTop: 'auto', fontSize: '1.125rem', fontWeight: 600 }}>${product.price.toFixed(2)}</div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
