import { useTranslation } from 'react-i18next';

function App() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language?.startsWith('es') ? 'es' : 'en';

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const today = new Date();
  const formattedDate = today.toLocaleDateString(currentLang === 'es' ? 'es-ES' : 'en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="app">
      <header>
        <h1>{t('welcome')}</h1>
        <div className="lang-switcher">
          <button onClick={() => changeLanguage('es')} className={currentLang === 'es' ? 'active' : ''}>ES</button>
          <button onClick={() => changeLanguage('en')} className={currentLang === 'en' ? 'active' : ''}>EN</button>
        </div>
      </header>

      <main>
        <section className="card">
          <h2>{t('login')}</h2>
          <form>
            <label>
              {t('email')}
              <input type="email" placeholder="user@example.com" />
            </label>
            <label>
              {t('password')}
              <input type="password" placeholder="********" />
            </label>
            <button type="submit">{t('submit')}</button>
          </form>
        </section>

        <section className="card">
          <h2>{t('greeting', { name: 'Ana' })}</h2>
          <p>{t('messages', { count: 0 })}</p>
          <p>{t('messages', { count: 1 })}</p>
          <p>{t('messages', { count: 5 })}</p>
        </section>

        <section className="card">
          <p><strong>Fecha:</strong> {formattedDate}</p>
        </section>
      </main>

      <footer>
        <p>{t('footer')}</p>
      </footer>
    </div>
  );
}

export default App;
