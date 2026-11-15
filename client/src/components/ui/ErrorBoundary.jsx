import { Component } from 'react';
import { t } from '../../i18n/index.js';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>{t('Algo salió mal')}</h2>
          <p>{t('Ha ocurrido un error inesperado.')}</p>
          <button onClick={() => this.setState({ hasError: false })}>
            {t('Reintentar')}
          </button>
          <button onClick={() => window.location.reload()}>
            {t('Recargar página')}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
