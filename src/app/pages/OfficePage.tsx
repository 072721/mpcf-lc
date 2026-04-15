import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { getOfficeById, getInventoryByOffice } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { ArrowLeft, Package, Filter, Search, Download } from 'lucide-react';

export default function OfficePage() {
  const { officeId } = useParams();
  const navigate = useNavigate();
  const office = officeId ? getOfficeById(officeId) : undefined;
  const inventoryItems = officeId ? getInventoryByOffice(officeId) : [];

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  if (!office) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-xl mb-4">Office Not Found</h2>
          <Button onClick={() => navigate('/')}>Return Home</Button>
        </Card>
      </div>
    );
  }

  // Get unique categories
  const categories = Array.from(new Set(inventoryItems.map(item => item.category)));

  // Filter items
  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.serialNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleExportCSV = () => {
    const headers = [
      'Item Name',
      'Serial Number',
      'Category',
      'Status',
      'Condition',
      'Quantity',
      'Location',
      'Last Updated'
    ];
    const rows = filteredItems.map(item => [
      item.name,
      item.serialNumber,
      item.category,
      item.status,
      item.condition,
      item.quantity,
      item.location,
      item.lastUpdated,
    ]);
    const csvContent = [headers, ...rows]
      .map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(','))
      .join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${office?.code || 'office'}-inventory.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Calculate statistics
  const stats = {
    total: inventoryItems.length,
    available: inventoryItems.filter(i => i.status === 'available').length,
    inUse: inventoryItems.filter(i => i.status === 'in-use').length,
    maintenance: inventoryItems.filter(i => i.status === 'maintenance').length,
    missing: inventoryItems.filter(i => i.status === 'missing').length,
    damaged: inventoryItems.filter(i => i.status === 'damaged').length,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800 hover:bg-green-100';
      case 'in-use': return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
      case 'missing': return 'bg-red-100 text-red-800 hover:bg-red-100';
      case 'damaged': return 'bg-orange-100 text-orange-800 hover:bg-orange-100';
      default: return '';
    }
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'excellent': return 'bg-emerald-100 text-emerald-800 hover:bg-emerald-100';
      case 'good': return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
      case 'fair': return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
      case 'poor': return 'bg-red-100 text-red-800 hover:bg-red-100';
      default: return '';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/')}
                className="text-primary-foreground hover:bg-primary-foreground/10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl">{office.name}</h1>
                  <Badge variant="secondary" className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20">
                    {office.code}
                  </Badge>
                </div>
                <p className="text-sm opacity-90 mt-1">{office.description}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <Card className="p-4 border-primary/20">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Total Items</p>
              <p className="text-2xl text-primary">{stats.total}</p>
            </div>
          </Card>
          <Card className="p-4 border-green-200">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Available</p>
              <p className="text-2xl text-green-600">{stats.available}</p>
            </div>
          </Card>
          <Card className="p-4 border-blue-200">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">In Use</p>
              <p className="text-2xl text-blue-600">{stats.inUse}</p>
            </div>
          </Card>
          <Card className="p-4 border-yellow-200">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Maintenance</p>
              <p className="text-2xl text-yellow-600">{stats.maintenance}</p>
            </div>
          </Card>
          <Card className="p-4 border-orange-200">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Damaged</p>
              <p className="text-2xl text-orange-600">{stats.damaged}</p>
            </div>
          </Card>
          <Card className="p-4 border-red-200">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Missing</p>
              <p className="text-2xl text-red-600">{stats.missing}</p>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-primary" />
            <h3 className="text-lg">Filters</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="in-use">In Use</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="damaged">Damaged</SelectItem>
                <SelectItem value="missing">Missing</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Inventory Table */}
        <Card className="overflow-hidden">
          <div className="p-6 border-b bg-muted/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                <h3 className="text-lg">Inventory Items</h3>
                <Badge variant="secondary">{filteredItems.length}</Badge>
              </div>
              <Button variant="outline" size="sm" onClick={handleExportCSV}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Item Name</TableHead>
                  <TableHead>Serial Number</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Condition</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Last Updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No items found matching your filters
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredItems.map((item) => (
                    <TableRow key={item.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div>
                          <div>{item.name}</div>
                          <div className="text-xs text-muted-foreground">{item.description}</div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{item.serialNumber}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(item.status)}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getConditionColor(item.condition)}>
                          {item.condition}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">{item.quantity}</TableCell>
                      <TableCell className="text-sm">{item.location}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(item.lastUpdated).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      </main>
    </div>
  );
}
