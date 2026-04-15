import { useState } from 'react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { offices, getInventoryByOffice } from '../../data/mockData';
import { Building2, Search, Plus, Eye } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function AdminOffices() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [officeDialogOpen, setOfficeDialogOpen] = useState(false);
  const [officeList, setOfficeList] = useState(offices);
  const [officeName, setOfficeName] = useState('');
  const [officeCode, setOfficeCode] = useState('');
  const [officeDescription, setOfficeDescription] = useState('');

  const filteredOffices = officeList.filter(office =>
    office.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    office.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddOffice = () => {
    const trimmedName = officeName.trim();
    const trimmedCode = officeCode.trim().toUpperCase();
    if (!trimmedName || !trimmedCode) {
      alert('Please provide both a name and code for the new office.');
      return;
    }

    const newOffice = {
      id: trimmedCode,
      name: trimmedName,
      code: trimmedCode,
      description: officeDescription.trim() || 'New office location.',
    };

    setOfficeList(prev => [...prev, newOffice]);
    setOfficeName('');
    setOfficeCode('');
    setOfficeDescription('');
    setOfficeDialogOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-primary mb-2">Office Management</h1>
          <p className="text-muted-foreground">
            Manage all office locations and their inventories
          </p>
        </div>
        <Dialog open={officeDialogOpen} onOpenChange={setOfficeDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Office
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Office</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label htmlFor="officeName" className="text-sm font-medium">
                  Office Name
                </label>
                <Input
                  id="officeName"
                  placeholder="Enter office name"
                  value={officeName}
                  onChange={(e) => setOfficeName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="officeCode" className="text-sm font-medium">
                  Office Code
                </label>
                <Input
                  id="officeCode"
                  placeholder="Enter office code"
                  value={officeCode}
                  onChange={(e) => setOfficeCode(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="officeDescription" className="text-sm font-medium">
                  Description
                </label>
                <Textarea
                  id="officeDescription"
                  placeholder="Enter office description"
                  value={officeDescription}
                  onChange={(e) => setOfficeDescription(e.target.value)}
                />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button onClick={handleAddOffice}>Add Office</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card className="p-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search offices..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </Card>

      {/* Office Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOffices.map((office) => {
          const inventory = getInventoryByOffice(office.id);
          const stats = {
            total: inventory.length,
            available: inventory.filter(i => i.status === 'available').length,
            inUse: inventory.filter(i => i.status === 'in-use').length,
            needsAttention: inventory.filter(
              i => i.status === 'maintenance' || i.status === 'damaged' || i.status === 'missing'
            ).length,
          };

          return (
            <Card key={office.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Building2 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg text-primary">{office.name}</h3>
                      <Badge variant="secondary" className="mt-1">
                        {office.code}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {office.description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t">
                  <div className="text-center p-2 bg-muted/50 rounded">
                    <p className="text-xl text-primary">{stats.total}</p>
                    <p className="text-xs text-muted-foreground">Total Items</p>
                  </div>
                  <div className="text-center p-2 bg-green-50 rounded">
                    <p className="text-xl text-green-600">{stats.available}</p>
                    <p className="text-xs text-muted-foreground">Available</p>
                  </div>
                  <div className="text-center p-2 bg-blue-50 rounded">
                    <p className="text-xl text-blue-600">{stats.inUse}</p>
                    <p className="text-xs text-muted-foreground">In Use</p>
                  </div>
                  <div className="text-center p-2 bg-orange-50 rounded">
                    <p className="text-xl text-orange-600">{stats.needsAttention}</p>
                    <p className="text-xs text-muted-foreground">Attention</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => navigate(`/office/${office.id}`)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Inventory
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {filteredOffices.length === 0 && (
        <Card className="p-12 text-center">
          <Building2 className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">No offices found matching your search.</p>
        </Card>
      )}
    </div>
  );
}
