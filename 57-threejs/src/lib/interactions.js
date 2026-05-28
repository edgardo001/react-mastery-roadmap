import { create } from 'zustand'

export const useSelection = create((set) => ({
  selectedId: null,
  select: (id) => set({ selectedId: id }),
  deselect: () => set({ selectedId: null }),
}))

export function captureScreenshot() {
  const canvas = document.querySelector('canvas')
  if (!canvas) return
  const link = document.createElement('a')
  link.download = 'screenshot.png'
  link.href = canvas.toDataURL('image/png')
  link.click()
}
