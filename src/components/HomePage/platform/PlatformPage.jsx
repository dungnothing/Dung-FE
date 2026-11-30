import { Navigate, useParams } from 'react-router-dom'
import DashboardPage from './DashboardPage'
import IntegrationsPage from './IntegrationsPage'
import AutomationsPage from './AutomationsPage'

const pages = {
  dashboard: DashboardPage,
  integrations: IntegrationsPage,
  automations: AutomationsPage
}

function PlatformPage() {
  const { slug } = useParams()
  const Page = pages[slug]
  if (!Page) return <Navigate to="/" replace />
  return <Page key={slug} />
}

export default PlatformPage
