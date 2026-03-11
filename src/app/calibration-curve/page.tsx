"use client"

import React, { useState, useMemo } from "react"
import Layout from "@/components/Layout"
import { Card, CardContent } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { Ruler, Trash2, Plus, AlertCircle, Delete, Copy } from "lucide-react"
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Line
} from "recharts"

interface DataPoint {
  id: string
  x: string
  y: string
}

export default function CalibrationCurve() {
  const [points, setPoints] = useState<DataPoint[]>([
    { id: "1", x: "0", y: "0" },
    { id: "2", x: "10", y: "0.15" },
    { id: "3", x: "20", y: "0.28" },
    { id: "4", x: "40", y: "0.62" },
    { id: "5", x: "80", y: "1.15" },
  ])

  const [xLabel, setXLabel] = useState("Concentration (mg/L)")
  const [yLabel, setYLabel] = useState("Absorbance (AU)")
  const [error, setError] = useState("")

  const addPoint = () => {
    setPoints([...points, { id: Math.random().toString(), x: "", y: "" }])
  }

  const removePoint = (id: string) => {
    if (points.length <= 2) {
      setError("At least two data points are required for a calibration curve.")
      return
    }
    setError("")
    setPoints(points.filter((p) => p.id !== id))
  }

  const updatePoint = (id: string, field: "x" | "y", value: string) => {
    setPoints(points.map((p) => (p.id === id ? { ...p, [field]: value } : p)))
  }

  // Calculate Linear Regression
  const stats = useMemo(() => {
    const validPoints = points
      .map((p) => ({ x: parseFloat(p.x), y: parseFloat(p.y) }))
      .filter((p) => !isNaN(p.x) && !isNaN(p.y))

    if (validPoints.length < 2) return null

    const n = validPoints.length
    const sumX = validPoints.reduce((acc, val) => acc + val.x, 0)
    const sumY = validPoints.reduce((acc, val) => acc + val.y, 0)
    const sumXY = validPoints.reduce((acc, val) => acc + val.x * val.y, 0)
    const sumX2 = validPoints.reduce((acc, val) => acc + val.x * val.x, 0)
    const sumY2 = validPoints.reduce((acc, val) => acc + val.y * val.y, 0)

    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX)
    const intercept = (sumY - slope * sumX) / n

    // Calculate R-squared
    const yMean = sumY / n
    const ssTot = validPoints.reduce((acc, val) => acc + Math.pow(val.y - yMean, 2), 0)
    const ssRes = validPoints.reduce(
      (acc, val) => acc + Math.pow(val.y - (slope * val.x + intercept), 2),
      0
    )
    const rSquared = ssTot === 0 ? 1 : 1 - ssRes / ssTot

    // Generate trendline points
    const minX = Math.min(...validPoints.map(p => p.x))
    const maxX = Math.max(...validPoints.map(p => p.x))
    
    const margin = (maxX - minX) * 0.1
    const trendline = [
      { x: Math.max(0, minX - margin), y: slope * Math.max(0, minX - margin) + intercept },
      { x: maxX + margin, y: slope * (maxX + margin) + intercept }
    ]

    return { slope, intercept, rSquared, validPoints, trendline }
  }, [points])

  return (
    <Layout>
      <div className="max-w-5xl mx-auto flex flex-col items-center justify-center min-h-[80vh]">
        <div className="w-full">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="text-4xl">📈</span>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Calibration Curve</h1>
            <p className="text-sm text-gray-500">Calculate linear regression & R² from standard points.</p>
          </div>
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-2 p-4 text-sm text-red-800 rounded-lg bg-red-50">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1 border-green-100">
            <CardContent className="pt-6">
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">X-Axis Label</label>
                  <Input value={xLabel} onChange={(e) => setXLabel(e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Y-Axis Label</label>
                  <Input value={yLabel} onChange={(e) => setYLabel(e.target.value)} />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm font-medium text-gray-700 pb-2 border-b">
                  <span className="w-1/2">X Value</span>
                  <span className="w-1/2 ml-2">Y Value</span>
                  <span className="w-8"></span>
                </div>
                
                {points.map((point) => (
                  <div key={point.id} className="flex gap-2 items-center">
                    <Input
                      type="number"
                      value={point.x}
                      onChange={(e) => updatePoint(point.id, "x", e.target.value)}
                      className="w-full"
                    />
                    <Input
                      type="number"
                      value={point.y}
                      onChange={(e) => updatePoint(point.id, "y", e.target.value)}
                      className="w-full"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removePoint(point.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 px-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-col sm:flex-row gap-2">
                <Button
                  variant="outline"
                  onClick={addPoint}
                  className="flex-1 text-green-600 border-green-200 hover:bg-green-50"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Point
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setPoints([{ id: "1", x: "", y: "" }, { id: "2", x: "", y: "" }])}
                  className="px-4 text-red-600 border-red-200 hover:bg-red-50"
                  title="Clear All Data"
                >
                  <Delete className="w-4 h-4" />
                </Button>
              </div>

            </CardContent>
          </Card>

          <Card className="lg:col-span-2 shadow-inner bg-gray-50/50">
            <CardContent className="p-6 h-full flex flex-col">
              {stats ? (
                <>
                  <div className="bg-white p-4 rounded-lg border border-gray-200 mb-6 flex flex-wrap gap-4 md:gap-8 justify-between items-center bg-gradient-to-r from-green-50 to-white">
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase">Equation</p>
                      <p className="text-lg font-mono font-bold text-gray-900 pr-8">
                        y = {stats.slope.toFixed(4)}x {stats.intercept >= 0 ? "+" : "-"} {Math.abs(stats.intercept).toFixed(4)}
                      </p>
                    </div>
                    <div>
                      <Button 
                        variant="ghost" 
                        title="Copy Equation"
                        onClick={() => navigator.clipboard.writeText(`y = ${stats.slope.toFixed(4)}x ${stats.intercept >= 0 ? "+" : "-"} ${Math.abs(stats.intercept).toFixed(4)}`)} 
                        className="text-green-600 hover:text-green-800 hover:bg-green-100 mt-2"
                      >
                        <Copy className="w-5 h-5" />
                      </Button>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase">R² Value</p>
                      <p className="text-lg font-mono font-bold text-green-700">
                        {stats.rSquared.toFixed(5)}
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 w-full min-h-[350px] bg-white rounded-lg p-4 border border-gray-100">
                    <ResponsiveContainer width="100%" height="100%">
                      <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis 
                          type="number" 
                          dataKey="x" 
                          name="X" 
                          label={{ value: xLabel, position: 'insideBottom', offset: -10 }} 
                          tick={{ fontSize: 12 }}
                        />
                        <YAxis 
                          type="number" 
                          dataKey="y" 
                          name="Y" 
                          label={{ value: yLabel, angle: -90, position: 'insideLeft' }} 
                          tick={{ fontSize: 12 }}
                        />
                        <Tooltip 
                          cursor={{ strokeDasharray: '3 3' }}
                          formatter={(value: any) => Number(value).toFixed(4)}
                          labelFormatter={() => ''}
                        />
                        <Scatter name="Points" data={stats.validPoints} fill="#16a34a" />
                        <Line
                          type="monotone"
                          dataKey="y"
                          data={stats.trendline}
                          stroke="#22c55e"
                          strokeWidth={2}
                          dot={false}
                          activeDot={false}
                          legendType="none"
                        />
                      </ScatterChart>
                    </ResponsiveContainer>
                  </div>
                </>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400">
                  <p>Enter at least two valid points to generate chart.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        </div>
      </div>
    </Layout>
  )
}
