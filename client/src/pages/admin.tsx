import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/header";
import ProductForm from "@/components/product-form";
import OrderManagement from "@/components/order-management";
import ShoppingCart from "@/components/shopping-cart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { DollarSign, ShoppingBag, Package, Users, Plus, Edit, BarChart3, Settings, AlertTriangle } from "lucide-react";
import type { Product, Order, CartItem } from "@shared/schema";

export default function Admin() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  // Redirect if not admin
  if (!isLoading && (!isAuthenticated || !user?.isAdmin)) {
    toast({
      title: "Access Denied",
      description: "Admin access required. Redirecting...",
      variant: "destructive",
    });
    setTimeout(() => {
      window.location.href = "/";
    }, 1000);
    return null;
  }

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
    enabled: !isLoading && isAuthenticated,
  });

  const { data: orders = [] } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
    enabled: !isLoading && isAuthenticated,
  });

  const { data: cartItems = [] } = useQuery<(CartItem & { product: Product })[]>({
    queryKey: ["/api/cart"],
    enabled: !isLoading && isAuthenticated,
  });

  // Calculate stats
  const totalRevenue = orders.reduce((sum, order) => sum + parseFloat(order.total), 0);
  const lowStockProducts = products.filter(p => (p.inventory || 0) < 10);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onCartClick={() => setIsCartOpen(true)}
        cartItemCount={cartItems.length}
        showAdminLink={false}
      />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold" data-testid="text-admin-title">Admin Dashboard</h1>
          <Button variant="outline" onClick={() => window.location.href = "/"} data-testid="button-back-to-store">
            Back to Store
          </Button>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
            <TabsTrigger value="products" data-testid="tab-products">Products</TabsTrigger>
            <TabsTrigger value="orders" data-testid="tab-orders">Orders</TabsTrigger>
            <TabsTrigger value="analytics" data-testid="tab-analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card data-testid="card-total-revenue">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Total Revenue</p>
                      <p className="text-2xl font-bold text-primary" data-testid="text-total-revenue">${totalRevenue.toFixed(2)}</p>
                      <p className="text-green-600 text-sm">+12.5% from last month</p>
                    </div>
                    <DollarSign className="text-primary text-2xl" />
                  </div>
                </CardContent>
              </Card>
              
              <Card data-testid="card-total-orders">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Total Orders</p>
                      <p className="text-2xl font-bold" data-testid="text-total-orders">{orders.length}</p>
                      <p className="text-green-600 text-sm">+8.2% from last month</p>
                    </div>
                    <ShoppingBag className="text-accent text-2xl" />
                  </div>
                </CardContent>
              </Card>
              
              <Card data-testid="card-total-products">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Total Products</p>
                      <p className="text-2xl font-bold" data-testid="text-total-products">{products.length}</p>
                      <p className="text-green-600 text-sm">+5 new this week</p>
                    </div>
                    <Package className="text-yellow-500 text-2xl" />
                  </div>
                </CardContent>
              </Card>
              
              <Card data-testid="card-active-users">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Active Users</p>
                      <p className="text-2xl font-bold" data-testid="text-active-users">4,892</p>
                      <p className="text-green-600 text-sm">+15.3% from last month</p>
                    </div>
                    <Users className="text-blue-500 text-2xl" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions & Low Stock Alert */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <OrderManagement />
              </div>
              
              <div className="space-y-6">
                <Card data-testid="card-quick-actions">
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full justify-start" data-testid="button-add-product">
                      <Plus className="w-4 h-4 mr-2" /> Add New Product
                    </Button>
                    <Button variant="secondary" className="w-full justify-start" data-testid="button-manage-inventory">
                      <Edit className="w-4 h-4 mr-2" /> Manage Inventory
                    </Button>
                    <Button variant="outline" className="w-full justify-start" data-testid="button-view-analytics">
                      <BarChart3 className="w-4 h-4 mr-2" /> View Analytics
                    </Button>
                    <Button variant="outline" className="w-full justify-start" data-testid="button-settings">
                      <Settings className="w-4 h-4 mr-2" /> Settings
                    </Button>
                  </CardContent>
                </Card>

                {lowStockProducts.length > 0 && (
                  <Card data-testid="card-low-stock">
                    <CardHeader>
                      <CardTitle className="text-yellow-600 flex items-center">
                        <AlertTriangle className="w-5 h-5 mr-2" />
                        Low Stock Alert
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {lowStockProducts.slice(0, 5).map(product => (
                          <div key={product.id} className="flex justify-between" data-testid={`low-stock-${product.id}`}>
                            <span className="text-sm">{product.name}</span>
                            <span className="text-sm text-destructive">{product.inventory || 0} left</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="products">
            <ProductForm />
          </TabsContent>

          <TabsContent value="orders">
            <OrderManagement />
          </TabsContent>

          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle>Analytics Dashboard</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Analytics features coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <ShoppingCart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateCart={() => {}}
      />
    </div>
  );
}
