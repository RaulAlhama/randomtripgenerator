import { PrivacyDoc, TermsDoc } from './Footer';
import { t, homePath } from '../../i18n/index.js';

// /privacidad and /terminos rendered as pages rather than modals. The text is
// imported from Footer so there is exactly one copy of it in the project.
const DOCS = {
  privacidad: { title: t('Política de Privacidad'), Doc: PrivacyDoc },
  terminos: { title: t('Términos de Uso'), Doc: TermsDoc },
};

export default function LegalPage({ which }) {
  const entry = DOCS[which];
  if (!entry) return null;
  const { title, Doc } = entry;

  return (
    <article className="legal-page">
      <h1>{title}</h1>
      <Doc />
      <p className="legal-page-back">
        <a href={homePath()}>{t('Volver a RandomTrip')}</a>
      </p>
    </article>
  );
}
