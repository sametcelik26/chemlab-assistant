"use client"

import React, { useState, useEffect } from "react"
import Layout from "@/components/Layout"
import { Card, CardContent } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { BookOpen, FileDown, Plus, Trash2 } from "lucide-react"
import jsPDF from "jspdf"

interface ExperimentEntry {
  id: string
  title: string
  date: string
  notes: string
  results: string
}

export default function LabNotebook() {
  const [entries, setEntries] = useState<ExperimentEntry[]>([])
  const [isClient, setIsClient] = useState(false)
  
  // New entry form state
  const [title, setTitle] = useState("")
  const [notes, setNotes] = useState("")
  const [results, setResults] = useState("")

  useEffect(() => {
    setIsClient(true)
    const saved = localStorage.getItem("chemlab_experiments")
    if (saved) {
      setEntries(JSON.parse(saved))
    }
  }, [])

  const saveEntry = () => {
    if (!title.trim()) return

    const newEntry: ExperimentEntry = {
      id: Date.now().toString(),
      title,
      date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString(),
      notes,
      results
    }

    const updated = [newEntry, ...entries]
    setEntries(updated)
    localStorage.setItem("chemlab_experiments", JSON.stringify(updated))
    
    setTitle("")
    setNotes("")
    setResults("")
  }

  const deleteEntry = (id: string) => {
    const updated = entries.filter(e => e.id !== id)
    setEntries(updated)
    localStorage.setItem("chemlab_experiments", JSON.stringify(updated))
  }

  const exportCSV = () => {
    if (entries.length === 0) return
    
    const headers = ["Title", "Date", "Notes", "Results"]
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + entries.map(e => `"${e.title}","${e.date}","${e.notes.replace(/"/g, '""')}","${e.results.replace(/"/g, '""')}"`).join("\n")
    
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", "lab_notebook_export.csv")
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const exportPDF = (entry: ExperimentEntry) => {
    const doc = new jsPDF()
    
    doc.setFont("helvetica", "bold")
    doc.setFontSize(22)
    doc.text("ChemLab Pro Notebook", 20, 20)
    
    doc.setFontSize(16)
    doc.text(`Experiment: ${entry.title}`, 20, 35)
    
    doc.setFont("helvetica", "normal")
    doc.setFontSize(12)
    doc.text(`Date: ${entry.date}`, 20, 45)
    
    doc.setFont("helvetica", "bold")
    doc.text("Notes/Method:", 20, 60)
    doc.setFont("helvetica", "normal")
    const notesLines = doc.splitTextToSize(entry.notes, 170)
    doc.text(notesLines, 20, 68)
    
    let currentY = 68 + (notesLines.length * 7) + 10
    
    doc.setFont("helvetica", "bold")
    doc.text("Results/Calculations:", 20, currentY)
    doc.setFont("helvetica", "normal")
    const resultLines = doc.splitTextToSize(entry.results, 170)
    doc.text(resultLines, 20, currentY + 8)

    doc.save(`Experiment_${entry.title.replace(/\s+/g, "_")}.pdf`)
  }

  if (!isClient) return null // Hydration fix

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 flex justify-between items-end">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg text-red-600">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Lab Notebook</h1>
              <p className="text-sm text-gray-500">Record and export your experimental data.</p>
            </div>
          </div>
          <Button variant="outline" onClick={exportCSV} disabled={entries.length === 0} className="hidden sm:flex">
            <FileDown className="w-4 h-4 mr-2" /> Export All (CSV)
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold text-gray-900 mb-4">New Entry</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Experiment Title *</label>
                    <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Buffer Prep" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Notes / Method</label>
                    <textarea 
                      className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 min-h-[100px]"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Protocol details..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Calculations / Results</label>
                    <textarea 
                      className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 min-h-[100px]"
                      value={results}
                      onChange={(e) => setResults(e.target.value)}
                      placeholder="e.g., Weighed 5.84g NaCl..."
                    />
                  </div>
                  <Button onClick={saveEntry} disabled={!title.trim()} className="w-full bg-red-600 hover:bg-red-700">
                    <Plus className="w-4 h-4 mr-2" /> Save Entry
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Button variant="outline" onClick={exportCSV} disabled={entries.length === 0} className="w-full sm:hidden mb-4">
              <FileDown className="w-4 h-4 mr-2" /> Export All (CSV)
            </Button>

            <div className="space-y-4">
              {entries.length === 0 ? (
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg text-gray-400">
                  <p>No experiments recorded yet.</p>
                </div>
              ) : (
                entries.map(entry => (
                  <Card key={entry.id} className="relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-red-400" />
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 leading-tight">{entry.title}</h3>
                          <p className="text-xs text-gray-500">{entry.date}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => exportPDF(entry)} className="text-gray-500 hover:text-red-700">
                            <FileDown className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => deleteEntry(entry.id)} className="text-gray-500 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mt-4">
                        {entry.notes && (
                          <div className="bg-gray-50 p-3 rounded border border-gray-100">
                            <p className="font-semibold text-gray-700 mb-1 text-xs uppercase">Notes</p>
                            <p className="text-gray-600 whitespace-pre-wrap">{entry.notes}</p>
                          </div>
                        )}
                        {entry.results && (
                          <div className="bg-red-50 p-3 rounded border border-red-100">
                            <p className="font-semibold text-red-800 mb-1 text-xs uppercase">Results</p>
                            <p className="text-red-900 whitespace-pre-wrap font-mono text-xs">{entry.results}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
