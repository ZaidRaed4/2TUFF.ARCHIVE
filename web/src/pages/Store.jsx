import SiteHeader from '../components/SiteHeader.jsx'
import CaseViewer from '../viewer/CaseViewer.jsx'
import { CASE_TEMPLATES } from '../viewer/caseTemplates.js'

export default function Store() {
  return (
    <div className="page">
      <SiteHeader />
      <CaseViewer template={CASE_TEMPLATES['ps2-dvd-case']} />
    </div>
  )
}
