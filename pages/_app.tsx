import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'idea-react/dist/index.css';
import 'mobx-restful-table/dist/index.css';
import 'leaflet/dist/leaflet.css';
import '../styles/globals.less';

import classNames from 'classnames';
import { Icon } from 'idea-react';
import { HTTPError } from 'koajax';
import { configure } from 'mobx';
import { enableStaticRendering, observer } from 'mobx-react';
import App, { AppContext } from 'next/app';
import Head from 'next/head';
import Link from 'next/link';
import { Col, Container, Image, Row } from 'react-bootstrap';

import { MainNavigation } from '../components/layout/MainNavigation';
import { isServer } from '../configuration';
import {
  createI18nStore,
  I18nContext,
  I18nProps,
  i18n,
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

        {!/manage|admin/.test(router.pathname) && this.renderFooter(this.i18nStore)}
      </I18nContext.Provider>
    );
  }

  renderFooter = ({ t }: typeof i18n) => {
    const footerIconClass = classNames(
      styles['footer-icon'],
      'd-inline-flex justify-content-center align-items-center rounded-circle bg-white bg-opacity-10 link-light link-opacity-75 link-opacity-100-hover',
    );
    const footerLinkClass =
      'link-light link-opacity-75 link-opacity-100-hover text-decoration-none';

    return (
      <footer
        className={classNames(
          styles['modern-footer'],
          'text-white border-top border-light border-opacity-10 mt-5 py-5',
        )}
      >
        <Container>
          <Row className="gy-4">
            <Col lg={5}>
              <div className="d-flex align-items-center gap-3 mb-3">
                <Image className="rounded-3" src="/logo.svg" alt="logo" width={56} height={56} />
                <div>
                  <div className="fw-semibold">{t('open_hackathon_platform')}</div>
                  <small className="text-white-50 d-block">{t('platform_tagline')}</small>
                </div>
              </div>
              <p className="text-white-50 mb-4">{t('hero_subtitle')}</p>

              <nav className="d-flex gap-3">
                <a
                  className={footerIconClass}
                  href="https://github.com/FreeCodeCamp-Chengdu/HOP"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Icon name="github" />
                </a>
                <a
                  className={footerIconClass}
                  href="https://monitor.fcc-cd.dev/status/service"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Status"
                >
                  <Icon name="hdd-network" size={1.1} />
                </a>
                <a
                  className={footerIconClass}
                  href="mailto:hackathon@kaiyuanshe.cn"
                  aria-label="Email"
                >
                  <Icon name="envelope" />
                </a>
              </nav>
            </Col>

            <Col xs={6} md={4} lg={3}>
              <h6 className="text-uppercase small text-white-50 mb-3">{t('resources')}</h6>
              <nav className="d-flex flex-column gap-2">
                <Link className={footerLinkClass} href="/activity/">
                  {t('all_activity')}
                </Link>

                <Link className={footerLinkClass} href="/open-source">
                  {t('open_source_code')}
                </Link>

                <a
                  className={footerLinkClass}
                  href="https://kaiyuanshe.feishu.cn/wiki/wikcnR3wHyfVDrYW2TteaUzAnlh"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t('get_started')}
                </a>
              </nav>
            </Col>

            <Col xs={6} md={4} lg={2}>
              <h6 className="text-uppercase small text-white-50 mb-3">{t('action_now')}</h6>
              <nav className="d-flex flex-column gap-2">
                <Link className={footerLinkClass} href="/activity/create">
                  {t('create_activity')}
                </Link>

                <Link className={footerLinkClass} href="/activity/">
                  {t('register')}
                </Link>

                <Link className={footerLinkClass} href="/activity/index">
                  {t('hackathons')}
                </Link>
              </nav>
            </Col>

            <Col xs={12} md={4} lg={2}>
              <h6 className="text-uppercase small text-white-50 mb-3">{t('keep_connection')}</h6>
              <nav className="d-flex flex-column gap-2">
                <a className={footerLinkClass} href="mailto:developer@fcc-cd.dev">
                  developer@fcc-cd.dev
                </a>
                <a className={footerLinkClass} href="https://kaiyuanshe.feishu.cn/wiki/">
                  {t('feishu_wiki')}
                </a>
                <a
                  className={footerLinkClass}
                  href="https://monitor.fcc-cd.dev/status/service"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t('status_page')}
                </a>
              </nav>
            </Col>
          </Row>
        </Container>
      </footer>
    );
  };
}
