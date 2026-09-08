/**
 * Firebase Cloud Function for the site's visit counter.
 * Deploy with: firebase deploy --only functions
 *
 * Reads/increments a single Firestore document (stats/visits).
 * Increment is server-side only — the client can never write directly to
 * Firestore, so the count cannot be forged from the browser.
 *
 * Basic abuse protection: rate-limits by IP to one increment per 30s.
 */
const { onRequest } = require('firebase-functions/v2/https')
const { initializeApp } = require('firebase-admin/app')
const { getFirestore, FieldValue } = require('firebase-admin/firestore')

initializeApp()
const db = getFirestore()

const RATE_LIMIT_MS = 30_000
const recentIps = new Map()

exports.visitCounter = onRequest({ cors: true }, async (req, res) => {
  const shouldIncrement = req.query.increment !== 'false'
  const ip = req.headers['x-forwarded-for']?.split(',')[0] || req.ip

  const docRef = db.collection('stats').doc('visits')

  try {
    if (shouldIncrement) {
      const now = Date.now()
      const lastSeen = recentIps.get(ip)
      const rateLimited = lastSeen && now - lastSeen < RATE_LIMIT_MS

      if (!rateLimited) {
        recentIps.set(ip, now)
        await docRef.set({ count: FieldValue.increment(1) }, { merge: true })
      }
    }

    const snap = await docRef.get()
    const count = snap.exists ? snap.data().count || 0 : 0
    res.set('Cache-Control', 'no-store')
    res.json({ count })
  } catch {
    res.status(500).json({ error: 'counter_unavailable' })
  }
})
