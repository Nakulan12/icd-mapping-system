"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Shield, Clock, CheckCircle, AlertCircle, Hash, Link, Database, Loader2 } from "lucide-react"

interface BlockchainTransaction {
  id: string
  hash: string
  timestamp: string
  type: "mapping" | "access" | "claim" | "verification"
  data: any
  status: "pending" | "confirmed" | "failed"
  gasUsed?: number
  blockNumber?: number
}

interface BlockchainSimulatorProps {
  onTransactionComplete?: (transaction: BlockchainTransaction) => void
}

export function BlockchainSimulator({ onTransactionComplete }: BlockchainSimulatorProps) {
  const [transactions, setTransactions] = useState<BlockchainTransaction[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [networkStats, setNetworkStats] = useState({
    blockHeight: 1847392,
    gasPrice: 25,
    networkHashRate: "245.7 TH/s",
    activeNodes: 8547,
  })

  // Simulate blockchain transaction
  const createTransaction = async (type: BlockchainTransaction["type"], data: any) => {
    setIsProcessing(true)

    const transaction: BlockchainTransaction = {
      id: `tx_${Date.now()}`,
      hash: `0x${Math.random().toString(16).substr(2, 64)}`,
      timestamp: new Date().toISOString(),
      type,
      data,
      status: "pending",
      gasUsed: Math.floor(Math.random() * 50000) + 21000,
      blockNumber: networkStats.blockHeight + 1,
    }

    setTransactions((prev) => [transaction, ...prev])

    // Simulate network processing time
    setTimeout(
      () => {
        setTransactions((prev) => prev.map((tx) => (tx.id === transaction.id ? { ...tx, status: "confirmed" } : tx)))
        setIsProcessing(false)
        setNetworkStats((prev) => ({ ...prev, blockHeight: prev.blockHeight + 1 }))
        onTransactionComplete?.(transaction)
      },
      Math.random() * 3000 + 2000,
    )

    return transaction
  }

  // Simulate different transaction types
  const simulateMapping = () => {
    createTransaction("mapping", {
      namasteCode: "HTN-001",
      icd11Code: "BA00.0",
      confidence: 98,
      doctorId: "dr_12345",
      hospitalId: "hosp_67890",
    })
  }

  const simulateAccess = () => {
    createTransaction("access", {
      patientId: "pat_54321",
      accessedBy: "dr_12345",
      recordType: "medical_history",
      permission: "read",
    })
  }

  const simulateClaim = () => {
    createTransaction("claim", {
      claimId: "claim_98765",
      patientId: "pat_54321",
      amount: 15000,
      icd11Codes: ["BA00.0", "5A11"],
      insuranceProvider: "ins_11111",
    })
  }

  const simulateVerification = () => {
    createTransaction("verification", {
      documentHash: `0x${Math.random().toString(16).substr(2, 64)}`,
      verifiedBy: "reg_authority_001",
      certificationType: "medical_license",
      validUntil: "2025-12-31",
    })
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "mapping":
        return <Hash className="w-4 h-4" />
      case "access":
        return <Shield className="w-4 h-4" />
      case "claim":
        return <Database className="w-4 h-4" />
      case "verification":
        return <CheckCircle className="w-4 h-4" />
      default:
        return <Link className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "text-green-600"
      case "pending":
        return "text-yellow-600"
      case "failed":
        return "text-red-600"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      {/* Network Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Blockchain Network Status
          </CardTitle>
          <CardDescription>Real-time healthcare blockchain network statistics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{networkStats.blockHeight.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Block Height</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{networkStats.gasPrice}</p>
              <p className="text-sm text-muted-foreground">Gas Price (Gwei)</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{networkStats.networkHashRate}</p>
              <p className="text-sm text-muted-foreground">Hash Rate</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{networkStats.activeNodes.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Active Nodes</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transaction Simulators */}
      <Card>
        <CardHeader>
          <CardTitle>Simulate Blockchain Transactions</CardTitle>
          <CardDescription>Test different types of healthcare blockchain transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button
              onClick={simulateMapping}
              disabled={isProcessing}
              variant="outline"
              className="h-auto p-4 flex flex-col gap-2 bg-transparent"
            >
              <Hash className="w-6 h-6" />
              <span className="text-sm">Code Mapping</span>
            </Button>

            <Button
              onClick={simulateAccess}
              disabled={isProcessing}
              variant="outline"
              className="h-auto p-4 flex flex-col gap-2 bg-transparent"
            >
              <Shield className="w-6 h-6" />
              <span className="text-sm">Record Access</span>
            </Button>

            <Button
              onClick={simulateClaim}
              disabled={isProcessing}
              variant="outline"
              className="h-auto p-4 flex flex-col gap-2 bg-transparent"
            >
              <Database className="w-6 h-6" />
              <span className="text-sm">Insurance Claim</span>
            </Button>

            <Button
              onClick={simulateVerification}
              disabled={isProcessing}
              variant="outline"
              className="h-auto p-4 flex flex-col gap-2 bg-transparent"
            >
              <CheckCircle className="w-6 h-6" />
              <span className="text-sm">Verification</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Recent Transactions
            {isProcessing && <Loader2 className="w-4 h-4 animate-spin" />}
          </CardTitle>
          <CardDescription>Live blockchain transaction feed</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Database className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No transactions yet. Simulate a transaction to get started.</p>
              </div>
            ) : (
              transactions.map((tx) => (
                <div key={tx.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getTransactionIcon(tx.type)}
                      <div>
                        <p className="font-medium capitalize">{tx.type.replace("_", " ")}</p>
                        <p className="text-sm text-muted-foreground">
                          Block #{tx.blockNumber} • {new Date(tx.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={tx.status === "confirmed" ? "default" : "secondary"}
                        className={getStatusColor(tx.status)}
                      >
                        {tx.status === "pending" && <Loader2 className="w-3 h-3 mr-1 animate-spin" />}
                        {tx.status === "confirmed" && <CheckCircle className="w-3 h-3 mr-1" />}
                        {tx.status === "failed" && <AlertCircle className="w-3 h-3 mr-1" />}
                        {tx.status}
                      </Badge>
                    </div>
                  </div>

                  <div className="text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Transaction Hash:</span>
                      <span className="font-mono">{tx.hash.substring(0, 20)}...</span>
                    </div>
                    {tx.gasUsed && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Gas Used:</span>
                        <span>{tx.gasUsed.toLocaleString()}</span>
                      </div>
                    )}
                  </div>

                  {tx.status === "pending" && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Confirmation Progress</span>
                        <span>Processing...</span>
                      </div>
                      <Progress value={65} className="h-1" />
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
