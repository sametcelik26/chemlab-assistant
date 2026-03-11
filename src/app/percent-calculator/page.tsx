"use client"

import React, { useState } from "react"
import Layout from "@/components/Layout"
import { Card, CardContent } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { AlertCircle, FileText, Delete, Calculator, Copy, Info } from "lucide-react"

export default function PercentCalculator() {
  const [mode, setMode] = useState("w/w")
  const [solute, setSolute] = useState("")
  const [soluteUnit, setSoluteUnit] = useState("g")
  const [solution, setSolution] = useState("")
  const [solutionUnit, setSolutionUnit] = useState("g")
  const [result, setResult] = useState<number | null>(null)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)

  const getMultiplier = (unit: string) => {
    switch(unit) {
      case "kg": return 1000;
      case "g": return 1;
      case "mg": return 0.001;
      case "L": return 1000;
      case "mL": return 1;
      default: return 1;
    }
  }

  const handleModeChange = (newMode: string) => {
    setMode(newMode)
    setResult(null)
    if (newMode === "w/w") {
      setSoluteUnit("g"); setSolutionUnit("g")
    } else if (newMode === "w/v") {
      setSoluteUnit("g"); setSolutionUnit("mL")
    } else {
      setSoluteUnit("mL"); setSolutionUnit("mL")
    }
  }

  const calculate = () => {
    setError("")
    setResult(null)
    setCopied(false)

    const vSolute = parseFloat(solute)
    const vSolution = parseFloat(solution)

    if (isNaN(vSolute) || isNaN(vSolution) || vSolute < 0 || vSolution <= 0) {
      setError("Please enter valid positive numbers.")
      return
    }

    const soluteBase = vSolute * getMultiplier(soluteUnit)
    const solutionBase = vSolution * getMultiplier(solutionUnit)

    if (soluteBase > solutionBase && (mode === "w/w" || mode === "v/v")) {
      setError("Solute amount cannot exceed total solution amount.")
      return
    }

    const percent = (soluteBase / solutionBase) * 100
    setResult(percent)
  }

  const copyResult = () => {
    if (result !== null) {
      navigator.clipboard.writeText(`${result.toFixed(4)} % ${mode}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const clearForm = () => {
    setSolute("")
    setSolution("")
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
              <h1 className="text-2xl font-bold text-gray-900">Percent Concentration</h1>
              <p className="text-sm text-gray-500">Calculate % w/w, % w/v, or % v/v</p>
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

              <div className="mb-6 flex justify-center">
                <div className="inline-flex rounded-md shadow-sm border border-gray-200" role="group">
                  {["w/w", "w/v", "v/v"].map((m) => (
                    <button
                      key={m}
                      onClick={() => handleModeChange(m)}
                      className={`px-4 py-2 text-sm font-medium ${
                        mode === m
                          ? "bg-blue-50 text-blue-700 font-bold"
                          : "bg-white text-gray-700 hover:bg-gray-50"
                      } border-r border-gray-200 last:border-r-0 first:rounded-l-md last:rounded-r-md transition-colors`}
                    >
                      % {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-medium text-gray-700">
                      Amount of Solute
                    </label>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="e.g., 5"
                      value={solute}
                      onChange={(e) => setSolute(e.target.value)}
                      className="flex-1"
                    />
                    <select
                      value={soluteUnit}
                      onChange={(e) => setSoluteUnit(e.target.value)}
                      className="w-24 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                    >
                      {mode === "v/v" ? (
                        <><option value="mL">mL</option><option value="L">L</option></>
                      ) : (
                        <><option value="mg">mg</option><option value="g">g</option><option value="kg">kg</option></>
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-medium text-gray-700">
                      Total Amount of Solution
                    </label>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="e.g., 100"
                      value={solution}
                      onChange={(e) => setSolution(e.target.value)}
                      className="flex-1"
                    />
                    <select
                      value={solutionUnit}
                      onChange={(e) => setSolutionUnit(e.target.value)}
                      className="w-24 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                    >
                      {mode === "w/w" ? (
                        <><option value="mg">mg</option><option value="g">g</option><option value="kg">kg</option></>
                      ) : (
                        <><option value="mL">mL</option><option value="L">L</option></>
                      )}
                    </select>
                  </div>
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
                    <p className="text-sm text-blue-600 font-medium mb-1 uppercase tracking-wider">Calculated Concentration</p>
                    <p className="text-4xl font-bold text-blue-900">{result.toFixed(4)} <span className="text-xl font-normal text-blue-700">% {mode}</span></p>
                    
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
                        This solution contains <strong>{result.toFixed(2)} parts</strong> of solute per 100 parts of total solution ({mode}).
                       </p>
                    </div>
                    <div className="border-t border-gray-200 pt-2 mt-1 text-xs text-gray-500">
                      <strong>Formula:</strong> % = (solute / solution) × 100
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
