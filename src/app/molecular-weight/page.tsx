"use client"

import React, { useState } from "react"
import Layout from "@/components/Layout"
import { Card, CardContent } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { Scale, AlertCircle, Calculator, Delete, Copy, Info } from "lucide-react"

// Simplified Periodic Table Data (Mass in g/mol)
const periodicTable: Record<string, number> = {
  H: 1.008, He: 4.0026, Li: 6.94, Be: 9.0122, B: 10.81, C: 12.011, N: 14.007,
  O: 15.999, F: 18.998, Ne: 20.180, Na: 22.990, Mg: 24.305, Al: 26.982,
  Si: 28.085, P: 30.974, S: 32.06, Cl: 35.45, Ar: 39.95, K: 39.098,
  Ca: 40.078, Sc: 44.956, Ti: 47.867, V: 50.942, Cr: 51.996, Mn: 54.938,
  Fe: 55.845, Co: 58.933, Ni: 58.693, Cu: 63.546, Zn: 65.38, Ga: 69.723,
  Ge: 72.630, As: 74.922, Se: 78.971, Br: 79.904, Kr: 83.798, Rb: 85.468,
  Sr: 87.62, Y: 88.906, Zr: 91.224, Nb: 92.906, Mo: 95.95, Tc: 98,
  Ru: 101.07, Rh: 102.91, Pd: 106.42, Ag: 107.87, Cd: 112.41, In: 114.82,
  Sn: 118.71, Sb: 121.76, Te: 127.60, I: 126.90, Xe: 131.29, Cs: 132.91,
  Ba: 137.33, La: 138.91, Ce: 140.12, Pr: 140.91, Nd: 144.24, Pm: 145,
  Sm: 150.36, Eu: 151.96, Gd: 157.25, Tb: 158.93, Dy: 162.50, Ho: 164.93,
  Er: 167.26, Tm: 168.93, Yb: 173.05, Lu: 174.97, Hf: 178.49, Ta: 180.95,
  W: 183.84, Re: 186.21, Os: 190.23, Ir: 192.22, Pt: 195.08, Au: 196.97,
  Hg: 200.59, Tl: 204.38, Pb: 207.2, Bi: 208.98, Po: 209, At: 210, Rn: 222
}

export default function MolecularWeightFinder() {
  const [formula, setFormula] = useState("")
  const [result, setResult] = useState<number | null>(null)
  const [breakdown, setBreakdown] = useState<Array<{element: string, count: number, mass: number}>>([])
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)

  const calculateMW = () => {
    setError("")
    setResult(null)
    setBreakdown([])
    setCopied(false)

    if (!formula.trim()) {
      setError("Please enter a chemical formula.")
      return
    }

    try {
      // Basic parser for formulas like H2O, C6H12O6, NaCl
      // Doesn't support brackets like Ca(OH)2 in this MVP for simplicity
      if (formula.includes("(") || formula.includes(")")) {
        throw new Error("Formulas with parentheses are not supported in this version.")
      }

      const regex = /([A-Z][a-z]*)(\d*)/g
      let totalMW = 0
      let match
      let isValidCount = 0
      
      const parts = []

      while ((match = regex.exec(formula)) !== null) {
        isValidCount += match[0].length
        const element = match[1]
        const count = match[2] ? parseInt(match[2], 10) : 1

        const elementMass = periodicTable[element]
        if (!elementMass) {
          throw new Error(`Unknown element: ${element}`)
        }

        totalMW += elementMass * count
        parts.push({ element, count, mass: elementMass * count })
      }

      if (isValidCount !== formula.replace(/\s+/g, '').length) {
        throw new Error("Invalid formula format. Please check casing (e.g., NaCl, not NAcl).")
      }

      setResult(totalMW)
      setBreakdown(parts)
    } catch (err: any) {
      setError(err.message || "Failed to parse formula.")
    }
  }

  const copyResult = () => {
    if (result !== null) {
      navigator.clipboard.writeText(`${result.toFixed(4)} g/mol`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const clearForm = () => {
    setFormula("")
    setResult(null)
    setBreakdown([])
    setError("")
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[80vh]">
        <div className="w-full">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="text-4xl">⚛️</span>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Molecular Weight</h1>
              <p className="text-sm text-gray-500">Calculate exact molar mass from formulas.</p>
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Chemical Formula
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g., C6H12O6, NaCl, H2O"
                    value={formula}
                    onChange={(e) => setFormula(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && calculateMW()}
                    className="font-mono text-lg"
                  />
                  <div className="flex items-center gap-2 mt-2">
                    <Info className="w-4 h-4 text-purple-500 flex-shrink-0" />
                    <p className="text-xs text-purple-600/80">Note: Case sensitive (Na, not NA). Parentheses not yet supported.</p>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <Button onClick={calculateMW} className="flex-1 bg-purple-600 hover:bg-purple-700 transition-colors" size="lg">
                    <Calculator className="w-4 h-4 mr-2" /> Calculate
                  </Button>
                  <Button onClick={clearForm} variant="outline" className="px-6 text-gray-600 hover:bg-gray-100" size="lg">
                    <Delete className="w-4 h-4 mr-2" /> Clear
                  </Button>
                </div>
              </div>

              {result !== null && (
                <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="p-6 bg-purple-50 border border-purple-100 rounded-t-xl text-center relative shadow-sm">
                    <p className="text-sm text-purple-600 font-medium mb-1 uppercase tracking-wider">Molar Mass</p>
                    <p className="text-4xl font-bold text-purple-900">{result.toFixed(4)} <span className="text-xl font-normal text-purple-700 ml-1">g/mol</span></p>
                    <Button 
                      variant="ghost" 
                      onClick={copyResult} 
                      className="absolute top-4 right-4 text-purple-500 hover:text-purple-700 hover:bg-purple-100"
                    >
                      {copied ? <span className="text-xs font-bold text-green-600">Copied!</span> : <Copy className="w-5 h-5" />}
                    </Button>
                  </div>
                  
                  <div className="border border-t-0 border-purple-100 rounded-b-xl overflow-hidden shadow-sm">
                    <div className="bg-purple-100/50 px-4 py-3 border-b border-purple-100 flex justify-between text-xs font-semibold text-purple-800 uppercase tracking-wider">
                      <span>Element</span>
                      <span>Atoms</span>
                      <span>Mass contribution</span>
                    </div>
                    <div className="bg-white divide-y divide-purple-50 max-h-64 overflow-y-auto">
                      {breakdown.map((item, idx) => (
                        <div key={idx} className="flex justify-between px-4 py-3 text-sm text-gray-700 hover:bg-purple-50/30 transition-colors">
                          <span className="font-mono font-medium text-purple-900">{item.element}</span>
                          <span className="text-gray-500 bg-gray-100 px-2 rounded-full text-xs py-0.5">×{item.count}</span>
                          <span className="font-mono">{item.mass.toFixed(4)}</span>
                        </div>
                      ))}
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
