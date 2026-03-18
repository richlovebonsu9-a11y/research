'use client';
import { useCart } from '@/components/providers/CartProvider';
import { Button } from '@/components/ui/Button';

export function AddToCartButton({ product }: { product: { id: string; name: string; price: number; image?: string } }) {
  const { addToCart } = useCart();

  return (
    <Button 
      variant="primary" 
      onClick={() => addToCart({ ...product, quantity: 1, image: product.image })}
      style={{ width: '100%', padding: '1rem', fontSize: '1.125rem', borderRadius: '0.5rem' }}
    >
      Add to Cart
    </Button>
  );
}
