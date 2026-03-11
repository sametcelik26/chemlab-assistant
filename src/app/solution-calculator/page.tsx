"use client"

import React, { useState } from "react"
import Layout from "@/components/Layout"
import { Card, CardContent } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { AlertCircle, Calculator, Delete, Copy, Info } from "lucide-react"

export default function SolutionCalculator() {
  const [molarity, setMolarity] = useState("")
  const [volume, setVolume] = useState("")
  const [molecularWeight, setMolecularWeight] = useState("")
  const [result, setResult] = useState<number | null>(null)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)

  const calculate = () => {
    setError("")
    setResult(null)
    setCopied(false)

    const m = parseFloat(molarity)
    const v = parseFloat(volume)
    const mw = parseFloat(molecularWeight)

    if (isNaN(m) || isNaN(v) || isNaN(mw) || m <= 0 || v <= 0 || mw <= 0) {
      setError("Please enter valid positive numbers for all fields.")
      return
    }

    // Formula: Mass (g) = Molarity (mol/L) * Volume (L) * MW (g/mol)
    const volumeInLiters = v / 1000
    const mass = m * volumeInLiters * mw

    setResult(mass)
  }

  const copyResult = () => {
    if (result !== null) {
      navigator.clipboard.writeText(`${result.toFixed(4)} g`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const clearForm = () => {
    setMolarity("")
    setVolume("")
    setMolecularWeight("")
    setResult(null)
    setError("")
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[80vh]">
        <div className="w-full">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="text-4xl">🧪</span>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Solution Calculator</h1>
              <p className="text-sm text-gray-500">Calculate grams required to prepare a solution.</p>
            </div>
          </div>

          <Card className="shadow-lg border-gray-200 rounded-xl overflow-hidden">
            <CardContent className="p-8">
              {error && (
                <div className="mb-6 flex items-center gap-2 p-4 text-sm text-red-800 rounded-lg bg-red-50">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-1 group relative">
                    <label className="block text-sm font-medium text-gray-700">
                      Target Molarity (M or mol/L)
                    </label>
                  </div>
                  <Input
                    type="number"
                    placeholder="e.g., 0.5"
                    value={molarity}
                    onChange={(e) => setMolarity(e.target.value)}
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1 group relative">
                    <label className="block text-sm font-medium text-gray-700">
                      Final Volume (mL)
                    </label>
                  </div>
                  <Input
                    type="number"
                    placeholder="e.g., 1000"
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1 group relative">
                    <label className="block text-sm font-medium text-gray-700">
                      Molecular Weight (g/mol)
                    </label>
                  </div>
                  <Input
                    type="number"
                    placeholder="e.g., 58.44 (for NaCl)"
                    value={molecularWeight}
                    onChange={(e) => setMolecularWeight(e.target.value)}
                  />
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <Button onClick={calculate} className="flex-1 bg-blue-600 hover:bg-blue-700 transition-colors" size="lg">
                    <Calculator className="w-4 h-4 mr-2" /> Calculate
                  </Button>
                  <Button onClick={clearForm} variant="outline" className="px-6 text-gray-600 hover:bg-gray-100" size="lg">
                    <Delete className="w-4 h-4 mr-2" /> Clear
                  </Button>
                </div>
              </div>

              {result !== null && (
                <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="p-6 bg-blue-50 border border-blue-100 rounded-xl text-center relative shadow-sm">
                    <p className="text-sm text-blue-600 font-medium mb-1 uppercase tracking-wider">Required Mass</p>
                    <p className="text-4xl font-bold text-blue-900">{result.toFixed(4)} <span className="text-xl font-normal text-blue-700 ml-1">g</span></p>
                    
                    <Button 
                      variant="ghost" 
                      onClick={copyResult} 
                      className="absolute top-4 right-4 text-blue-500 hover:text-blue-700 hover:bg-blue-100"
                    >
                      {copied ? <span className="text-xs font-bold text-green-600">Copied!</span> : <Copy className="w-5 h-5" />}
                    </Button>
                  </div>

                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 flex flex-col gap-2">
                    <div className="flex items-start gap-2">
                       <Info className="w-4 h-4 mt-0.5 text-blue-500 flex-shrink-0" />
                       <p>
                        Dissolve <strong>{result.toFixed(4)} g</strong> of compound in slightly less than <strong>{volume} mL</strong> of solvent, then fill up to exactly <strong>{volume} mL</strong>.
                       </p>
                    </div>
                    <div className="border-t border-gray-200 pt-2 mt-1 text-xs text-gray-500">
                      <strong>Formula:</strong> Mass (g) = Molarity (mol/L) × Volume (L) × MW (g/mol)
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  )
}
