import { useParams } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import Header from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart, Star, ArrowLeft, Lock, RotateCcw, Truck, Shield } from "lucide-react";
import type { Product, CartItem } from "@shared/schema";

export default function ProductDetail() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: product, isLoading: productLoading } = useQuery<Product>({
    queryKey: ["/api/products", id],
    enabled: !!id,
  });

  const { data: cartItems = [] } = useQuery<(CartItem & { product: Product })[]>({
    queryKey: ["/api/cart"],
    enabled: !isLoading && isAuthenticated,
  });

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/cart", {
        productId: id,
        quantity,
      });
    },
    onSuccess: () => {
      toast({
        title: "Added to Cart",
        description: `${product?.name} has been added to your cart.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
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
        productId: id,
      });
    },
    onSuccess: () => {
      toast({
        title: "Added to Wishlist",
        description: `${product?.name} has been added to your wishlist.`,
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

  if (productLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header onCartClick={() => {}} cartItemCount={cartItems.length} />
        <div className="container mx-auto px-4 py-8">
          <Card>
            <CardContent className="p-8 text-center">
              <h1 className="text-2xl font-bold mb-4" data-testid="text-product-not-found">Product Not Found</h1>
              <p className="text-muted-foreground mb-4">The product you're looking for doesn't exist.</p>
              <Button onClick={() => window.history.back()} data-testid="button-go-back">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Go Back
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice ? 
    Math.round(((parseFloat(product.originalPrice) - parseFloat(product.price)) / parseFloat(product.originalPrice)) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header onCartClick={() => setIsCartOpen(true)} cartItemCount={cartItems.length} />

      <main className="container mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          onClick={() => window.history.back()} 
          className="mb-6"
          data-testid="button-back"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="relative">
            <img 
              src={product.imageUrl || "https://via.placeholder.com/600x600?text=No+Image"} 
              alt={product.name}
              className="w-full h-96 lg:h-[500px] object-cover rounded-lg"
              data-testid={`img-product-detail-${product.id}`}
            />
            {discount > 0 && (
              <Badge className="absolute top-4 left-4 bg-destructive text-destructive-foreground" data-testid={`badge-discount-${product.id}`}>
                -{discount}%
              </Badge>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2" data-testid={`text-product-name-${product.id}`}>{product.name}</h1>
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i < Math.floor(parseFloat(product.rating || "0")) ? 'fill-current' : ''}`}
                    />
                  ))}
                </div>
                <span className="text-muted-foreground" data-testid={`text-rating-${product.id}`}>
                  ({product.reviewCount || 0} reviews)
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-primary" data-testid={`text-price-${product.id}`}>
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through" data-testid={`text-original-price-${product.id}`}>
                    ${product.originalPrice}
                  </span>
                )}
              </div>
              <p className="text-muted-foreground" data-testid={`text-description-${product.id}`}>
                {product.description}
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <span className="font-medium">Availability:</span>
              {(product.inventory || 0) > 0 ? (
                <Badge variant="secondary" className="bg-green-100 text-green-800" data-testid={`badge-in-stock-${product.id}`}>
                  In Stock ({product.inventory} available)
                </Badge>
              ) : (
                <Badge variant="destructive" data-testid={`badge-out-stock-${product.id}`}>
                  Out of Stock
                </Badge>
              )}
            </div>

            <div className="flex items-center space-x-4">
              <label className="font-medium">Quantity:</label>
              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  data-testid="button-quantity-decrease"
                >
                  -
                </Button>
                <span className="w-12 text-center" data-testid={`text-quantity-${product.id}`}>{quantity}</span>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setQuantity(Math.min((product.inventory || 0), quantity + 1))}
                  disabled={quantity >= (product.inventory || 0)}
                  data-testid="button-quantity-increase"
                >
                  +
                </Button>
              </div>
            </div>

            <div className="flex space-x-4">
              <Button 
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => addToCartMutation.mutate()}
                disabled={addToCartMutation.isPending || (product.inventory || 0) === 0}
                data-testid={`button-add-to-cart-${product.id}`}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                {addToCartMutation.isPending ? "Adding..." : "Add to Cart"}
              </Button>
              
              <Button 
                variant="outline"
                onClick={() => addToWishlistMutation.mutate()}
                disabled={addToWishlistMutation.isPending}
                data-testid={`button-add-to-wishlist-${product.id}`}
              >
                <Heart className="w-4 h-4" />
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="border-t border-border pt-6">
              <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Lock className="w-4 h-4 mr-2" />
                  Secure checkout
                </div>
                <div className="flex items-center">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  30-day returns
                </div>
                <div className="flex items-center">
                  <Truck className="w-4 h-4 mr-2" />
                  Free shipping over $50
                </div>
                <div className="flex items-center">
                  <Shield className="w-4 h-4 mr-2" />
                  2-year warranty
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
