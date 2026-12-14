import '../styles/globals.less';

import { HTTPError } from 'koajax';
import { configure } from 'mobx';
import { enableStaticRendering, observer } from 'mobx-react';
import App, { AppContext } from 'next/app';
import Head from 'next/head';

import { MainFooter } from '../components/layout/MainFooter';
import { MainNavigation } from '../components/layout/MainNavigation';
import { isServer } from '../configuration';
import {
  createI18nStore,
  I18nContext,
  I18nProps,
  loadSSRLanguage,
} from '../models/Base/Translation';
import sessionStore from '../models/User/Session';
import styles from './_app.module.less';

configure({ enforceActions: 'never' });

enableStaticRendering(isServer());

@observer
export default class CustomApp extends App<I18nProps> {
  static async getInitialProps(context: AppContext) {
    return {
      ...(await App.getInitialProps(context)),
      ...(await loadSSRLanguage(context.ctx)),
    };
  }

  i18nStore = createI18nStore(this.props.language, this.props.languageMap);

  componentDidMount() {
    window.addEventListener('unhandledrejection', ({ reason }) => {
      const { message, response } = reason as HTTPError;
      const { statusText, body } = response || {};

      const tips = body?.message || statusText || message;

      if (tips) alert(tips);
    });

    sessionStore.getProfile().catch(console.debug);
  }

  render() {
    const { Component, pageProps, router } = this.props;

    return (
      <I18nContext.Provider value={this.i18nStore}>
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>

        <MainNavigation />

        <main className={`${styles['app-shell']} pt-5 mt-4`}>
          <Component {...pageProps} />
        </main>

        {!/manage|admin/.test(router.pathname) && <MainFooter />}
      </I18nContext.Provider>
    );
  }
}
