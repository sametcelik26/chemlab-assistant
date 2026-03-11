"use client"

import React, { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Beaker, FlaskConical, Scale, Menu, X, BookOpen, Calculator, Ruler } from "lucide-react"

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const navigation = [
    { name: "Dashboard", href: "/", icon: Beaker },
    { name: "Solution Calculator", href: "/solution-calculator", icon: FlaskConical },
    { name: "Dilution Calculator", href: "/dilution-calculator", icon: FlaskConical },
    { name: "Calibration Curve", href: "/calibration-curve", icon: Ruler },
    { name: "Molecular Weight", href: "/molecular-weight", icon: Scale },
    { name: "Percent Calculator", href: "/percent-calculator", icon: Beaker },
    { name: "Normality Calculator", href: "/normality-calculator", icon: FlaskConical },
    { name: "pH Calculator", href: "/ph-calculator", icon: Beaker }, // We will replace icons later
    { name: "Density Calculator", href: "/density-calculator", icon: Ruler },
    { name: "Titration Calculator", href: "/titration-calculator", icon: FlaskConical },
    { name: "Unit Converter", href: "/unit-converter", icon: Calculator },
    { name: "Lab Notebook", href: "/lab-notebook", icon: BookOpen },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <Link href="/" className="flex items-center gap-2 text-blue-600 font-bold text-xl">
                  <Beaker className="h-6 w-6" />
                  <span>ChemLab Pro</span>
                </Link>
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-4">
                {navigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                        isActive
                          ? "border-blue-500 text-gray-900"
                          : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                      }`}
                    >
                      <item.icon className="w-4 h-4 mr-2" />
                      {item.name}
                    </Link>
                  )
                })}
              </div>
            </div>
            <div className="-mr-2 flex items-center sm:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              >
                <span className="sr-only">Open main menu</span>
                {isMobileMenuOpen ? (
                  <X className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div
          className={`fixed inset-0 z-50 transform transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          } sm:hidden`}
        >
          {/* Backdrop overlay */}
          <div 
            className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${
              isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
             onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Drawer panel */}
          <div className="relative flex flex-col w-4/5 max-w-sm h-full bg-white shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <span className="text-xl font-bold text-blue-600 flex items-center gap-2">
                <Beaker className="h-6 w-6" />
                ChemLab
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center px-4 py-3.5 rounded-xl text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-700 shadow-sm"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <item.icon className="w-5 h-5 mr-3 flex-shrink-0 border-blue-200" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 scroll-smooth">
        {children}
      </main>
    </div>
  )
}
