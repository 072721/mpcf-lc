import { useState } from 'react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Label } from '../../components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { inventoryItems, offices, auditLogs } from '../../data/mockData';
import { FileText, Download, Calendar, TrendingUp, AlertCircle } from 'lucide-react';

export default function AdminReports() {
  const [reportType, setReportType] = useState<string>('inventory');
  const [officeFilter, setOfficeFilter] = useState<string>('all');

  const generateReport = () => {
    alert('Report generation functionality would connect to a backend service here.');
  };

  // Calculate statistics
  const stats = {
    totalItems: inventoryItems.length,
    available: inventoryItems.filter(i => i.status === 'available').length,
    inUse: inventoryItems.filter(i => i.status === 'in-use').length,
    maintenance: inventoryItems.filter(i => i.status === 'maintenance').length,
    damaged: inventoryItems.filter(i => i.status === 'damaged').length,
    missing: inventoryItems.filter(i => i.status === 'missing').length,
  };

  // Office-wise inventory count
  const officeInventoryCounts = offices.map(office => ({
    office,
    count: inventoryItems.filter(i => i.officeId === office.id).length,
    available: inventoryItems.filter(i => i.officeId === office.id && i.status === 'available').length,
    needsAttention: inventoryItems.filter(
      i => i.officeId === office.id && 
      (i.status === 'maintenance' || i.status === 'damaged' || i.status === 'missing')
    ).length,
  })).sort((a, b) => b.count - a.count);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-primary mb-2">Reports & Analytics</h1>
        <p className="text-muted-foreground">
          Generate comprehensive reports and analyze inventory data
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="p-6 border-primary/20">
          <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-lg">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-2xl">{stats.totalItems}</h3>
              <p className="text-sm text-muted-foreground">Total Items</p>
            </div>
          </div>
        </Card>
        <Card className="p-6 border-green-200">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-2xl">{stats.available}</h3>
              <p className="text-sm text-muted-foreground">Available</p>
            </div>
          </div>
        </Card>
        <Card className="p-6 border-blue-200">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-2xl">{stats.inUse}</h3>
              <p className="text-sm text-muted-foreground">In Use</p>
            </div>
          </div>
        </Card>
        <Card className="p-6 border-orange-200">
          <div className="flex items-center gap-4">
            <div className="bg-orange-100 p-3 rounded-lg">
              <AlertCircle className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="text-2xl">
                {stats.maintenance + stats.damaged + stats.missing}
              </h3>
              <p className="text-sm text-muted-foreground">Needs Attention</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Report Generator */}
      <Card className="p-6">
        <h3 className="text-lg text-primary mb-6 flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Generate Report
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="space-y-2">
            <Label htmlFor="reportType">Report Type</Label>
            <Select value={reportType} onValueChange={setReportType}>
              <SelectTrigger id="reportType">
                <SelectValue placeholder="Select report type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="inventory">Inventory Summary</SelectItem>
                <SelectItem value="status">Status Report</SelectItem>
                <SelectItem value="office">Office-wise Report</SelectItem>
                <SelectItem value="audit">Audit Log</SelectItem>
                <SelectItem value="maintenance">Maintenance Report</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="officeFilter">Office</Label>
            <Select value={officeFilter} onValueChange={setOfficeFilter}>
              <SelectTrigger id="officeFilter">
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
          <div className="flex items-end">
            <Button onClick={generateReport} className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Generate & Download
            </Button>
          </div>
        </div>
      </Card>

      {/* Office-wise Statistics */}
      <Card className="overflow-hidden">
        <div className="p-6 border-b bg-muted/30">
          <h3 className="text-lg text-primary flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Office-wise Inventory Statistics
          </h3>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Office</TableHead>
                <TableHead>Code</TableHead>
                <TableHead className="text-center">Total Items</TableHead>
                <TableHead className="text-center">Available</TableHead>
                <TableHead className="text-center">Needs Attention</TableHead>
                <TableHead className="text-center">Utilization</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {officeInventoryCounts.map(({ office, count, available, needsAttention }) => {
                const utilizationRate = count > 0 ? ((count - available) / count * 100).toFixed(1) : '0.0';
                return (
                  <TableRow key={office.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{office.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{office.code}</Badge>
                    </TableCell>
                    <TableCell className="text-center">{count}</TableCell>
                    <TableCell className="text-center">
                      <span className="text-green-600">{available}</span>
                    </TableCell>
                    <TableCell className="text-center">
                      {needsAttention > 0 ? (
                        <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
                          {needsAttention}
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground">0</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center gap-2 justify-center">
                        <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary"
                            style={{ width: `${utilizationRate}%` }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {utilizationRate}%
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Recent Audit Logs */}
      <Card className="overflow-hidden">
        <div className="p-6 border-b bg-muted/30">
          <h3 className="text-lg text-primary flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Recent Audit Logs
          </h3>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {auditLogs.slice(0, 10).map((log) => (
                <TableRow key={log.id} className="hover:bg-muted/50">
                  <TableCell className="text-sm">
                    {new Date(log.timestamp).toLocaleString()}
                  </TableCell>
                  <TableCell className="font-medium">{log.userName}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{log.action}</Badge>
                  </TableCell>
                  <TableCell className="text-sm">{log.itemName || '-'}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {log.details}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
