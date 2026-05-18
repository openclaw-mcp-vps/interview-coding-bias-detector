import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Interview Bias Detector — Fair Hiring for Tech Teams',
  description: 'Detect bias in technical interview evaluations. Analyze feedback across demographics and interviewers. Get calibration recommendations.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f3fe3e91-bdb2-4463-bc78-4bf275a864a0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
