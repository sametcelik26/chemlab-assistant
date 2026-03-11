"use client"

import React, { useState } from "react"
import Layout from "@/components/Layout"
import { Card, CardContent } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { AlertCircle, Calculator, Delete, Copy, Info } from "lucide-react"

export default function PhCalculator() {
  const [mode, setMode] = useState<"toPh" | "toConcentration">("toPh")
  const [inputValue, setInputValue] = useState("")
  const [result, setResult] = useState<number | null>(null)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)

  const calculate = () => {
    setError("")
    setResult(null)
    setCopied(false)

    const val = parseFloat(inputValue)

    if (isNaN(val)) {
      setError("Please enter a valid number.")
      return
    }

    if (mode === "toPh") {
      if (val <= 0) {
        setError("H⁺ concentration must be greater than zero.")
        return
      }
      // pH = -log10[H+]
      setResult(-Math.log10(val))
    } else {
      // [H+] = 10^-pH
      setResult(Math.pow(10, -val))
    }
  }

  const copyResult = () => {
    if (result !== null) {
      // For concentration, scientific notation is better
      const text = mode === "toPh" ? result.toFixed(3) + " pH" : result.toExponential(4) + " M"
      navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const clearForm = () => {
    setInputValue("")
    setResult(null)
    setError("")
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[80vh]">
        <div className="w-full">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="text-4xl">⚗️</span>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">pH Calculator</h1>
              <p className="text-sm text-gray-500">Calculate pH or [H⁺]</p>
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
                  <button
                    onClick={() => { setMode("toPh"); clearForm() }}
                    className={`px-4 py-2 text-sm font-medium ${
                      mode === "toPh"
                        ? "bg-blue-50 text-blue-700 font-bold"
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    } border-r border-gray-200 rounded-l-md transition-colors`}
                  >
                    Find pH
                  </button>
                  <button
                    onClick={() => { setMode("toConcentration"); clearForm() }}
                    className={`px-4 py-2 text-sm font-medium ${
                      mode === "toConcentration"
                        ? "bg-blue-50 text-blue-700 font-bold"
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    } rounded-r-md transition-colors`}
                  >
                    Find [H⁺]
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-medium text-gray-700">
                      {mode === "toPh" ? "H⁺ concentration (mol/L)" : "pH Value"}
                    </label>
                    <div className="text-xs text-blue-500 group relative cursor-help">
                      <Info className="w-4 h-4" />
                      <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block bg-gray-900 text-white p-2 rounded text-xs w-48 shadow-lg z-10">
                        {mode === "toPh" ? "Input the molar concentration. Expected format e.g., 1e-7" : "Input the pH logarithmic value"}
                      </div>
                    </div>
                  </div>
                  <Input
                    type="number"
                    placeholder={mode === "toPh" ? "e.g., 1e-7 or 0.0000001" : "e.g., 7.0"}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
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
                    <p className="text-sm text-blue-600 font-medium mb-1 uppercase tracking-wider">
                      {mode === "toPh" ? "Calculated pH" : "Calculated [H⁺] concentration"}
                    </p>
                    <p className="text-4xl font-bold text-blue-900">
                      {mode === "toPh" ? result.toFixed(3) : result.toExponential(4)}
                      <span className="text-xl font-normal text-blue-700 ml-2">
                        {mode === "toConcentration" && "M"}
                      </span>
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
                    <div className="border-t border-gray-200 pt-2 mt-1 text-xs text-gray-500 flex justify-between">
                      <span className="font-mono bg-gray-100 px-2 py-1 rounded">
                        <strong>Formula:</strong> {mode === "toPh" ? "pH = -log[H⁺]" : "[H⁺] = 10^(-pH)"}
                      </span>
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
