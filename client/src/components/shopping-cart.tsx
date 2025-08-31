import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { X, Plus, Minus, CreditCard, Lock } from "lucide-react";

interface CartItem {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: string;
    imageUrl?: string;
  };
}

interface ShoppingCartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateCart: () => void;
}

export default function ShoppingCart({ isOpen, onClose, items, onUpdateCart }: ShoppingCartProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ itemId, quantity }: { itemId: string; quantity: number }) => {
      await apiRequest("PUT", `/api/cart/${itemId}`, { quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      onUpdateCart();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update item quantity.",
        variant: "destructive",
      });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async (itemId: string) => {
      await apiRequest("DELETE", `/api/cart/${itemId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      onUpdateCart();
      toast({
        title: "Item Removed",
        description: "Item has been removed from your cart.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to remove item from cart.",
        variant: "destructive",
      });
    },
  });

  const subtotal = items.reduce((sum, item) => sum + (parseFloat(item.product.price) * item.quantity), 0);
  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const total = subtotal + tax + shipping;

  const handleCheckout = () => {
    onClose();
    window.location.href = "/checkout";
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
        data-testid="cart-overlay"
      />
      
      {/* Cart Slide */}
      <div className="fixed top-0 right-0 h-full w-96 bg-card border-l border-border shadow-xl z-50 overflow-y-auto transform transition-transform duration-300">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold" data-testid="text-cart-title">Shopping Cart</h2>
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-close-cart">
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          {items.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground" data-testid="text-empty-cart">Your cart is empty</p>
              <Button 
                className="mt-4" 
                onClick={onClose}
                data-testid="button-continue-shopping-empty"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 py-4 border-b border-border" data-testid={`cart-item-${item.id}`}>
                    <img 
                      src={item.product.imageUrl || "https://via.placeholder.com/80x80"} 
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded"
                      data-testid={`img-cart-item-${item.id}`}
                    />
                    <div className="flex-1">
                      <h4 className="font-medium" data-testid={`text-cart-item-name-${item.id}`}>{item.product.name}</h4>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-semibold text-primary" data-testid={`text-cart-item-price-${item.id}`}>
                          ${parseFloat(item.product.price).toFixed(2)}
                        </span>
                        <div className="flex items-center space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => updateQuantityMutation.mutate({ itemId: item.id, quantity: Math.max(1, item.quantity - 1) })}
                            disabled={updateQuantityMutation.isPending || item.quantity <= 1}
                            data-testid={`button-decrease-quantity-${item.id}`}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="w-8 text-center" data-testid={`text-quantity-${item.id}`}>{item.quantity}</span>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => updateQuantityMutation.mutate({ itemId: item.id, quantity: item.quantity + 1 })}
                            disabled={updateQuantityMutation.isPending}
                            data-testid={`button-increase-quantity-${item.id}`}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => removeItemMutation.mutate(item.id)}
                            disabled={removeItemMutation.isPending}
                            className="text-destructive hover:text-destructive"
                            data-testid={`button-remove-item-${item.id}`}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Cart Summary */}
              <div className="border-t border-border pt-4">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span data-testid="text-cart-subtotal">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping:</span>
                    <span className={shipping === 0 ? "text-green-600" : ""} data-testid="text-cart-shipping">
                      {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax:</span>
                    <span data-testid="text-cart-tax">${tax.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total:</span>
                    <span className="text-primary" data-testid="text-cart-total">${total.toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Button 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={handleCheckout}
                    data-testid="button-proceed-checkout"
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    Proceed to Checkout
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={onClose}
                    data-testid="button-continue-shopping"
                  >
                    Continue Shopping
                  </Button>
                </div>
                
                {/* Trust Badges */}
                <div className="mt-6 text-center">
                  <div className="flex justify-center space-x-4 text-muted-foreground mb-2">
                    <Lock className="w-4 h-4" />
                    <span className="text-xs">Secure checkout with SSL encryption</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
