import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart, Star } from "lucide-react";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  onAddToCart?: () => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/cart", {
        productId: product.id,
        quantity: 1,
      });
    },
    onSuccess: () => {
      toast({
        title: "Added to Cart",
        description: `${product.name} has been added to your cart.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      onAddToCart?.();
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please Login",
          description: "You need to be logged in to add items to cart.",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    },
  });

  const addToWishlistMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/wishlist", {
        productId: product.id,
      });
    },
    onSuccess: () => {
      toast({
        title: "Added to Wishlist",
        description: `${product.name} has been added to your wishlist.`,
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please Login",
          description: "You need to be logged in to add items to wishlist.",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to add item to wishlist. Please try again.",
        variant: "destructive",
      });
    },
  });

  const discount = product.originalPrice ? 
    Math.round(((parseFloat(product.originalPrice) - parseFloat(product.price)) / parseFloat(product.originalPrice)) * 100) : 0;

  const handleProductClick = () => {
    window.location.href = `/product/${product.id}`;
  };

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300" data-testid={`card-product-${product.id}`}>
      <div className="relative overflow-hidden cursor-pointer" onClick={handleProductClick}>
        <img 
          src={product.imageUrl || "https://via.placeholder.com/400x300?text=No+Image"} 
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          data-testid={`img-product-${product.id}`}
        />
        <div className="absolute top-2 right-2">
          <Button 
            size="sm" 
            variant="secondary" 
            className="p-2 rounded-full shadow-md hover:text-destructive"
            onClick={(e) => {
              e.stopPropagation();
              addToWishlistMutation.mutate();
            }}
            disabled={addToWishlistMutation.isPending}
            data-testid={`button-wishlist-${product.id}`}
          >
            <Heart className="w-4 h-4" />
          </Button>
        </div>
        {discount > 0 && (
          <Badge className="absolute top-2 left-2 bg-destructive text-destructive-foreground" data-testid={`badge-discount-${product.id}`}>
            -{discount}%
          </Badge>
        )}
        {(product.inventory || 0) === 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <Badge variant="destructive" data-testid={`badge-out-of-stock-${product.id}`}>Out of Stock</Badge>
          </div>
        )}
      </div>
      
      <CardContent className="p-4">
        <h3 
          className="font-semibold mb-2 cursor-pointer hover:text-primary transition-colors" 
          onClick={handleProductClick}
          data-testid={`text-product-name-${product.id}`}
        >
          {product.name}
        </h3>
        <p className="text-muted-foreground text-sm mb-2 line-clamp-2" data-testid={`text-product-description-${product.id}`}>
          {product.description}
        </p>
        
        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400 text-sm">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 ${i < Math.floor(parseFloat(product.rating || "0")) ? 'fill-current' : ''}`}
              />
            ))}
          </div>
          <span className="text-muted-foreground text-sm ml-2" data-testid={`text-review-count-${product.id}`}>
            ({product.reviewCount || 0} reviews)
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-primary" data-testid={`text-price-${product.id}`}>
              ${parseFloat(product.price).toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-muted-foreground line-through ml-2" data-testid={`text-original-price-${product.id}`}>
                ${parseFloat(product.originalPrice).toFixed(2)}
              </span>
            )}
          </div>
          <Button 
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={(e) => {
              e.stopPropagation();
              addToCartMutation.mutate();
            }}
            disabled={addToCartMutation.isPending || (product.inventory || 0) === 0}
            data-testid={`button-add-to-cart-${product.id}`}
          >
            {addToCartMutation.isPending ? (
              <div className="animate-spin w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full" />
            ) : (
              <ShoppingCart className="w-4 h-4" />
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
