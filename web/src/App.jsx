import CaseViewer from './viewer/CaseViewer.jsx'
import { CASE_TEMPLATES } from './viewer/caseTemplates.js'

export default function App() {
  return (
    <main className="app">
      <header className="topbar">2Tuff</header>
      <CaseViewer template={CASE_TEMPLATES['ps2-dvd-case']} />
    </main>
  )
}
