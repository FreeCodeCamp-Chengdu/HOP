import classNames from 'classnames';
import { Icon } from 'idea-react';
import { observer } from 'mobx-react';
import Link from 'next/link';
import { useContext } from 'react';
import { Col, Container, Image, Row } from 'react-bootstrap';

import { I18nContext } from '../../models/Base/Translation';
import styles from './MainFooter.module.less';

const footerIconClass = classNames(
  styles['footer-icon'],
  'd-inline-flex justify-content-center align-items-center rounded-circle bg-white bg-opacity-10 link-light link-opacity-75 link-opacity-100-hover',
);
const footerLinkClass = 'link-light link-opacity-75 link-opacity-100-hover text-decoration-none';

const FooterBrand = observer(() => {
  const { t } = useContext(I18nContext);

  return (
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
        <a className={footerIconClass} href="mailto:hackathon@kaiyuanshe.cn" aria-label="Email">
          <Icon name="envelope" />
        </a>
      </nav>
    </Col>
  );
});

const FooterResources = observer(() => {
  const { t } = useContext(I18nContext);

  return (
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
  );
});

const FooterActions = observer(() => {
  const { t } = useContext(I18nContext);

  return (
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
  );
});

const FooterContact = observer(() => {
  const { t } = useContext(I18nContext);

  return (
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
  );
});

export const MainFooter = () => (
  <footer
    className={classNames(
      styles['modern-footer'],
      'text-white border-top border-light border-opacity-10 mt-5 py-5',
    )}
  >
    <Container>
      <Row className="gy-4">
        <FooterBrand />
        <FooterResources />
        <FooterActions />
        <FooterContact />
      </Row>
    </Container>
  </footer>
);
