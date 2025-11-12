"use client"

import { useEffect, useState } from "react"
import { Download, TrendingUp } from "lucide-react"

export function DownloadsCounter() {
  const [downloads, setDownloads] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDownloads = async () => {
      try {
        const response = await fetch("https://api.npmjs.org/downloads/point/last-week/postflame")
        const data = await response.json()
        setDownloads(data.downloads)
      } catch (error) {
        console.error("Failed to fetch downloads:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchDownloads()
  }, [])

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M"
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K"
    }
    return num.toString()
  }

  return (
    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <Download className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-foreground">
          {loading ? (
            <span className="text-muted-foreground">Loading...</span>
          ) : downloads !== null ? (
            <>
              <span className="font-bold text-primary">{formatNumber(downloads)}</span>
              <span className="text-muted-foreground ml-1">downloads</span>
            </>
          ) : (
            <span className="text-muted-foreground">Data unavailable</span>
          )}
        </span>
      </div>
      <div className="flex items-center gap-1 text-xs text-primary">
        <TrendingUp className="w-3 h-3" />
        <span>this week</span>
      </div>
    </div>
  )
}
