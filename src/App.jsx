import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import Invitation from './components/Invitation.jsx';
import NotFound from './components/NotFound.jsx';
import { invitations, DEFAULT_SLUG } from './invitations/index.js';

/* Busca la invitación según el enlace: /lia-sofia, /mateo, etc. */
function InvitationRoute() {
  const { slug = '' } = useParams();
  const data = invitations[slug.toLowerCase()];
  if (!data) return <NotFound />;
  // "key" hace que cada invitación empiece desde cero al cambiar de enlace
  return <Invitation key={data.slug} data={data} />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/${DEFAULT_SLUG}`} replace />} />
      <Route path="/:slug" element={<InvitationRoute />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
