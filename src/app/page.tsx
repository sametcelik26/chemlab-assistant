import React from "react"
import Link from "next/link"
import Layout from "@/components/Layout"
import { Card, CardTitle, CardDescription, CardContent } from "@/components/ui/Card"
import { ArrowRight } from "lucide-react"

export default function Home() {
  const tools = [
    {
      title: "Solution Calculator",
      description: "Calculate grams required for a specific molarity and volume.",
      href: "/solution-calculator",
      emoji: "🧪",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      title: "Dilution Calculator",
      description: "Determine the volume of stock solution needed for a target concentration.",
      href: "/dilution-calculator",
      emoji: "💧",
      color: "text-indigo-500",
      bgColor: "bg-indigo-50",
    },
    {
      title: "Calibration Curve",
      description: "Generate a standard curve with linear regression and R² values.",
      href: "/calibration-curve",
      emoji: "📈",
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      title: "Molecular Weight",
      description: "Quickly compute the molecular weight from a chemical formula.",
      href: "/molecular-weight",
      emoji: "⚛️",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      title: "Percent Calculator",
      description: "Calculate % w/w, % w/v, or % v/v concentration.",
      href: "/percent-calculator",
      emoji: "📊",
      color: "text-cyan-500",
      bgColor: "bg-cyan-50",
    },
    {
      title: "Normality Calculator",
      description: "Calculate reactive capacity (Normality).",
      href: "/normality-calculator",
      emoji: "⚖️",
      color: "text-emerald-500",
      bgColor: "bg-emerald-50",
    },
    {
      title: "pH Calculator",
      description: "Calculate pH or [H⁺] concentration.",
      href: "/ph-calculator",
      emoji: "⚗️",
      color: "text-rose-500",
      bgColor: "bg-rose-50",
    },
    {
      title: "Density Calculator",
      description: "Calculate density from mass and volume.",
      href: "/density-calculator",
      emoji: "🧫",
      color: "text-teal-500",
      bgColor: "bg-teal-50",
    },
    {
      title: "Titration Calculator",
      description: "Calculate analyte concentration in an acid-base titration.",
      href: "/titration-calculator",
      emoji: "🧬",
      color: "text-fuchsia-500",
      bgColor: "bg-fuchsia-50",
    },
    {
      title: "Unit Converter",
      description: "Convert between common laboratory units (mass, volume, temp).",
      href: "/unit-converter",
      emoji: "📐",
      color: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      title: "Lab Notebook",
      description: "Store, review, and export your experiment calculations and notes.",
      href: "/lab-notebook",
      emoji: "📓",
      color: "text-red-500",
      bgColor: "bg-red-50",
    },
  ]

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">ChemLab Pro Dashboard</h1>
        <p className="mt-2 text-gray-600 border-b pb-4">
          Select a tool below to begin your calculations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
        {tools.map((tool) => (
          <Link key={tool.title} href={tool.href} className="block group">
            <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer rounded-2xl border-gray-100 bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${tool.bgColor} flex items-center justify-center w-12 h-12 shadow-sm`}>
                    <span className="text-2xl">{tool.emoji}</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-blue-500 transition-colors" />
                </div>
                <CardTitle className="mb-2 text-xl font-bold text-gray-800">{tool.title}</CardTitle>
                <CardDescription className="text-sm text-gray-500 line-clamp-2">
                  {tool.description}
                </CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </Layout>
  )
}
