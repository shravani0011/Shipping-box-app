import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBoxes } from '../context/BoxContext'
import { calcCost, formatINR, hexToRgb } from '../Utils/Calc'

const COUNTRIES = ['Sweden', 'China', 'Brazil', 'Australia']

export default function AddBox() {
  const { addBox } = useBoxes()
  const navigate = useNavigate()

  const [receiver, setReceiver] = useState('')
  const [weight, setWeight] = useState('')
  const [colorHex, setColorHex] = useState('#ffffff')
  const [country, setCountry] = useState('')
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [savedMsg, setSavedMsg] = useState('')

  function validate() {
    const e = {}
    if (!receiver.trim()) e.receiver = 'Receiver name is required'
    if (weight === '' || weight === null) e.weight = 'Weight is required'
    if (Number(weight) < 0) e.weight = 'Negative values are not allowed'
    if (!country) e.country = 'Select destination country'
    return e
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    setSavedMsg('')
    const v = validate()

    if (Number(weight) < 0) {
      // requirement: set to zero and show message
      v.weight = 'Negative values are not permitted; defaulted to 0'
      setWeight('0')
    }

    setErrors(v)
    if (Object.keys(v).length) return

    const rgb = hexToRgb(colorHex)
    const cost = calcCost(Number(weight), country)

    try {
      setSaving(true)
      await addBox({
        receiver: receiver.trim(),
        weight: Number(weight),
        color: rgb,
        country,
        cost
      })
      setSavedMsg(`Saved — shipping ${formatINR(cost)} to ${country}`)
      // reset
      setReceiver(''); setWeight(''); setColorHex('#ffffff'); setCountry(''); setErrors({})
    } catch (e) {
      setErrors({ form: 'Failed to save. Try again.' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="card">
      <h2>Add Box</h2>
      <form onSubmit={handleSubmit} noValidate>
        {errors.form && <div className="error">{errors.form}</div>}

        <div className="row" style={{ marginTop: 8 }}>
          <div>
            <label>Receiver name</label>
            <input
              value={receiver}
              onChange={(e)=> setReceiver(e.target.value)}
              placeholder="Receiver name"
            />
            {errors.receiver && <div className="error">{errors.receiver}</div>}
          </div>

          <div>
            <label>Weight (kg)</label>
            <input
              type="number"
              step="0.01"
              value={weight}
              onChange={(e)=> setWeight(e.target.value)}
              placeholder="e.g. 1.5"
            />
            {errors.weight && <div className="error">{errors.weight}</div>}
          </div>
        </div>

        <div className="row" style={{ marginTop: 8 }}>
          <div>
            <label>Box colour</label>
            <div style={{ display:'flex', gap:12, alignItems:'center', marginTop: 6 }}>
              <input
                type="color"
                value={colorHex}
                onChange={(e)=> setColorHex(e.target.value)}
                style={{ width: 48, height: 36, padding: 0 }}
              />
              <input readOnly value={hexToRgb(colorHex)} />
            </div>
          </div>

          <div>
            <label>Destination country</label>
            <select value={country} onChange={(e)=> setCountry(e.target.value)}>
              <option value="">Select country</option>
              {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.country && <div className="error">{errors.country}</div>}
          </div>
        </div>

        <div className="actions" style={{ marginTop: 16 }}>
          <button type="submit" className="btn primary" disabled={saving}>
            {saving ? 'Saving…' : 'Save'}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => { setReceiver(''); setWeight(''); setColorHex('#ffffff'); setCountry(''); setErrors({}); setSavedMsg('') }}
          >
            Reset
          </button>
          <button type="button" className="btn" onClick={() => navigate('/list')}>View List</button>
        </div>

        {savedMsg && <div className="success">{savedMsg}</div>}

        <div className="preview">
          Shipping cost preview:&nbsp;
          {(country && weight !== '') ? formatINR(calcCost(Number(weight), country)) : '—'}
        </div>
      </form>
    </div>
  )
}
