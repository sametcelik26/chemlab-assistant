"use client"

import React, { useState } from "react"
import Layout from "@/components/Layout"
import { Card, CardContent } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { AlertCircle, Calculator, Delete, Copy, Info } from "lucide-react"

export default function DilutionCalculator() {
  const [stockConcentration, setStockConcentration] = useState("")
  const [stockUnit, setStockUnit] = useState("M")
  
  const [targetConcentration, setTargetConcentration] = useState("")
  const [targetUnit, setTargetUnit] = useState("M")
  
  const [finalVolume, setFinalVolume] = useState("")
  const [volumeUnit, setVolumeUnit] = useState("mL")
  
  const [resultStockVolume, setResultStockVolume] = useState<number | null>(null)
  const [resultSolventVolume, setResultSolventVolume] = useState<number | null>(null)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)

  // Normalize to base units for calculation based on M and mL
  const getMultiplier = (unit: string) => {
    switch(unit) {
      case "M": return 1;
      case "mM": return 1e-3;
      case "µM": return 1e-6;
      case "mL": return 1;
      case "µL": return 1e-3;
      default: return 1;
    }
  }

  const calculate = () => {
    setError("")
    setResultStockVolume(null)
    setResultSolventVolume(null)
    setCopied(false)

    const inputC1 = parseFloat(stockConcentration)
    const inputC2 = parseFloat(targetConcentration)
    const inputV2 = parseFloat(finalVolume)

    if (isNaN(inputC1) || isNaN(inputC2) || isNaN(inputV2) || inputC1 <= 0 || inputC2 <= 0 || inputV2 <= 0) {
      setError("Please enter valid positive numbers.")
      return
    }

    const c1 = inputC1 * getMultiplier(stockUnit)
    const c2 = inputC2 * getMultiplier(targetUnit)

    if (c2 > c1) {
      setError("Target concentration cannot be higher than stock concentration.")
      return
    }

    // Formula: C1V1 = C2V2 => V1 = (C2 * V2) / C1
    const v1 = (c2 * inputV2) / c1
    const solvent = inputV2 - v1

    setResultStockVolume(v1)
    setResultSolventVolume(solvent)
  }

  const copyResult = () => {
    if (resultStockVolume !== null) {
      navigator.clipboard.writeText(`${resultStockVolume.toFixed(4)} ${volumeUnit}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const clearForm = () => {
    setStockConcentration("")
    setTargetConcentration("")
    setFinalVolume("")
    setResultStockVolume(null)
    setResultSolventVolume(null)
    setError("")
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[80vh]">
        <div className="w-full">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="text-4xl">💧</span>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dilution Calculator</h1>
              <p className="text-sm text-gray-500">Calculate required stock using clear laboratory units.</p>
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
                      Stock Concentration
                    </label>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="e.g., 10"
                      value={stockConcentration}
                      onChange={(e) => setStockConcentration(e.target.value)}
                      className="flex-1"
                    />
                    <select 
                      value={stockUnit} 
                      onChange={(e) => setStockUnit(e.target.value)}
                      className="w-24 h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="M">M</option>
                      <option value="mM">mM</option>
                      <option value="µM">µM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1 group relative">
                    <label className="block text-sm font-medium text-gray-700">
                      Target Concentration
                    </label>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="e.g., 1"
                      value={targetConcentration}
                      onChange={(e) => setTargetConcentration(e.target.value)}
                      className="flex-1"
                    />
                    <select 
                      value={targetUnit} 
                      onChange={(e) => setTargetUnit(e.target.value)}
                      className="w-24 h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="M">M</option>
                      <option value="mM">mM</option>
                      <option value="µM">µM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1 group relative">
                    <label className="block text-sm font-medium text-gray-700">
                      Final Solution Volume
                    </label>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="e.g., 100"
                      value={finalVolume}
                      onChange={(e) => setFinalVolume(e.target.value)}
                      className="flex-1"
                    />
                    <select 
                      value={volumeUnit} 
                      onChange={(e) => setVolumeUnit(e.target.value)}
                      className="w-24 h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="mL">mL</option>
                      <option value="µL">µL</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <Button onClick={calculate} className="flex-1 bg-indigo-600 hover:bg-indigo-700 transition-colors" size="lg">
                    <Calculator className="w-4 h-4 mr-2" /> Calculate
                  </Button>
                  <Button onClick={clearForm} variant="outline" className="px-6 text-gray-600 hover:bg-gray-100" size="lg">
                    <Delete className="w-4 h-4 mr-2" /> Clear
                  </Button>
                </div>
              </div>

              {resultStockVolume !== null && resultSolventVolume !== null && (
                <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-lg text-center relative shadow-sm">
                      <p className="text-sm text-indigo-600 font-medium mb-1">Required Stock Volume</p>
                      <p className="text-2xl font-bold text-indigo-900">{resultStockVolume.toFixed(2)} <span className="text-sm font-normal">{volumeUnit}</span></p>
                      <Button 
                        variant="ghost" 
                        onClick={copyResult} 
                        className="absolute top-2 right-2 p-1 text-indigo-500 hover:text-indigo-700 hover:bg-indigo-100"
                      >
                        {copied ? <span className="text-[10px] font-bold text-green-600">Copied!</span> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center shadow-sm">
                      <p className="text-sm text-gray-600 font-medium mb-1">Solvent Volume (approx)</p>
                      <p className="text-2xl font-bold text-gray-900">{resultSolventVolume.toFixed(2)} <span className="text-sm font-normal">{volumeUnit}</span></p>
                    </div>
                  </div>

                  <div className="p-4 bg-indigo-50/50 text-indigo-800 rounded-lg text-sm border border-indigo-100 space-y-2">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 mt-0.5 text-indigo-500 flex-shrink-0" />
                      <div>
                        <p className="mb-2">
                          To prepare <strong>{finalVolume} {volumeUnit}</strong> of <strong>{targetConcentration} {targetUnit}</strong> solution from a <strong>{stockConcentration} {stockUnit}</strong> stock:
                        </p>
                        <ul className="list-disc pl-5 font-medium text-indigo-900">
                          <li>Required stock volume = {resultStockVolume.toFixed(2)} {volumeUnit}</li>
                          <li>Add solvent until the total volume reaches {finalVolume} {volumeUnit}.</li>
                        </ul>
                      </div>
                    </div>
                    <div className="text-xs text-indigo-600/70 border-t border-indigo-200 mt-2 pt-2">
                      <strong>Formula used:</strong> C₁V₁ = C₂V₂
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
