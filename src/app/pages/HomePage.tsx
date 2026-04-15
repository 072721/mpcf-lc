import { useState } from 'react';
import { useNavigate } from 'react-router';
import { QRScanner } from '../components/QRScanner';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { getInventoryByQR, getOfficeById } from '../data/mockData';
import { Anchor, QrCode, CheckCircle } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const [showScanner, setShowScanner] = useState(false);
  const [scanMessage, setScanMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleScanSuccess = (decodedText: string) => {
    const item = getInventoryByQR(decodedText);
    if (item) {
      const office = getOfficeById(item.officeId);
      setScanMessage({ 
        type: 'success', 
        text: `QR Code detected! Redirecting to ${office?.name || 'office'}...` 
      });
      
      // Small delay to show success message before navigating
      setTimeout(() => {
        navigate(`/office/${item.officeId}`);
      }, 1000);
    } else {
      setScanMessage({ 
        type: 'error', 
        text: 'QR code not found in the system. Please contact the administrator.' 
      });
      setShowScanner(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <Anchor className="w-10 h-10" />
              <div>
                <h1 className="text-2xl">MPCF-LC</h1>
                <p className="text-sm opacity-90">Inventory Management System</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate('/admin')}
              className="self-start md:self-auto"
            >
              Admin Portal
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Welcome Section */}
        <Card className="p-8 mb-8 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <div className="text-center space-y-4">
            <h2 className="text-3xl text-primary">Welcome to MPCF-LC Inventory System</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Scan QR codes to access office-specific inventory.
              Mariners' Polytechnic Colleges Foundation of Legaspi City - Albay Inc inventory tracking system.
            </p>
          </div>
        </Card>

        {/* QR Scanner Section */}
        <div className="max-w-2xl mx-auto mb-8">
          <Card className="p-8">
            <div className="space-y-6">
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-primary/10 p-4 rounded-full">
                    <QrCode className="w-12 h-12 text-primary" />
                  </div>
                </div>
                <h3 className="text-2xl text-primary mb-2">Scan QR Code</h3>
                <p className="text-muted-foreground">
                  Scan an office QR code to directly access their inventory
                </p>
              </div>
              <Button
                onClick={() => setShowScanner(!showScanner)}
                variant={showScanner ? 'outline' : 'default'}
                className="w-full"
                size="lg"
              >
                {showScanner ? 'Hide Scanner' : 'Start Scanning'}
              </Button>
            </div>
          </Card>
        </div>

        {/* QR Scanner Component */}
        {showScanner && (
          <div className="max-w-2xl mx-auto mb-8">
            <QRScanner onScanSuccess={handleScanSuccess} />
          </div>
        )}

        {/* Scan Result Message */}
        {scanMessage && (
          <div className="max-w-2xl mx-auto mb-8">
            <Card className={`p-6 ${
              scanMessage.type === 'success' 
                ? 'bg-green-50 border-green-200' 
                : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex items-center gap-3">
                {scanMessage.type === 'success' && (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                )}
                <p className={`${
                  scanMessage.type === 'success' 
                    ? 'text-green-800' 
                    : 'text-red-800'
                }`}>
                  {scanMessage.text}
                </p>
              </div>
            </Card>
          </div>
        )}

        {/* Info Section */}
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-muted/30">
            <div className="text-center space-y-4">
              <h3 className="text-xl text-primary">How It Works</h3>
              <div className="grid md:grid-cols-3 gap-6 mt-6">
                <div className="space-y-2">
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-xl text-primary">1</span>
                  </div>
                  <h4 className="font-medium">Scan QR Code</h4>
                  <p className="text-sm text-muted-foreground">
                    Use the scanner above to scan any office QR code
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-xl text-primary">2</span>
                  </div>
                  <h4 className="font-medium">Access Inventory</h4>
                  <p className="text-sm text-muted-foreground">
                    View the complete inventory for that specific office
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-xl text-primary">3</span>
                  </div>
                  <h4 className="font-medium">Track Items</h4>
                  <p className="text-sm text-muted-foreground">
                    Check status, availability, and item details
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground mt-16 py-6">
        <div className="container mx-auto px-4 text-center text-sm opacity-90">
          <p>&copy; 2026 Mariners' Polytechnic Colleges Foundation of Legaspi City - Albay Inc</p>
          <p className="mt-1">QR Code Based Inventory Management System</p>
        </div>
      </footer>
    </div>
  );
}