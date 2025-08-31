import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ShoppingCart, Heart, User, Phone, Mail, ChevronDown, Search, Menu } from "lucide-react";

interface HeaderProps {
  onCartClick: () => void;
  cartItemCount: number;
  onSearchChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  searchValue?: string;
  wishlistCount?: number;
  showAdminLink?: boolean;
}

export default function Header({ 
  onCartClick, 
  cartItemCount, 
  onSearchChange, 
  searchValue = "",
  wishlistCount = 0,
  showAdminLink = true 
}: HeaderProps) {
  const { user, isAuthenticated } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-2 text-sm text-muted-foreground border-b border-border">
          <div className="flex items-center space-x-4">
            <span data-testid="text-phone"><Phone className="w-3 h-3 inline mr-1" /> +1 (555) 123-4567</span>
            <span data-testid="text-email"><Mail className="w-3 h-3 inline mr-1" /> support@honorshop.com</span>
          </div>
          <div className="flex items-center space-x-4">
            <span data-testid="text-free-shipping">Free shipping on orders over $50</span>
            {isAuthenticated && user?.isAdmin && showAdminLink && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => window.location.href = "/admin"}
                data-testid="button-admin-dashboard"
              >
                Admin Dashboard
              </Button>
            )}
          </div>
        </div>
        
        {/* Main Header */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <h1 
              className="text-2xl font-bold text-primary mr-8 cursor-pointer" 
              onClick={() => window.location.href = "/"}
              data-testid="text-brand-logo"
            >
              Honor Shop Market
            </h1>
            <nav className="hidden md:flex space-x-6">
              <a href="/" className="hover:text-primary transition-colors" data-testid="link-nav-home">Home</a>
              <DropdownMenu>
                <DropdownMenuTrigger className="hover:text-primary transition-colors" data-testid="button-categories-dropdown">
                  Categories <ChevronDown className="w-4 h-4 inline ml-1" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem data-testid="menu-electronics">Electronics</DropdownMenuItem>
                  <DropdownMenuItem data-testid="menu-clothing">Clothing</DropdownMenuItem>
                  <DropdownMenuItem data-testid="menu-home-garden">Home & Garden</DropdownMenuItem>
                  <DropdownMenuItem data-testid="menu-sports">Sports</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <a href="#" className="hover:text-primary transition-colors" data-testid="link-nav-about">About</a>
              <a href="#" className="hover:text-primary transition-colors" data-testid="link-nav-contact">Contact</a>
            </nav>
          </div>
          
          {/* Search Bar */}
          <div className="flex-1 max-w-xl mx-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search products..."
                value={searchValue}
                onChange={onSearchChange}
                className="pl-10"
                data-testid="input-header-search"
              />
              <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
            </div>
          </div>
          
          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" data-testid="button-user-menu">
                    {user?.profileImageUrl ? (
                      <img 
                        src={user.profileImageUrl} 
                        alt="Profile" 
                        className="w-6 h-6 rounded-full mr-2 object-cover"
                      />
                    ) : (
                      <User className="w-4 h-4 mr-2" />
                    )}
                    {user?.firstName || user?.email || "Account"}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem data-testid="menu-profile">Profile</DropdownMenuItem>
                  <DropdownMenuItem data-testid="menu-orders">My Orders</DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout} data-testid="menu-logout">Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="ghost" onClick={handleLogin} data-testid="button-login">
                <User className="w-4 h-4 mr-1" /> Login
              </Button>
            )}
            
            <Button variant="ghost" data-testid="button-header-wishlist">
              <Heart className="w-4 h-4 mr-1" />
              Wishlist 
              {wishlistCount > 0 && <Badge variant="secondary" className="ml-1">{wishlistCount}</Badge>}
            </Button>
            
            <Button 
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={onCartClick}
              data-testid="button-header-cart"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Cart 
              {cartItemCount > 0 && (
                <Badge variant="secondary" className="ml-1 bg-primary-foreground text-primary">
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
