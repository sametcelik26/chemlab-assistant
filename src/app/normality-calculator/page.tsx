"use client"

import React, { useState } from "react"
import Layout from "@/components/Layout"
import { Card, CardContent } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { AlertCircle, Calculator, Delete, Copy, Info } from "lucide-react"

export default function NormalityCalculator() {
  const [mass, setMass] = useState("")
  const [massUnit, setMassUnit] = useState("g")
  const [eqWeight, setEqWeight] = useState("")
  const [volume, setVolume] = useState("")
  const [volumeUnit, setVolumeUnit] = useState("L")
  const [result, setResult] = useState<number | null>(null)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)

  const calculate = () => {
    setError("")
    setResult(null)
    setCopied(false)

    const m = parseFloat(mass)
    const eq = parseFloat(eqWeight)
    const v = parseFloat(volume)

    if (isNaN(m) || isNaN(eq) || isNaN(v) || m <= 0 || eq <= 0 || v <= 0) {
      setError("Please enter valid positive numbers.")
      return
    }

    const massInGrams = massUnit === "mg" ? m / 1000 : m
    const volumeInLiters = volumeUnit === "mL" ? v / 1000 : v

    // Equivalents = Mass (g) / Equivalent Weight (g/eq)
    const equivalents = massInGrams / eq
    
    // Normality = Equivalents / Volume (L)
    const normality = equivalents / volumeInLiters

    setResult(normality)
  }

  const copyResult = () => {
    if (result !== null) {
      navigator.clipboard.writeText(`${result.toFixed(4)} N`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const clearForm = () => {
    setMass("")
    setEqWeight("")
    setVolume("")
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
              <h1 className="text-2xl font-bold text-gray-900">Normality Calculator</h1>
              <p className="text-sm text-gray-500">Calculate reactive capacity (N)</p>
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
                  <div className="flex justify-between items-center mb-1 group">
                    <label className="block text-sm font-medium text-gray-700">Mass of Solute</label>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="e.g., 40"
                      value={mass}
                      onChange={(e) => setMass(e.target.value)}
                      className="flex-1"
                    />
                    <select
                      value={massUnit}
                      onChange={(e) => setMassUnit(e.target.value)}
                      className="w-24 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="g">g</option>
                      <option value="mg">mg</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1 group relative">
                    <label className="block text-sm font-medium text-gray-700">
                      Equivalent Weight (g/eq)
                    </label>
                  </div>
                  <Input
                    type="number"
                    placeholder="e.g., 40.0 (NaOH has eq weight = molar mass)"
                    value={eqWeight}
                    onChange={(e) => setEqWeight(e.target.value)}
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-medium text-gray-700">Volume of Solution</label>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="e.g., 1"
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      className="flex-1"
                    />
                    <select
                      value={volumeUnit}
                      onChange={(e) => setVolumeUnit(e.target.value)}
                      className="w-24 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="L">L</option>
                      <option value="mL">mL</option>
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
                    <p className="text-sm text-blue-600 font-medium mb-1 uppercase tracking-wider">Normality</p>
                    <p className="text-4xl font-bold text-blue-900">{result.toFixed(4)} <span className="text-xl font-normal text-blue-700">N</span></p>
                    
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
                        The solution provides <strong>{result.toFixed(4)}</strong> equivalents of reactive species per liter of solution.
                       </p>
                    </div>
                    <div className="border-t border-gray-200 pt-2 mt-1 text-xs text-gray-500">
                      <strong>Formula:</strong> N = equivalents / volume (L)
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
