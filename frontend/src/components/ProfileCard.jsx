import React, { useState, useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import axios from 'axios'
import { QRCodeSVG as QRCode } from 'qrcode.react'


export default function ProfileCard({ data: propData = {}, onChange }) {
  const location = useLocation()
  const initialData = useMemo(() => (Object.keys(propData || {}).length ? propData : (location.state || {})), [propData, location.state])
  const [profile, setProfile] = useState(initialData)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState(null)

  useEffect(() => {
    setProfile(initialData)
  }, [initialData])

  const handle = (field) => (e) => {
    const value = e.target.value
    setProfile((p) => ({ ...(p || {}), [field]: value }))
    onChange?.(field, value)
  }

  const getInitials = (name) => {
    if (!name) return '?'
    const parts = name.trim().split(' ')
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    }
    return name[0].toUpperCase()
  }

  return (
    <div>

      <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 transform hover:scale-[1.01] transition-transform duration-300">
        {/* Header with Gradient */}
        <div className="h-32 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative">
          <div className="absolute inset-0 bg-black/5"></div>
          <div className="relative h-full flex items-center justify-center px-6">
            <input
              value={profile?.company || ''}
              onChange={handle('company')}
              placeholder="COMPANY NAME"
              className="bg-transparent text-white tracking-wider uppercase text-sm font-bold text-center focus:outline-none placeholder:text-white/70 w-full max-w-xs"
            />
          </div>
        </div>

        {/* Avatar Section */}
        <div className="flex justify-center -mt-14 relative z-10">
          <div className="relative group">
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 border-4 border-white flex items-center justify-center shadow-xl">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">
                  {getInitials(profile?.name)}
                </span>
              </div>
            </div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </div>
        </div>

        {/* Profile Information */}
        <div className="px-8 pb-8 pt-6">
          {/* Name and Designation */}
          <div className="text-center mb-6">
            <input
              value={profile?.name || ''}
              onChange={handle('name')}
              placeholder="Full Name"
              className="w-full text-2xl font-bold text-gray-800 text-center focus:outline-none placeholder:text-gray-400 mb-1 focus:text-indigo-600 transition-colors"
            />
            <input
              value={profile?.designation || ''}
              onChange={handle('designation')}
              placeholder="Job Title / Designation"
              className="w-full text-sm text-gray-500 text-center focus:outline-none placeholder:text-gray-400 focus:text-purple-600 transition-colors font-medium"
            />
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-6"></div>

          {/* Contact Information */}
          <div className="space-y-4">
            {/* Phone */}
            <div className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-50 to-indigo-100 flex items-center justify-center flex-shrink-0 group-hover:from-indigo-100 group-hover:to-indigo-200 transition-colors">
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <input
                value={profile?.phone || ''}
                onChange={handle('phone')}
                placeholder="Phone Number"
                className="flex-1 text-sm text-gray-700 focus:outline-none placeholder:text-gray-400 border-b-2 border-transparent focus:border-indigo-400 transition-colors py-2 font-medium"
              />
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center flex-shrink-0 group-hover:from-purple-100 group-hover:to-purple-200 transition-colors">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <input
                value={profile?.email || ''}
                onChange={handle('email')}
                placeholder="Email Address"
                className="flex-1 text-sm text-gray-700 focus:outline-none placeholder:text-gray-400 border-b-2 border-transparent focus:border-purple-400 transition-colors py-2 font-medium"
              />
            </div>

            {/* Website */}
            <div className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-50 to-pink-100 flex items-center justify-center flex-shrink-0 group-hover:from-pink-100 group-hover:to-pink-200 transition-colors">
                <svg className="w-5 h-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <input
                value={profile?.website || ''}
                onChange={handle('website')}
                placeholder="Website URL"
                className="flex-1 text-sm text-gray-700 focus:outline-none placeholder:text-gray-400 border-b-2 border-transparent focus:border-pink-400 transition-colors py-2 font-medium"
              />
            </div>
          </div>

          {/* Decorative Bottom Accent */}
          <div className="mt-6 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full opacity-60"></div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        {!profile?._id ? (
          <button
            onClick={async () => {
              setSaveError(null)
              setSaving(true)
              try {
                const profileData = { ...(profile || {}) }
                const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/cards`, profileData)
                setProfile(res.data)
              } catch (err) {
                setSaveError(err?.response?.data?.message || err.message || 'Save failed')
              } finally {
                setSaving(false)
              }
            }}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Contact'}
          </button>
        ) : (
          <>
            <a
              href={`${import.meta.env.VITE_API_URL}/api/cards/${profile._id}/vcf`}
              className="px-4 py-2 bg-green-600 text-white rounded-md text-sm hover:bg-green-700"
            >
              Download Contact (.vcf)
            </a>

            <button
              onClick={async () => {
                setSaveError(null)
                setSaving(true)
                try {
                  const { _id, ...profileData } = (profile || {})
                  const res = await axios.put(`${import.meta.env.VITE_API_URL}/api/cards/${profile._id}`, profileData)
                  setProfile(res.data)
                } catch (err) {
                  setSaveError(err?.response?.data?.message || err.message || 'Save failed')
                } finally {
                  setSaving(false)
                }
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Update'}
            </button>
          </>
        )}
      </div>

      {profile?._id && (
        <div className="mt-6 flex flex-col items-center gap-2">
          <QRCode
            value={`${import.meta.env.VITE_FRONTEND_URL || window.location.origin}/card/${profile._id}`}
            size={150}
          />
          <p className="text-sm text-gray-500">Scan to view profile</p>
        </div>
      )}

      {saveError && <p className="text-red-500 text-sm mt-2 text-center">{saveError}</p>}

    </div>
  )
}

