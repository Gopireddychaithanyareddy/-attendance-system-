// new file
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { createClient } = require('@supabase/supabase-js')

const PORT = process.env.SERVER_PORT || 4000
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY)
const app = express()
app.use(cors({ origin: ['http://localhost:5173'] }))
app.use(express.json())

const csvEscape = v => `"${String(v ?? '').replace(/"/g, '""')}"`

app.get('/report', async (req, res) => {
  try {
    const { start, end } = req.query
    let q = supabase.from('attendance').select('id,user_id,date,status,checkin,checkout,profiles(*)').order('date', { ascending: true })
    if (start) q = q.gte('date', start)
    if (end) q = q.lte('date', end)
    const { data, error } = await q
    if (error) throw error

    const headers = ['id','user_id','name','date','status','checkin','checkout']
    const rows = (data || []).map(r => {
      const name = r.profiles?.full_name || r.profiles?.name || ''
      const values = [r.id, r.user_id, name, r.date, r.status, r.checkin, r.checkout]
      return values.map(csvEscape).join(',')
    })
    const csv = [headers.join(','), ...rows].join('\n')

    res.setHeader('Content-Type', 'text/csv')
    res.setHeader('Content-Disposition', 'attachment; filename="attendance-report.csv"')
    return res.status(200).send(csv)
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Failed to generate report' })
  }
})

app.listen(PORT, () => console.log(`Report server running on http://localhost:${PORT}`))