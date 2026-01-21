import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Lock, Eye, EyeOff, Camera, ArrowLeft, LogOut, Settings, ShoppingBag, Heart, MapPin, CreditCard } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { PhoneInput } from '@/components/ui/phone-input';

const ProfileSettings: React.FC = () => {
  const [fullName, setFullName] = useState('First Last');
  const [email, setEmail] = useState('example@gmail.com');
  const [phone, setPhone] = useState('+0123456789');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const navigate = useNavigate();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Profile saved');
  };

  const menuItems = [
    { icon: ShoppingBag, label: 'My Orders', href: '#' },
    { icon: Heart, label: 'Wishlist', href: '#' },
    { icon: MapPin, label: 'Addresses', href: '#' },
    { icon: CreditCard, label: 'Payment Methods', href: '#' },
    { icon: Settings, label: 'Account Settings', href: '#', active: true },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-background-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/dashboard" className="flex items-center gap-2">
              <ArrowLeft className="w-5 h-5 text-text-dark" />
              <img src="/Fodwa name 2 1.png" alt="FODWA" className="h-7" />
            </Link>
            <button 
              onClick={() => navigate('/login')}
              className="flex items-center gap-2 text-destructive hover:text-destructive/80 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="bg-background-white rounded-xl border border-border p-6 sticky top-24">
              {/* Profile Summary */}
              <div className="flex flex-col items-center mb-6">
                <div className="relative mb-4">
                  <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center">
                    <User className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center hover:bg-primary-light transition-colors">
                    <Camera className="w-4 h-4 text-primary-foreground" />
                  </button>
                </div>
                <h3 className="font-semibold text-text-dark">{fullName}</h3>
                <p className="text-sm text-muted-foreground">{email}</p>
              </div>

              <Separator className="mb-4" />

              {/* Menu */}
              <nav className="space-y-1">
                {menuItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      item.active
                        ? 'bg-primary/10 text-primary'
                        : 'text-text-dark hover:bg-secondary'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="bg-background-white rounded-xl border border-border p-6 lg:p-8">
              <h1 className="text-2xl font-bold text-text-dark mb-6">Account Settings</h1>

              <form onSubmit={handleSave} className="space-y-8">
                {/* Personal Information */}
                <section>
                  <h2 className="text-lg font-semibold text-text-dark mb-4">Personal Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-dark">Full Name</label>
                      <div className="relative">
                        <img src="/profile.png" alt="Profile" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                        <Input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="pl-12 h-12 bg-input-background border-border rounded-lg"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-dark">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-12 h-12 bg-input-background border-border rounded-lg"
                        />
                      </div>
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-medium text-text-dark">Phone Number</label>
                      <PhoneInput
                        value={phone}
                        onChange={(value) => setPhone(value)}
                        className="h-12 bg-input-background border-border rounded-lg"
                        defaultCountry="SA"
                      />
                    </div>
                  </div>
                </section>

                <Separator />

                {/* Change Password */}
                <section>
                  <h2 className="text-lg font-semibold text-text-dark mb-4">Change Password</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-dark">Current Password</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type={showCurrentPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          className="pl-12 pr-12 h-12 bg-input-background border-border rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-text-dark"
                        >
                          {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-dark">New Password</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type={showNewPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="pl-12 pr-12 h-12 bg-input-background border-border rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-text-dark"
                        >
                          {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Save Button */}
                <div className="flex justify-end gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="px-8 h-12 border-border rounded-lg"
                    onClick={() => navigate('/dashboard')}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="px-8 h-12 bg-primary hover:bg-primary-light text-primary-foreground font-semibold rounded-lg"
                  >
                    Save Changes
                  </Button>
                </div>
              </form>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
