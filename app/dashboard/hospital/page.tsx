"use client"

import type React from "react"

import { useState, useRef } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Building2,
  Upload,
  Download,
  FileText,
  CheckCircle,
  Clock,
  AlertTriangle,
  RefreshCw,
  Database,
  Activity,
  BarChart3,
  Settings,
  LogOut,
  Eye,
  Pause,
  LinkIcon,
} from "lucide-react"
import Link from "next/link"

interface BatchJob {
  id: string
  fileName: string
  recordCount: number
  status: "processing" | "completed" | "failed" | "pending"
  progress: number
  mappedCount: number
  errorCount: number
  blockchainConfirmed: number
  uploadTime: string
  completionTime?: string
}

interface APIConnection {
  id: string
  name: string
  type: "EMR" | "EHR" | "PACS" | "LIS"
  status: "connected" | "disconnected" | "error"
  lastSync: string
  recordsProcessed: number
  errorRate: number
}

const sampleBatches: BatchJob[] = [
  {
    id: "batch_001",
    fileName: "patient_records_jan_2025.csv",
    recordCount: 1250,
    status: "completed",
    progress: 100,
    mappedCount: 1245,
    errorCount: 5,
    blockchainConfirmed: 1245,
    uploadTime: "2025-01-27 09:30",
    completionTime: "2025-01-27 10:15",
  },
  {
    id: "batch_002",
    fileName: "emergency_dept_codes.xlsx",
    recordCount: 850,
    status: "processing",
    progress: 65,
    mappedCount: 553,
    errorCount: 2,
    blockchainConfirmed: 551,
    uploadTime: "2025-01-27 11:00",
  },
  {
    id: "batch_003",
    fileName: "outpatient_visits.csv",
    recordCount: 2100,
    status: "pending",
    progress: 0,
    mappedCount: 0,
    errorCount: 0,
    blockchainConfirmed: 0,
    uploadTime: "2025-01-27 12:30",
  },
]

const sampleConnections: APIConnection[] = [
  {
    id: "emr_001",
    name: "Epic MyChart Integration",
    type: "EMR",
    status: "connected",
    lastSync: "2025-01-27 13:45",
    recordsProcessed: 15420,
    errorRate: 0.2,
  },
  {
    id: "ehr_001",
    name: "Cerner PowerChart",
    type: "EHR",
    status: "connected",
    lastSync: "2025-01-27 13:30",
    recordsProcessed: 8950,
    errorRate: 0.1,
  },
  {
    id: "pacs_001",
    name: "GE Healthcare PACS",
    type: "PACS",
    status: "error",
    lastSync: "2025-01-27 10:15",
    recordsProcessed: 2340,
    errorRate: 2.5,
  },
]

export default function HospitalAdminDashboard() {
  const [batches, setBatches] = useState<BatchJob[]>(sampleBatches)
  const [connections, setConnections] = useState<APIConnection[]>(sampleConnections)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    setUploadProgress(0)

    // Simulate file upload and processing
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)

          // Add new batch job
          const newBatch: BatchJob = {
            id: `batch_${Date.now()}`,
            fileName: file.name,
            recordCount: Math.floor(Math.random() * 1000) + 500,
            status: "processing",
            progress: 0,
            mappedCount: 0,
            errorCount: 0,
            blockchainConfirmed: 0,
            uploadTime: new Date().toLocaleString(),
          }

          setBatches([newBatch, ...batches])
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
      case "connected":
        return "bg-green-100 text-green-800 border-green-200"
      case "processing":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "failed":
      case "error":
      case "disconnected":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
      case "connected":
        return <CheckCircle className="h-4 w-4" />
      case "processing":
        return <RefreshCw className="h-4 w-4 animate-spin" />
      case "pending":
        return <Clock className="h-4 w-4" />
      case "failed":
      case "error":
      case "disconnected":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const totalRecords = batches.reduce((sum, batch) => sum + batch.recordCount, 0)
  const totalMapped = batches.reduce((sum, batch) => sum + batch.mappedCount, 0)
  const totalErrors = batches.reduce((sum, batch) => sum + batch.errorCount, 0)
  const totalConfirmed = batches.reduce((sum, batch) => sum + batch.blockchainConfirmed, 0)

  return (
    <AuthGuard requiredRole="hospital">
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <div className="medical-gradient p-2 rounded-lg">
                  <Building2 className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold">Hospital Admin Dashboard</h1>
                  <p className="text-sm text-muted-foreground">Batch Processing & Compliance Management</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="flex items-center space-x-1">
                  <Building2 className="h-3 w-3" />
                  <span>Metro Health System</span>
                </Badge>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/login">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Records</p>
                    <p className="text-2xl font-bold">{totalRecords.toLocaleString()}</p>
                  </div>
                  <Database className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Successfully Mapped</p>
                    <p className="text-2xl font-bold text-green-600">{totalMapped.toLocaleString()}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Blockchain Confirmed</p>
                    <p className="text-2xl font-bold text-blue-600">{totalConfirmed.toLocaleString()}</p>
                  </div>
                  <LinkIcon className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Processing Errors</p>
                    <p className="text-2xl font-bold text-red-600">{totalErrors}</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-red-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="batch" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="batch">Batch Processing</TabsTrigger>
              <TabsTrigger value="integrations">API Integrations</TabsTrigger>
              <TabsTrigger value="compliance">Compliance Reports</TabsTrigger>
              <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            </TabsList>

            <TabsContent value="batch" className="space-y-6">
              {/* Upload Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Upload className="h-5 w-5" />
                    <span>Batch Upload</span>
                  </CardTitle>
                  <CardDescription>Upload CSV/Excel files for bulk NAMASTE ↔ ICD-11 mapping</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                      className="medical-gradient text-white"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      {isUploading ? "Uploading..." : "Select File"}
                    </Button>
                    <div className="text-sm text-muted-foreground">Supported formats: CSV, Excel (.xlsx, .xls)</div>
                  </div>

                  {isUploading && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Upload Progress</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <Progress value={uploadProgress} className="w-full" />
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Batch Jobs Table */}
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Batch Processing Status</CardTitle>
                      <CardDescription>Monitor your bulk processing jobs</CardDescription>
                    </div>
                    <Button variant="outline" size="sm">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>File Name</TableHead>
                        <TableHead>Records</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Progress</TableHead>
                        <TableHead>Mapped</TableHead>
                        <TableHead>Errors</TableHead>
                        <TableHead>Blockchain</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {batches.map((batch) => (
                        <TableRow key={batch.id}>
                          <TableCell className="font-medium">{batch.fileName}</TableCell>
                          <TableCell>{batch.recordCount.toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(batch.status)}>
                              {getStatusIcon(batch.status)}
                              <span className="ml-1 capitalize">{batch.status}</span>
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Progress value={batch.progress} className="w-16" />
                              <span className="text-sm">{batch.progress}%</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-green-600">{batch.mappedCount}</TableCell>
                          <TableCell className="text-red-600">{batch.errorCount}</TableCell>
                          <TableCell className="text-blue-600">{batch.blockchainConfirmed}</TableCell>
                          <TableCell>
                            <div className="flex space-x-1">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                              {batch.status === "processing" && (
                                <Button variant="ghost" size="sm">
                                  <Pause className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="integrations" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="h-5 w-5" />
                    <span>API Integration Monitor</span>
                  </CardTitle>
                  <CardDescription>Monitor connections to EMR, EHR, and other healthcare systems</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {connections.map((connection) => (
                      <div key={connection.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="medical-gradient p-2 rounded-lg">
                              <Database className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <h3 className="font-semibold">{connection.name}</h3>
                              <p className="text-sm text-muted-foreground">{connection.type} Integration</p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(connection.status)}>
                            {getStatusIcon(connection.status)}
                            <span className="ml-1 capitalize">{connection.status}</span>
                          </Badge>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <div className="text-muted-foreground">Last Sync</div>
                            <div className="font-medium">{connection.lastSync}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Records Processed</div>
                            <div className="font-medium">{connection.recordsProcessed.toLocaleString()}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Error Rate</div>
                            <div
                              className={`font-medium ${connection.errorRate > 1 ? "text-red-600" : "text-green-600"}`}
                            >
                              {connection.errorRate}%
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-end space-x-2 mt-4">
                          <Button variant="outline" size="sm">
                            <Settings className="h-4 w-4 mr-2" />
                            Configure
                          </Button>
                          <Button variant="outline" size="sm">
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Sync Now
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View Logs
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="compliance" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <FileText className="h-5 w-5" />
                      <span>Compliance Reports</span>
                    </CardTitle>
                    <CardDescription>Generate and download compliance documentation</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        HIPAA Compliance Report (PDF)
                      </Button>
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        NDHM Audit Trail (CSV)
                      </Button>
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        Blockchain Verification Report
                      </Button>
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        Monthly Processing Summary
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="h-5 w-5" />
                      <span>Performance Metrics</span>
                    </CardTitle>
                    <CardDescription>Key performance indicators for your facility</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Mapping Accuracy</span>
                        <span className="font-semibold text-green-600">98.7%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Processing Speed</span>
                        <span className="font-semibold">1,250 records/hour</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Blockchain Confirmation</span>
                        <span className="font-semibold text-blue-600">99.9%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">System Uptime</span>
                        <span className="font-semibold">99.95%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="audit" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <LinkIcon className="h-5 w-5" />
                    <span>Blockchain Audit Trail</span>
                  </CardTitle>
                  <CardDescription>Immutable record of all batch processing activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {batches
                      .filter((batch) => batch.blockchainConfirmed > 0)
                      .map((batch) => (
                        <div key={batch.id} className="border rounded-lg p-4 bg-green-50/50">
                          <div className="flex justify-between items-start">
                            <div className="flex items-center space-x-3">
                              <CheckCircle className="h-5 w-5 text-green-600" />
                              <div>
                                <div className="font-semibold">{batch.fileName}</div>
                                <div className="text-sm text-muted-foreground">
                                  {batch.blockchainConfirmed} records confirmed on blockchain
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-medium">Verified</div>
                              <div className="text-xs text-muted-foreground">{batch.completionTime}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AuthGuard>
  )
}
