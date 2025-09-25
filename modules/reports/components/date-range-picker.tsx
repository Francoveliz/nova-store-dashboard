"use client"

import { useState } from "react"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface DateRangePickerProps {
  onRangeChange: (range: { from: Date; to: Date; preset: string }) => void
}

export function DateRangePicker({ onRangeChange }: DateRangePickerProps) {
  const [date, setDate] = useState<{ from: Date; to: Date }>({
    from: new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
    to: new Date(),
  })
  const [preset, setPreset] = useState("last-month")

  const presets = [
    { value: "last-week", label: "Última semana", days: 7 },
    { value: "last-month", label: "Último mes", days: 30 },
    { value: "last-quarter", label: "Último trimestre", days: 90 },
    { value: "last-year", label: "Último año", days: 365 },
    { value: "custom", label: "Personalizado", days: 0 },
  ]

  const handlePresetChange = (value: string) => {
    setPreset(value)
    if (value !== "custom") {
      const selectedPreset = presets.find((p) => p.value === value)
      if (selectedPreset) {
        const to = new Date()
        const from = new Date()
        from.setDate(from.getDate() - selectedPreset.days)
        setDate({ from, to })
        onRangeChange({ from, to, preset: value })
      }
    }
  }

  const handleDateChange = (newDate: { from: Date; to: Date }) => {
    setDate(newDate)
    onRangeChange({ ...newDate, preset: "custom" })
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <Select value={preset} onValueChange={handlePresetChange}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Seleccionar período" />
        </SelectTrigger>
        <SelectContent>
          {presets.map((preset) => (
            <SelectItem key={preset.value} value={preset.value}>
              {preset.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {preset === "custom" && (
        <div className="flex gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn("w-[140px] justify-start text-left font-normal", !date.from && "text-muted-foreground")}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date.from ? format(date.from, "dd/MM/yyyy", { locale: es }) : "Desde"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date.from}
                onSelect={(newDate) => newDate && handleDateChange({ ...date, from: newDate })}
                initialFocus
              />
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn("w-[140px] justify-start text-left font-normal", !date.to && "text-muted-foreground")}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date.to ? format(date.to, "dd/MM/yyyy", { locale: es }) : "Hasta"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date.to}
                onSelect={(newDate) => newDate && handleDateChange({ ...date, to: newDate })}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      )}
    </div>
  )
}
