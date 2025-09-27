"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { BlockchainSimulator } from "@/components/blockchain-simulator"
import {
  Shield,
  FileText,
  AlertTriangle,
  CheckCircle,
  Search,
  Download,
  Eye,
  Users,
  Building2,
  Activity,
} from "lucide-react"

export default function RegulatorDashboard() {
  const [searchQuery, setSearchQuery] = useState("")

  const complianceReports = [
    {
      id: "1",
      hospital: "Apollo Hospital",
      date: "2024-01-15",
      status: "compliant",
      score: 98,
      issues: 0,
      mappings: 1247,
    },
    {
      id: "2",
      hospital: "Max Healthcare",
      date: "2024-01-14",
      status: "warning",
      score: 85,
      issues: 3,
      mappings: 892,
    },
    {
      id: "3",
      hospital: "Fortis Hospital",
      date: "2024-01-13",
      status: "non-compliant",
      score: 72,
      issues: 8,
      mappings: 654,
    },
  ]

  const auditLogs = [
    {
      id: "1",
      timestamp: "2024-01-15 14:30:00",
      action: "Code Mapping Audit",
      entity: "Apollo Hospital",
      result: "Passed",
      details: "All NAMASTE ↔ ICD-11 mappings verified",
    },
    {
      id: "2",
      timestamp: "2024-01-15 13:45:00",
      action: "Data Access Review",
      entity: "Dr. Sarah Johnson",
      result: "Approved",
      details: "Patient consent verified for record access",
    },
    {
      id: "3",
      timestamp: "2024-01-15 12:20:00",
      action: "Insurance Claim Validation",
      entity: "Star Health Insurance",
      result: "Flagged",
      details: "Unusual claim pattern detected - requires review",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Regulatory Dashboard</h1>
              <p className="text-muted-foreground mt-2">Healthcare compliance monitoring and audit oversight</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                <Shield className="w-4 h-4 mr-2" />
                Regulatory Authority
              </Badge>
              <div className="text-right">
                <p className="font-semibold">Health Ministry</p>
                <p className="text-sm text-muted-foreground">Compliance Officer</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Registered Hospitals</p>
                  <p className="text-2xl font-bold text-foreground">247</p>
                </div>
                <Building2 className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Doctors</p>
                  <p className="text-2xl font-bold text-foreground">12,847</p>
                </div>
                <Users className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Compliance Score</p>
                  <p className="text-2xl font-bold text-green-600">94%</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Daily Transactions</p>
                  <p className="text-2xl font-bold text-foreground">8,542</p>
                </div>
                <Activity className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="compliance" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="compliance">Compliance Reports</TabsTrigger>
            <TabsTrigger value="audit">Audit Logs</TabsTrigger>
            <TabsTrigger value="blockchain">Blockchain Monitor</TabsTrigger>
            <TabsTrigger value="analytics">System Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Hospital Compliance Overview</CardTitle>
                <CardDescription>
                  Real-time compliance monitoring for all registered healthcare providers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search hospitals, doctors, or compliance issues..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export Report
                  </Button>
                </div>

                <div className="space-y-4">
                  {complianceReports.map((report) => (
                    <div key={report.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          <div>
                            <h3 className="font-semibold">{report.hospital}</h3>
                            <p className="text-sm text-muted-foreground">Last audit: {report.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={
                              report.status === "compliant"
                                ? "default"
                                : report.status === "warning"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {report.status === "compliant" && <CheckCircle className="w-3 h-3 mr-1" />}
                            {report.status === "warning" && <AlertTriangle className="w-3 h-3 mr-1" />}
                            {report.status === "non-compliant" && <AlertTriangle className="w-3 h-3 mr-1" />}
                            {report.status.replace("-", " ")}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-2" />
                            Review
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Compliance Score</p>
                          <p className="font-medium text-lg">{report.score}%</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Issues Found</p>
                          <p className="font-medium text-lg">{report.issues}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Total Mappings</p>
                          <p className="font-medium text-lg">{report.mappings.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>System Audit Logs</CardTitle>
                <CardDescription>Comprehensive audit trail of all system activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-primary" />
                          <div>
                            <h3 className="font-semibold">{log.action}</h3>
                            <p className="text-sm text-muted-foreground">{log.timestamp}</p>
                          </div>
                        </div>
                        <Badge variant={log.result === "Passed" || log.result === "Approved" ? "default" : "secondary"}>
                          {log.result}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Entity</p>
                          <p className="font-medium">{log.entity}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Details</p>
                          <p className="font-medium">{log.details}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="blockchain" className="space-y-6">
            <BlockchainSimulator />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Performance</CardTitle>
                  <CardDescription>Real-time system metrics and performance indicators</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">API Response Time</span>
                      <span className="font-medium">245ms</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">System Uptime</span>
                      <span className="font-medium">99.97%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Active Connections</span>
                      <span className="font-medium">2,847</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Data Integrity</span>
                      <span className="font-medium">100%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Usage Statistics</CardTitle>
                  <CardDescription>Platform usage and adoption metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Daily Active Users</span>
                      <span className="font-medium">15,247</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Code Mappings/Day</span>
                      <span className="font-medium">8,542</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Insurance Claims</span>
                      <span className="font-medium">1,247</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Blockchain Transactions</span>
                      <span className="font-medium">12,847</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
