import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { AddToCartButton } from '@/components/ui/AddToCartButton';

export default async function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await prisma.product.findUnique({
    where: { id: params.id },
    include: { category: true },
  });

  if (!product) {
    notFound();
  }

  const images = product.images ? JSON.parse(product.images) : [];

  return (
    <div className="container" style={{ padding: '6rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '3rem', minHeight: '80vh' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem' }}>
        <div style={{ flex: '1 1 400px', backgroundColor: '#f5f5f5', borderRadius: '1rem', overflow: 'hidden', position: 'relative' }}>
          {images.length > 0 ? (
            <img src={images[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          ) : (
            <div style={{ padding: '10rem 4rem', textAlign: 'center', color: 'var(--muted-foreground)' }}>No Image Available</div>
          )}
        </div>
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
            {product.category?.name}
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.02em' }}>{product.name}</h1>
          <div style={{ fontSize: '1.5rem', fontWeight: 500 }}>${product.price.toFixed(2)}</div>
          
          <div style={{ marginTop: '1rem', color: 'var(--muted-foreground)', lineHeight: 1.6 }}>
            {product.description}
          </div>

          <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <AddToCartButton product={{ id: product.id, name: product.name, price: product.price, image: images[0] }} />
            <Button variant="outline" style={{ width: '100%', padding: '1rem', fontSize: '1.125rem', borderRadius: '0.5rem' }}>
              Add to Wishlist
            </Button>
          </div>
          
          <div style={{ marginTop: '2rem', fontSize: '0.875rem', color: 'var(--muted-foreground)', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
            <p style={{ marginBottom: '0.5rem' }}><strong>SKU:</strong> {product.sku}</p>
            <p><strong>Availability:</strong> {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
