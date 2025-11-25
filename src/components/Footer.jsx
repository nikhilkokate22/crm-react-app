import React from 'react'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-purple-700/30 bg-gradient-to-t from-slate-900 via-slate-800 to-slate-900 h-full flex items-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="CRM logo" className="h-10 w-20 rounded-md" />
          <div>
            <div className="text-sm font-semibold text-gray-200">CRM</div>
            <div className="text-xs text-gray-400">Mini CRM • Built with React & Spring Boot</div>
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm text-gray-400 hover:text-gray-300 transition">
          <span className="cursor-pointer hover:text-violet-400">Docs</span>
          <span className="cursor-pointer hover:text-violet-400">Privacy</span>
          <span className="cursor-pointer hover:text-violet-400">Terms</span>
        </div>

        <div className="text-sm text-gray-400">© {year} CRM — All rights reserved</div>
      </div>
    </footer>
  )
}

export default Footer
