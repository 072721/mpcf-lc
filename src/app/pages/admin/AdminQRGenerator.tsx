import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Badge } from '../../components/ui/badge';
import { inventoryItems, offices } from '../../data/mockData';
import { QrCode, Download, Printer, Search } from 'lucide-react';

export default function AdminQRGenerator() {
  const [selectedItem, setSelectedItem] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOffice, setSelectedOffice] = useState<string>('all');

  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.serialNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesOffice = selectedOffice === 'all' || item.officeId === selectedOffice;
    return matchesSearch && matchesOffice;
  });

  const currentItem = inventoryItems.find(item => item.id === selectedItem);
  const currentOffice = currentItem ? offices.find(o => o.id === currentItem.officeId) : undefined;

  const downloadQR = () => {
    if (!currentItem) return;
    
    const svg = document.getElementById('qr-code-svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      
      const pngFile = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = `QR-${currentItem.qrCode}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  const printQR = () => {
    if (!currentItem) return;
    
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const qrElement = document.getElementById('qr-preview');
    if (!qrElement) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Print QR Code - ${currentItem.qrCode}</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              min-height: 100vh;
              margin: 0;
              padding: 20px;
            }
            .qr-container {
              text-align: center;
              border: 2px solid #0A3A7F;
              padding: 30px;
              border-radius: 10px;
            }
            h1 {
              color: #0A3A7F;
              margin-bottom: 10px;
            }
            .info {
              margin: 20px 0;
            }
            .info p {
              margin: 5px 0;
            }
            @media print {
              body {
                background: white;
              }
            }
          </style>
        </head>
        <body>
          <div class="qr-container">
            <h1>MPCF-LC</h1>
            <p>Inventory Management System</p>
            ${qrElement.innerHTML}
            <div class="info">
              <p><strong>Item:</strong> ${currentItem.name}</p>
              <p><strong>Office:</strong> ${currentOffice?.name || 'N/A'}</p>
              <p><strong>Serial:</strong> ${currentItem.serialNumber}</p>
              <p><strong>QR Code:</strong> ${currentItem.qrCode}</p>
            </div>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-primary mb-2">QR Code Generator</h1>
        <p className="text-muted-foreground">
          Generate and print QR codes for inventory items
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Selection Panel */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg text-primary mb-4 flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              Select Item
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="officeSelect">Filter by Office</Label>
                <Select value={selectedOffice} onValueChange={setSelectedOffice}>
                  <SelectTrigger id="officeSelect">
                    <SelectValue placeholder="Select office" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Offices</SelectItem>
                    {offices.map(office => (
                      <SelectItem key={office.id} value={office.id}>
                        {office.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="searchItem">Search Item</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="searchItem"
                    type="text"
                    placeholder="Search by name or serial..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="itemSelect">Select Item</Label>
                <Select value={selectedItem} onValueChange={setSelectedItem}>
                  <SelectTrigger id="itemSelect">
                    <SelectValue placeholder="Choose an item" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {filteredItems.length === 0 ? (
                      <div className="p-4 text-sm text-muted-foreground text-center">
                        No items found
                      </div>
                    ) : (
                      filteredItems.map(item => {
                        const office = offices.find(o => o.id === item.officeId);
                        return (
                          <SelectItem key={item.id} value={item.id}>
                            {item.name} - {office?.code} ({item.serialNumber})
                          </SelectItem>
                        );
                      })
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Item Details */}
          {currentItem && currentOffice && (
            <Card className="p-6">
              <h3 className="text-lg text-primary mb-4">Item Details</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Item Name</p>
                  <p className="font-medium">{currentItem.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Office</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline">{currentOffice.code}</Badge>
                    <span className="text-sm">{currentOffice.name}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Serial Number</p>
                  <p className="font-mono text-sm">{currentItem.serialNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <Badge variant="outline">{currentItem.category}</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">QR Code</p>
                  <p className="font-mono text-sm">{currentItem.qrCode}</p>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* QR Code Preview */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg text-primary mb-4">QR Code Preview</h3>
            
            {currentItem ? (
              <div id="qr-preview" className="space-y-6">
                <div className="flex justify-center p-8 bg-muted/30 rounded-lg">
                  <div className="bg-white p-6 rounded-lg shadow-lg">
                    <QRCodeSVG
                      id="qr-code-svg"
                      value={currentItem.qrCode}
                      size={256}
                      level="H"
                      includeMargin={true}
                    />
                  </div>
                </div>

                <div className="text-center space-y-2">
                  <p className="text-lg font-medium">{currentItem.name}</p>
                  <p className="text-sm text-muted-foreground">{currentItem.qrCode}</p>
                  <Badge variant="outline">{currentOffice?.name}</Badge>
                </div>

                <div className="flex gap-3">
                  <Button onClick={downloadQR} className="flex-1">
                    <Download className="w-4 h-4 mr-2" />
                    Download PNG
                  </Button>
                  <Button onClick={printQR} variant="outline" className="flex-1">
                    <Printer className="w-4 h-4 mr-2" />
                    Print
                  </Button>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>Tip:</strong> Print this QR code and attach it to the inventory item.
                    Scanning it will direct users to this item's inventory page.
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-16 text-center">
                <QrCode className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  Select an item to generate its QR code
                </p>
              </div>
            )}
          </Card>

          {/* Batch Generation */}
          <Card className="p-6">
            <h3 className="text-lg text-primary mb-4">Batch Generation</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Generate QR codes for multiple items at once
            </p>
            <Button variant="outline" className="w-full" disabled>
              Generate Batch QR Codes
              <span className="ml-2 text-xs">(Coming Soon)</span>
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
