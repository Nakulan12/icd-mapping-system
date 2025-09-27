"use client"

import { useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  FileText,
  DollarSign,
  CheckCircle,
  Clock,
  AlertTriangle,
  Search,
  Filter,
  Download,
  Eye,
  RefreshCw,
  TrendingUp,
  Users,
  LogOut,
  LinkIcon,
  Shield,
  Activity,
} from "lucide-react"
import Link from "next/link"

interface Claim {
  id: string
  patientId: string
  patientName: string
  abhaId: string
  hospitalName: string
  namasteCode: string
  icdCode: string
  amount: number
  status: "pending" | "approved" | "rejected" | "paid"
  submissionDate: string
  processedDate?: string
  blockchainTx: string
  smartContractStatus: "validated" | "failed" | "pending"
  confidence: number
}

interface SmartContractLog {
  id: string
  claimId: string
  contractAddress: string
  status: "pass" | "fail" | "pending"
  validationRules: string[]
  timestamp: string
  gasUsed: number
  blockchainTx: string
}

const sampleClaims: Claim[] = [
  {
    id: "CLM-2025-001",
    patientId: "PAT-12345",
    patientName: "Rajesh Kumar",
    abhaId: "12-3456-7890-1234",
    hospitalName: "Metro Health System",
    namasteCode: "N001.2",
    icdCode: "R50.9",
    amount: 15000,
    status: "approved",
    submissionDate: "2025-01-27 09:30",
    processedDate: "2025-01-27 10:15",
    blockchainTx: "0x1a2b3c4d5e6f",
    smartContractStatus: "validated",
    confidence: 95,
  },
  {
    id: "CLM-2025-002",
    patientId: "PAT-12346",
    patientName: "Priya Sharma",
    abhaId: "12-3456-7890-1235",
    hospitalName: "City General Hospital",
    namasteCode: "N045.1",
    icdCode: "R06.02",
    amount: 25000,
    status: "pending",
    submissionDate: "2025-01-27 11:00",
    blockchainTx: "0x2b3c4d5e6f7g",
    smartContractStatus: "pending",
    confidence: 88,
  },
  {
    id: "CLM-2025-003",
    patientId: "PAT-12347",
    patientName: "Mohammed Ali",
    abhaId: "12-3456-7890-1236",
    hospitalName: "Apollo Hospitals",
    namasteCode: "N023.4",
    icdCode: "R10.9",
    amount: 18500,
    status: "paid",
    submissionDate: "2025-01-26 14:30",
    processedDate: "2025-01-27 08:45",
    blockchainTx: "0x3c4d5e6f7g8h",
    smartContractStatus: "validated",
    confidence: 92,
  },
]

const sampleSmartContractLogs: SmartContractLog[] = [
  {
    id: "SC-001",
    claimId: "CLM-2025-001",
    contractAddress: "0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4",
    status: "pass",
    validationRules: ["ICD-11 Code Valid", "Amount Within Limits", "Patient Eligibility Confirmed"],
    timestamp: "2025-01-27 10:15",
    gasUsed: 45000,
    blockchainTx: "0x1a2b3c4d5e6f",
  },
  {
    id: "SC-002",
    claimId: "CLM-2025-002",
    contractAddress: "0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4",
    status: "pending",
    validationRules: ["ICD-11 Code Valid", "Amount Verification Pending"],
    timestamp: "2025-01-27 11:00",
    gasUsed: 0,
    blockchainTx: "0x2b3c4d5e6f7g",
  },
]

export default function InsuranceDashboard() {
  const [claims, setClaims] = useState<Claim[]>(sampleClaims)
  const [smartContractLogs] = useState<SmartContractLog[]>(sampleSmartContractLogs)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null)

  const filteredClaims = claims.filter((claim) => {
    const matchesSearch =
      claim.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.abhaId.includes(searchTerm)

    const matchesStatus = statusFilter === "all" || claim.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
      case "paid":
      case "pass":
      case "validated":
        return "bg-green-100 text-green-800 border-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "rejected":
      case "fail":
      case "failed":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
      case "paid":
      case "pass":
      case "validated":
        return <CheckCircle className="h-4 w-4" />
      case "pending":
        return <Clock className="h-4 w-4" />
      case "rejected":
      case "fail":
      case "failed":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const totalClaims = claims.length
  const pendingClaims = claims.filter((c) => c.status === "pending").length
  const approvedClaims = claims.filter((c) => c.status === "approved").length
  const paidClaims = claims.filter((c) => c.status === "paid").length
  const totalAmount = claims.reduce((sum, claim) => sum + claim.amount, 0)
  const paidAmount = claims.filter((c) => c.status === "paid").reduce((sum, claim) => sum + claim.amount, 0)

  return (
    <AuthGuard requiredRole="insurance">
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <div className="medical-gradient p-2 rounded-lg">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold">Insurance Dashboard</h1>
                  <p className="text-sm text-muted-foreground">Claims Management & Smart Contracts</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="flex items-center space-x-1">
                  <Shield className="h-3 w-3" />
                  <span>HealthGuard Insurance</span>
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
                    <p className="text-sm font-medium text-muted-foreground">Total Claims</p>
                    <p className="text-2xl font-bold">{totalClaims}</p>
                  </div>
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Pending Review</p>
                    <p className="text-2xl font-bold text-yellow-600">{pendingClaims}</p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Approved Claims</p>
                    <p className="text-2xl font-bold text-green-600">{approvedClaims + paidClaims}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Paid</p>
                    <p className="text-2xl font-bold text-blue-600">₹{paidAmount.toLocaleString()}</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="claims" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="claims">Claims Overview</TabsTrigger>
              <TabsTrigger value="smart-contracts">Smart Contracts</TabsTrigger>
              <TabsTrigger value="real-time">Real-time Codes</TabsTrigger>
              <TabsTrigger value="reports">Reports & Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="claims" className="space-y-6">
              {/* Search and Filter */}
              <Card>
                <CardHeader>
                  <CardTitle>Claims Management</CardTitle>
                  <CardDescription>Review and process insurance claims with AI-verified codes</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search by patient name, claim ID, or ABHA ID..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-48">
                        <Filter className="h-4 w-4 mr-2" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="rejected">Rejected</SelectItem>
                        <SelectItem value="paid">Paid</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                  </div>

                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Claim ID</TableHead>
                        <TableHead>Patient</TableHead>
                        <TableHead>Hospital</TableHead>
                        <TableHead>Codes</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Smart Contract</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredClaims.map((claim) => (
                        <TableRow key={claim.id}>
                          <TableCell className="font-medium">{claim.id}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{claim.patientName}</div>
                              <div className="text-sm text-muted-foreground">{claim.abhaId}</div>
                            </div>
                          </TableCell>
                          <TableCell>{claim.hospitalName}</TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="text-sm">
                                <span className="font-mono">{claim.namasteCode}</span> →{" "}
                                <span className="font-mono">{claim.icdCode}</span>
                              </div>
                              <Badge variant="outline" className="text-xs">
                                {claim.confidence}% confidence
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">₹{claim.amount.toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(claim.status)}>
                              {getStatusIcon(claim.status)}
                              <span className="ml-1 capitalize">{claim.status}</span>
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(claim.smartContractStatus)}>
                              {getStatusIcon(claim.smartContractStatus)}
                              <span className="ml-1 capitalize">{claim.smartContractStatus}</span>
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-1">
                              <Button variant="ghost" size="sm" onClick={() => setSelectedClaim(claim)}>
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="smart-contracts" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <LinkIcon className="h-5 w-5" />
                    <span>Smart Contract Validation Logs</span>
                  </CardTitle>
                  <CardDescription>Automated validation results from blockchain smart contracts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {smartContractLogs.map((log) => (
                      <div key={log.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="medical-gradient p-2 rounded-lg">
                              <LinkIcon className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <div className="font-semibold">Claim {log.claimId}</div>
                              <div className="text-sm text-muted-foreground font-mono">{log.contractAddress}</div>
                            </div>
                          </div>
                          <Badge className={getStatusColor(log.status)}>
                            {getStatusIcon(log.status)}
                            <span className="ml-1 capitalize">{log.status}</span>
                          </Badge>
                        </div>

                        <div className="space-y-2 mb-4">
                          <div className="text-sm font-medium">Validation Rules:</div>
                          <div className="space-y-1">
                            {log.validationRules.map((rule, index) => (
                              <div key={index} className="flex items-center space-x-2 text-sm">
                                <CheckCircle className="h-3 w-3 text-green-600" />
                                <span>{rule}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <div className="text-muted-foreground">Timestamp</div>
                            <div className="font-medium">{log.timestamp}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Gas Used</div>
                            <div className="font-medium">{log.gasUsed.toLocaleString()}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground">Transaction</div>
                            <div className="font-mono text-xs">{log.blockchainTx}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="real-time" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="h-5 w-5" />
                    <span>Real-time ICD-11 Code Receipt</span>
                  </CardTitle>
                  <CardDescription>Live feed of AI-mapped codes from hospitals and doctors</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {claims.slice(0, 5).map((claim) => (
                      <div
                        key={claim.id}
                        className="flex items-center justify-between p-3 border rounded-lg bg-blue-50/50"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="medical-gradient p-2 rounded-full">
                            <Activity className="h-4 w-4 text-white animate-pulse-medical" />
                          </div>
                          <div>
                            <div className="font-medium">{claim.hospitalName}</div>
                            <div className="text-sm text-muted-foreground">
                              New mapping: {claim.namasteCode} → {claim.icdCode}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">₹{claim.amount.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">{claim.submissionDate}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 text-center">
                    <Button variant="outline">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh Feed
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TrendingUp className="h-5 w-5" />
                      <span>Analytics & Reports</span>
                    </CardTitle>
                    <CardDescription>Generate comprehensive insurance reports</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        Monthly Claims Report (PDF)
                      </Button>
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        Smart Contract Audit (CSV)
                      </Button>
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        Payment Summary Report
                      </Button>
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        Fraud Detection Analysis
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Users className="h-5 w-5" />
                      <span>Key Metrics</span>
                    </CardTitle>
                    <CardDescription>Performance indicators for claims processing</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Average Processing Time</span>
                        <span className="font-semibold">2.3 hours</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Auto-approval Rate</span>
                        <span className="font-semibold text-green-600">87.5%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Smart Contract Success</span>
                        <span className="font-semibold text-blue-600">99.2%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Cost Savings</span>
                        <span className="font-semibold text-green-600">₹2.4M/month</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AuthGuard>
  )
}
