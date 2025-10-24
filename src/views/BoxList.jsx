import React from 'react'
import { useBoxes } from '../context/BoxContext'
import { formatINR } from '../Utils/Calc'

export default function BoxList() {
  const { boxes, loading } = useBoxes()

  return (
    <div className="card">
      <h2>Boxes</h2>
      {loading ? (
        <div>Loading…</div>
      ) : boxes.length === 0 ? (
        <div className="help">No boxes yet. Add one from the Add Box page.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Receiver</th>
                <th>Weight (kg)</th>
                <th>Color</th>
                <th>Country</th>
                <th>Shipping Cost</th>
              </tr>
            </thead>
            <tbody>
              {boxes.map((b) => (
                <tr key={b.id || b.createdAt}>
                  <td>{b.receiver}</td>
                  <td>{b.weight}</td>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <div className="color-chip" style={{ background: b.color }} />
                      <span style={{ fontSize: 12, color: '#475569' }}>{b.color}</span>
                    </div>
                  </td>
                  <td>{b.country}</td>
                  <td>{formatINR(Number(b.cost || 0))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
