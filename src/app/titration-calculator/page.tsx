"use client"

import React, { useState } from "react"
import Layout from "@/components/Layout"
import { Card, CardContent } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { AlertCircle, Calculator, Delete, Copy, Info } from "lucide-react"

export default function TitrationCalculator() {
  const [titrantConcentration, setTitrantConcentration] = useState("")
  const [titrantVolume, setTitrantVolume] = useState("")
  const [analyteVolume, setAnalyteVolume] = useState("")
  
  // Stoichiometry ratios
  const [stoichiometry, setStoichiometry] = useState("1:1")
  
  const [result, setResult] = useState<number | null>(null)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)

  const calculate = () => {
    setError("")
    setResult(null)
    setCopied(false)

    const cT = parseFloat(titrantConcentration)
    const vT = parseFloat(titrantVolume)
    const vA = parseFloat(analyteVolume)

    if (isNaN(cT) || isNaN(vT) || isNaN(vA) || cT <= 0 || vT <= 0 || vA <= 0) {
      setError("Please enter valid positive numbers.")
      return
    }

    // Ratio parses "Analyte:Titrant" or vice versa. Usually we write it M1V1 / n1 = M2V2 / n2
    // Let's assume ratio is "TitrantMoles : AnalyteMoles" => "1:1", "1:2", "2:1"
    const [tMoles, aMoles] = stoichiometry.split(":").map(Number)
    
    // (cT * vT) / tMoles = (cA * vA) / aMoles
    // cA = (cT * vT * aMoles) / (vA * tMoles)
    const cA = (cT * vT * aMoles) / (vA * tMoles)

    setResult(cA)
  }

  const copyResult = () => {
    if (result !== null) {
      navigator.clipboard.writeText(`${result.toFixed(4)} M`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const clearForm = () => {
    setTitrantConcentration("")
    setTitrantVolume("")
    setAnalyteVolume("")
    setResult(null)
    setError("")
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[80vh]">
        <div className="w-full">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="text-4xl">🧬</span>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Titration Calculator</h1>
              <p className="text-sm text-gray-500">Calculate analyte concentration in an acid-base titration</p>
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-700 border-b pb-2">Titrant (Known)</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Concentration (M)</label>
                      <Input
                        type="number"
                        placeholder="e.g., 0.1"
                        value={titrantConcentration}
                        onChange={(e) => setTitrantConcentration(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Volume used (mL)</label>
                      <Input
                        type="number"
                        placeholder="e.g., 25"
                        value={titrantVolume}
                        onChange={(e) => setTitrantVolume(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-700 border-b pb-2">Analyte (Unknown)</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Volume (mL)</label>
                      <Input
                        type="number"
                        placeholder="e.g., 50"
                        value={analyteVolume}
                        onChange={(e) => setAnalyteVolume(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Reaction Ratio (Titrant:Analyte)</label>
                      <select
                        value={stoichiometry}
                        onChange={(e) => setStoichiometry(e.target.value)}
                        className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="1:1">1:1 (e.g. NaOH + HCl)</option>
                        <option value="1:2">1:2 (e.g. Ca(OH)2 + 2HCl)</option>
                        <option value="2:1">2:1 (e.g. 2NaOH + H2SO4)</option>
                      </select>
                    </div>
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
                    <p className="text-sm text-blue-600 font-medium mb-1 uppercase tracking-wider">Analyte Concentration</p>
                    <p className="text-4xl font-bold text-blue-900">
                      {result.toFixed(4)} <span className="text-xl font-normal text-blue-700 ml-1">M</span>
                    </p>
                    
                    <Button 
                      variant="ghost" 
                      onClick={copyResult} 
                      className="absolute top-4 right-4 text-blue-500 hover:text-blue-700 hover:bg-blue-100"
                    >
                      {copied ? <span className="text-xs font-bold text-green-600">Copied!</span> : <Copy className="w-5 h-5" />}
                    </Button>
                  </div>

                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 flex flex-col gap-2">
                    <div className="border-t border-gray-200 pt-2 mt-1 text-xs text-gray-500">
                      <span className="font-mono bg-gray-100 px-2 py-1 rounded block mb-2">
                        <strong>Formula:</strong> M₁ × V₁ = M₂ × V₂
                      </span>
                      <p className="text-gray-500">
                      <strong>Example:</strong> For a 1:1 reaction, if 0.1 M NaOH is titrated with 25 mL HCl over 50 mL of sample, the Analyte's Concentration is (0.1 × 25) / 50 = 0.05 M.
                      </p>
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
