"use client"

import React, { useState } from "react"
import Layout from "@/components/Layout"
import { Card, CardContent } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { Calculator, Copy, Delete } from "lucide-react"

type UnitCategory = "volume" | "mass" | "concentration" | "temperature"

const conversionFactors = {
  volume: {
    L: 1,
    mL: 1000,
    uL: 1000000,
  },
  mass: {
    kg: 0.001,
    g: 1,
    mg: 1000,
    ug: 1000000,
  },
  concentration: {
    "mol/L (M)": 1,
    "mmol/L (mM)": 1000,
    "umol/L (uM)": 1000000,
  }
}

export default function UnitConverter() {
  const [category, setCategory] = useState<UnitCategory>("volume")
  const [value, setValue] = useState("")
  const [fromUnit, setFromUnit] = useState("L")
  const [toUnit, setToUnit] = useState("mL")
  const [copied, setCopied] = useState(false)

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCat = e.target.value as UnitCategory
    setCategory(newCat)
    if (newCat !== "temperature") {
      const units = Object.keys(conversionFactors[newCat])
      setFromUnit(units[0])
      setToUnit(units[1] || units[0])
    } else {
      setFromUnit("C")
      setToUnit("K")
    }
    setValue("")
  }

  const convertValue = () => {
    if (!value || isNaN(parseFloat(value))) return ""

    const num = parseFloat(value)

    if (category === "temperature") {
      if (fromUnit === "C" && toUnit === "K") return (num + 273.15).toFixed(2)
      if (fromUnit === "K" && toUnit === "C") return (num - 273.15).toFixed(2)
      if (fromUnit === "C" && toUnit === "F") return ((num * 9) / 5 + 32).toFixed(2)
      if (fromUnit === "F" && toUnit === "C") return (((num - 32) * 5) / 9).toFixed(2)
      if (fromUnit === "K" && toUnit === "F") return (((num - 273.15) * 9) / 5 + 32).toFixed(2)
      if (fromUnit === "F" && toUnit === "K") return (((num - 32) * 5) / 9 + 273.15).toFixed(2)
      return num.toString()
    }

    const factors = conversionFactors[category]
    const baseValue = num / factors[fromUnit as keyof typeof factors]
    const converted = baseValue * factors[toUnit as keyof typeof factors]
    
    // Format to avoid long decimals but keep precision for very small numbers
    return converted > 0 && converted < 0.0001 ? converted.toExponential(4) : converted.toLocaleString('en-US', {maximumFractionDigits: 6})
  }

  const copyResult = () => {
    const result = convertValue()
    if (result) {
      navigator.clipboard.writeText(`${result} ${toUnit}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const renderUnits = () => {
    if (category === "temperature") {
      return (
        <>
          <option value="C">Celsius (°C)</option>
          <option value="K">Kelvin (K)</option>
          <option value="F">Fahrenheit (°F)</option>
        </>
      )
    }
    return Object.keys(conversionFactors[category]).map((u) => (
      <option key={u} value={u}>{u}</option>
    ))
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[80vh]">
        <div className="w-full">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="text-4xl">📐</span>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Unit Converter</h1>
              <p className="text-sm text-gray-500">Quickly convert between common laboratory units.</p>
            </div>
          </div>

          <Card className="shadow-lg border-gray-200 rounded-xl overflow-hidden">
            <CardContent className="p-8">
              <div className="mb-8 text-center overflow-x-auto pb-2">
                <div className="inline-flex rounded-lg shadow-sm border border-orange-100 p-1 bg-orange-50/50" role="group">
                  {(["volume", "mass", "concentration", "temperature"] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange({ target: { value: cat } } as any)}
                      className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                        category === cat
                          ? "bg-white text-orange-700 font-bold shadow-sm"
                          : "bg-transparent text-gray-600 hover:text-gray-900"
                      } capitalize`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-center mb-8 bg-gray-50/50 p-6 rounded-xl border border-gray-100">
                <div className="space-y-3">
                  <Input
                    type="number"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="Enter value"
                    className="text-lg bg-white"
                  />
                  <select
                    value={fromUnit}
                    onChange={(e) => setFromUnit(e.target.value)}
                    className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23131313%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_12px] bg-[position:right_1rem_center] bg-no-repeat pr-10"
                  >
                    {renderUnits()}
                  </select>
                </div>

                <div className="flex justify-center md:py-8">
                  <button 
                    onClick={() => {
                      const temp = fromUnit
                      setFromUnit(toUnit)
                      setToUnit(temp)
                    }}
                    className="p-3 rounded-full border border-gray-200 bg-white shadow-sm text-gray-400 hover:text-orange-600 hover:border-orange-200 hover:bg-orange-50 transition-all active:scale-95"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 3-4 4 4 4"/><path d="M20 7H4"/><path d="m8 21 4-4-4-4"/><path d="M4 17h16"/></svg>
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="flex h-10 w-full rounded-md border border-orange-200 bg-orange-50/80 px-3 py-2 text-lg text-orange-900 font-bold items-center overflow-x-auto whitespace-nowrap shadow-inner">
                    {value ? convertValue() : "0"}
                  </div>
                  <select
                    value={toUnit}
                    onChange={(e) => setToUnit(e.target.value)}
                    className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23131313%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_12px] bg-[position:right_1rem_center] bg-no-repeat pr-10"
                  >
                    {renderUnits()}
                  </select>
                </div>
              </div>

              <div className="flex justify-center gap-4 mt-2">
                <Button 
                  onClick={copyResult} 
                  className="bg-orange-600 hover:bg-orange-700 transition-colors px-6"
                  disabled={!value || isNaN(parseFloat(value))}
                >
                  {copied ? <><Copy className="w-4 h-4 mr-2" /> Copied!</> : <><Copy className="w-4 h-4 mr-2" /> Copy Result</>}
                </Button>
                <Button 
                  onClick={() => setValue("")} 
                  variant="outline" 
                  className="text-gray-600 hover:bg-gray-100 px-6"
                >
                  <Delete className="w-4 h-4 mr-2" /> Clear
                </Button>
              </div>

            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  )
}
