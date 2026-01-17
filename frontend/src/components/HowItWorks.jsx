import React from 'react'

export default function HowItWorks() {
    const steps = [
        {
            title: "Upload Card",
            description: "Select a clear image of your business card. We support standard formats like PNG and JPG.",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            )
        },
        {
            title: "AI Analysis",
            description: "Google's powerful Vision AI scans the image to identify text blocks, contact details, and layout structure.",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
            )
        },
        {
            title: "Instant Results",
            description: "Get a structured digital profile with Name, Email, Phone, and more, ready for your database.",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        }
    ]

    return (
        <div className="max-w-2xl w-full mx-auto mt-8 p-8 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
            <div className="text-center mb-10">
                <h3 className="text-2xl font-bold text-white mb-2">How It Works</h3>
                <p className="text-gray-400 text-sm">Simple 3-step process to digitize your contacts</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-6 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-pink-500/30 -z-10 transform -translate-y-1/2" style={{ left: '16%', right: '16%' }}></div>

                {steps.map((step, index) => (
                    <div key={index} className="relative flex flex-col items-center text-center group">

                        {/* Step Number Badge */}
                        <div className="absolute -top-3 -right-3 md:right-1/4 w-6 h-6 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center text-xs font-bold text-gray-400 z-20">
                            {index + 1}
                        </div>

                        {/* Icon Circle */}
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/5 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 group-hover:from-indigo-500/20 group-hover:to-purple-500/20 transition-all duration-300 shadow-[0_0_15px_rgba(99,102,241,0.1)]">
                            {step.icon}
                        </div>

                        {/* Text Content */}
                        <h4 className="text-lg font-semibold text-gray-200 mb-2">{step.title}</h4>
                        <p className="text-sm text-gray-400 leading-relaxed max-w-[200px]">{step.description}</p>
                    </div>
                ))}
            </div>

            {/* Tech Stack Mini Badge */}
            <div className="mt-10 pt-6 border-t border-white/5 flex justify-center items-center gap-2 text-xs text-gray-500">
                <span>Powered by</span>
                <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 font-medium border border-blue-500/20">Google Vision API</span>
                <span>&</span>
                <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 font-medium border border-green-500/20">MERN Stack</span>
            </div>
        </div>
    )
}
