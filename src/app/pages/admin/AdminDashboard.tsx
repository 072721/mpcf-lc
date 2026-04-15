import { useNavigate } from 'react-router';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { inventoryItems, auditLogs, offices } from '../../data/mockData';
import { 
  Package, 
  Building2, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  TrendingUp,
  Activity
} from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  // Calculate statistics
  const stats = {
    totalItems: inventoryItems.length,
    totalOffices: offices.length,
    available: inventoryItems.filter(i => i.status === 'available').length,
    inUse: inventoryItems.filter(i => i.status === 'in-use').length,
    maintenance: inventoryItems.filter(i => i.status === 'maintenance').length,
    damaged: inventoryItems.filter(i => i.status === 'damaged').length,
    missing: inventoryItems.filter(i => i.status === 'missing').length,
  };

  // Get recent activities
  const recentActivities = auditLogs.slice(0, 5);

  // Get items needing attention
  const itemsNeedingAttention = inventoryItems.filter(
    i => i.status === 'maintenance' || i.status === 'damaged' || i.status === 'missing'
  ).slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-primary mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of inventory system metrics and recent activities
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 border-primary/20">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-primary/10 p-3 rounded-lg">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <h3 className="text-2xl mb-1">{stats.totalItems}</h3>
          <p className="text-sm text-muted-foreground">Total Inventory Items</p>
        </Card>

        <Card className="p-6 border-blue-200">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <h3 className="text-2xl mb-1">{stats.totalOffices}</h3>
          <p className="text-sm text-muted-foreground">Active Offices</p>
        </Card>

        <Card className="p-6 border-green-200">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <h3 className="text-2xl mb-1">{stats.available}</h3>
          <p className="text-sm text-muted-foreground">Available Items</p>
        </Card>

        <Card className="p-6 border-orange-200">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-orange-100 p-3 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <h3 className="text-2xl mb-1">
            {stats.maintenance + stats.damaged + stats.missing}
          </h3>
          <p className="text-sm text-muted-foreground">Needs Attention</p>
        </Card>
      </div>

      {/* Status Overview */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg text-primary mb-4 flex items-center gap-2">
            <Package className="w-5 h-5" />
            Inventory Status Overview
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-sm">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm">{stats.available}</span>
                <Badge variant="outline">{((stats.available / stats.totalItems) * 100).toFixed(1)}%</Badge>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-sm">In Use</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm">{stats.inUse}</span>
                <Badge variant="outline">{((stats.inUse / stats.totalItems) * 100).toFixed(1)}%</Badge>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="text-sm">Maintenance</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm">{stats.maintenance}</span>
                <Badge variant="outline">{((stats.maintenance / stats.totalItems) * 100).toFixed(1)}%</Badge>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500" />
                <span className="text-sm">Damaged</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm">{stats.damaged}</span>
                <Badge variant="outline">{((stats.damaged / stats.totalItems) * 100).toFixed(1)}%</Badge>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-sm">Missing</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm">{stats.missing}</span>
                <Badge variant="outline">{((stats.missing / stats.totalItems) * 100).toFixed(1)}%</Badge>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg text-primary mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Recent Activity
          </h3>
          <div className="space-y-4">
            {recentActivities.map((log) => (
              <div key={log.id} className="flex items-start gap-3 pb-4 border-b last:border-0">
                <Clock className="w-4 h-4 text-muted-foreground mt-1" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-medium">{log.userName}</span> {log.action.toLowerCase()}
                  </p>
                  {log.itemName && (
                    <p className="text-xs text-muted-foreground truncate">{log.itemName}</p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {new Date(log.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Items Needing Attention */}
      <Card className="overflow-hidden">
        <div className="p-6 border-b bg-muted/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              <h3 className="text-lg">Items Requiring Attention</h3>
            </div>
            <Button variant="outline" size="sm" onClick={() => navigate('/admin/dashboard/inventory')}>
              View All
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Item Name</TableHead>
                <TableHead>Office</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {itemsNeedingAttention.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-500" />
                    <p>All items are in good condition</p>
                  </TableCell>
                </TableRow>
              ) : (
                itemsNeedingAttention.map((item) => {
                  const office = offices.find(o => o.id === item.officeId);
                  const getStatusColor = (status: string) => {
                    switch (status) {
                      case 'maintenance': return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
                      case 'damaged': return 'bg-orange-100 text-orange-800 hover:bg-orange-100';
                      case 'missing': return 'bg-red-100 text-red-800 hover:bg-red-100';
                      default: return '';
                    }
                  };

                  return (
                    <TableRow key={item.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div>
                          <div>{item.name}</div>
                          <div className="text-xs text-muted-foreground">{item.serialNumber}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{office?.code}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(item.status)}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(item.lastUpdated).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm" onClick={() => navigate('/admin/dashboard/inventory')}>
                          Review
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
