import React, { createContext, useContext, useEffect, useState } from 'react'
import { calcCost } from '../Utils/Calc'

const BoxContext = createContext()
const STORAGE_KEY = 'shipping_boxes_v1'

export const useBoxes = () => useContext(BoxContext)

function readBoxes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}
function writeBoxes(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

// Simulated async endpoints
function apiGetBoxes() {
  return new Promise((resolve) => setTimeout(() => resolve(readBoxes()), 200))
}
function apiSaveBox(box) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const list = readBoxes()
      const saved = {
        id: Date.now().toString(),
        receiver: box.receiver || '',
        weight: Number(box.weight) || 0,
        color: box.color || 'rgb(255, 255, 255)',
        country: box.country || '',
        cost: box.cost ?? calcCost(Number(box.weight) || 0, box.country || ''),
        createdAt: new Date().toISOString()
      }
      list.push(saved)
      writeBoxes(list)
      resolve(saved)
    }, 200)
  })
}

export function BoxProvider({ children }) {
  const [boxes, setBoxes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let live = true
    setLoading(true)
    apiGetBoxes()
      .then(data => { if (live) setBoxes(data) })
      .finally(() => { if (live) setLoading(false) })
    return () => { live = false }
  }, [])

  async function addBox(box) {
    const saved = await apiSaveBox(box)
    setBoxes(prev => [...prev, saved])
    return saved
  }

  const value = { boxes, loading, addBox }
  return <BoxContext.Provider value={value}>{children}</BoxContext.Provider>
}
