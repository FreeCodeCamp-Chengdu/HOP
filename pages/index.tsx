import { Hackathon, UserRank } from '@freecodecamp-chengdu/hop-service';
import classNames from 'classnames';
import { Icon, UserRankView } from 'idea-react';
import { computed } from 'mobx';
import { observer } from 'mobx-react';
import { ObservedComponent } from 'mobx-react-helper';
import { cache, compose, errorLogger } from 'next-ssr-middleware';
import { Badge, Button, Card, Carousel, Col, Container, Image, Row } from 'react-bootstrap';

import { ActivityListLayout } from '../components/Activity/ActivityList';
import { PageHead } from '../components/layout/PageHead';
import { ActivityModel } from '../models/Activity';
import { I18nContext, i18n } from '../models/Base/Translation';
import { UserModel } from '../models/User';
import styles from './index.module.less';

interface HomePageProps {
  activities: Hackathon[];
  topUsers: UserRank[];
}

export const getServerSideProps = compose<Record<string, never>, HomePageProps>(
  cache(),
  errorLogger,
  async () => {
    const [activities, topUsers] = await Promise.all([
      new ActivityModel().getList({}, 1, 6),
      new UserModel().getUserTopList(),
    ]);

    return { props: JSON.parse(JSON.stringify({ activities, topUsers })) };
  },
);

@observer
export default class HomePage extends ObservedComponent<HomePageProps, typeof i18n> {
  static contextType = I18nContext;

  @computed
  get stats() {
    const { activities, topUsers } = this.observedProps;
    const { t } = this.observedContext;

    const totalParticipants = activities.reduce(
      (sum, { enrollment = 0 }) => sum + (enrollment || 0),
      0,
    );
    const uniqueLocations = new Set(
      activities.map(({ location }) => location).filter((item): item is string => !!item),
    ).size;
    const contributorCount = new Set(topUsers.map(({ userId }) => userId)).size;
    const formatValue = (value: number, fallback: number) =>
      `${new Intl.NumberFormat(undefined, { notation: 'compact' }).format(value || fallback)}+`;

    return [
      { label: t('hero_stat_events'), value: formatValue(activities.length, 8) },
      {
        label: t('hero_stat_builders'),
        value: formatValue(totalParticipants || contributorCount, 32),
      },
      { label: t('hero_stat_cities'), value: formatValue(uniqueLocations, 6) },
    ];
  }

  @computed
  get features() {
    const { t } = this.observedContext;

    return [
      {
        icon: 'lightning-charge',
        title: t('feature_speed_title'),
        description: t('feature_speed_desc'),
      },
      {
        icon: 'kanban',
        title: t('feature_tooling_title'),
        description: t('feature_tooling_desc'),
      },
      {
        icon: 'people',
        title: t('feature_support_title'),
        description: t('feature_support_desc'),
      },
    ];
  }

  @computed
  get partnerSlots() {
    const { t } = this.observedContext;

    return [
      {
        icon: 'cpu',
        title: t('partner_slot_sponsor_title'),
        description: t('partner_slot_sponsor_desc'),
      },
      {
        icon: 'people',
        title: t('partner_slot_community_title'),
        description: t('partner_slot_community_desc'),
      },
      {
        icon: 'trophy',
        title: t('partner_slot_challenge_title'),
        description: t('partner_slot_challenge_desc'),
      },
    ];
  }

  @computed
  get bannerActivities() {
    return this.observedProps.activities.filter(({ banners }) => banners?.[0]);
  }

  renderPrimaryActions() {
    const { t } = this.observedContext;

    return (
      <>
        <Button size="lg" variant="light" className="fw-semibold" href="/activity/">
          {t('all_activity')}
        </Button>
        <Button size="lg" variant="outline-light" className="fw-semibold" href="/activity/create">
          {t('create_activity')}
        </Button>
      </>
    );
  }

  renderBanner = () => (
    <Carousel>
      {this.bannerActivities.map(({ name: key, displayName, ribbon, banners: [{ uri }] }) => (
        <Carousel.Item key={key}>
          <a className="d-block stretched-link" href={`/activity/${key}/`}>
            <Image
              className={classNames('w-100 object-fit-cover', styles['hero-carousel-img'])}
              src={uri}
              alt={displayName}
            />
          </a>
          <Carousel.Caption className="text-shadow">
            <h3>{displayName}</h3>
            <p>{ribbon}</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );

  render() {
    const { t } = this.observedContext,
      { activities, topUsers } = this.props;

    return (
      <>
        <PageHead />

        <section className={classNames(styles['hero-section'], 'text-white py-5')}>
          <Container className="position-relative">
            <Row className="align-items-center gy-5" lg={2}>
              <Col>
                <Badge bg="light" text="dark" className="text-uppercase mb-3">
                  {t('open_hackathon_platform')}
                </Badge>
                <h1 className="display-5 fw-semibold">{t('hero_title')}</h1>
                <p className="fs-5 text-white-50 mb-4">{t('hero_subtitle')}</p>

                <nav className="d-flex flex-column flex-sm-row gap-3">
                  {this.renderPrimaryActions()}
                </nav>

                <ul className="d-flex flex-wrap gap-4 mt-5">
                  {this.stats.map(({ label, value }) => (
                    <li key={label}>
                      <div className="display-6 fw-semibold">{value}</div>
                      <small className="text-white-50 text-uppercase">{label}</small>
                    </li>
                  ))}
                </ul>
              </Col>

              <Col>
                <Card className="rounded-5 overflow-hidden bg-dark bg-opacity-50 border-0 shadow-lg">
                  <Card.Body className="p-0">
                    {this.bannerActivities.length ? (
                      this.renderBanner()
                    ) : (
                      <div className="p-5 text-center text-white-50">{t('no_news_yet')}</div>
                    )}
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        </section>

        <section className="py-5 bg-body-tertiary">
          <Container>
            <hgroup className="text-center mb-5">
              <Badge className="text-uppercase bg-primary-subtle text-primary">
                {t('features_section_title')}
              </Badge>
              <h2 className="fw-semibold mt-3">{t('features_section_subtitle')}</h2>
              <p className="text-muted">{t('platform_tagline')}</p>
            </hgroup>

            <Row className="g-4" md={3}>
              {this.features.map(({ icon, title, description }) => (
                <Col key={title}>
                  <Card className="h-100 rounded-4 border-0 shadow-sm" body>
                    <div className="d-inline-flex justify-content-center align-items-center rounded-4 bg-primary bg-opacity-10 text-primary fs-5 p-3 lh-1 mb-4">
                      <Icon name={icon} />
                    </div>
                    <Card.Title>{title}</Card.Title>
                    <Card.Text className="text-muted">{description}</Card.Text>
                  </Card>
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        <section className="py-5">
          <Container>
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
              <hgroup>
                <small className="text-uppercase text-muted fw-semibold">
                  {t('featured_section_subtitle')}
                </small>
                <h2 className="fw-semibold mt-2">{t('featured_section_title')}</h2>
              </hgroup>

              <Button variant="outline-primary" href="/activity/">
                {t('more_events')}
              </Button>
            </div>

            <ActivityListLayout defaultData={activities} size="lg" />
          </Container>
        </section>

        <section className="py-5 bg-body-tertiary">
          <Container>
            <Row className="align-items-center gy-4">
              <Col lg={5}>
                <Badge className="text-uppercase mb-3 bg-info-subtle text-dark">
                  {t('ranking_section_subtitle')}
                </Badge>
                <h2 className="fw-semibold">{t('ranking_section_title')}</h2>
                <p className="text-muted">{t('hero_subtitle')}</p>
              </Col>
              <Col lg={7}>
                <div className="p-4 rounded-4 bg-white shadow-sm">
                  <UserRankView
                    style={{
                      // @ts-expect-error remove in React 19
                      '--logo-image': 'url(/rank-badge.svg)',
                    }}
                    title={t('hacker_pavilion')}
                    rank={topUsers.map(({ userId, user: { name, avatar, email }, score }) => ({
                      id: userId,
                      name,
                      avatar,
                      email,
                      score,
                    }))}
                    linkOf={({ id }) => `/user/${id}`}
                  />
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        <section className="py-5">
          <Container>
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-5">
              <hgroup>
                <Badge className="text-uppercase bg-primary-subtle text-primary">
                  {t('partners_section_badge')}
                </Badge>
                <h2 className="fw-semibold mt-3 mb-2">{t('partners_section_title')}</h2>
                <p className="text-muted mb-0">{t('partners_section_subtitle')}</p>
              </hgroup>

              <Button
                variant="outline-primary"
                className="flex-shrink-0"
                href="mailto:developer@fcc-cd.dev"
              >
                <Icon name="envelope" className="me-2" />
                {t('become_partner')}
              </Button>
            </div>

            <Row className="g-4" md={3}>
              {this.partnerSlots.map(({ icon, title, description }) => (
                <Col key={title}>
                  <Card
                    className={classNames(
                      styles['partner-slot-card'],
                      'h-100 p-2 rounded-4 border border-primary-subtle bg-body-tertiary shadow-sm',
                    )}
                    body
                  >
                    <div className="d-flex justify-content-between align-items-start mb-4">
                      <div className="d-inline-flex justify-content-center align-items-center rounded-4 bg-primary bg-opacity-10 text-primary fs-5 p-3 lh-1">
                        <Icon name={icon} />
                      </div>
                      <Badge pill bg="primary-subtle" text="primary" className="fw-medium">
                        {t('partner_slot_open_tag')}
                      </Badge>
                    </div>
                    <Card.Title className="fw-semibold">{title}</Card.Title>
                    <Card.Text className="text-muted small mb-0">{description}</Card.Text>
                  </Card>
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        <section className="py-5">
          <Container>
            <div
              className={classNames(
                styles['cta-card'],
                'rounded-4 shadow-lg p-4 p-md-5 text-white',
              )}
            >
              <Row className="align-items-center gy-4">
                <Col lg={8}>
                  <Badge bg="light" text="dark" className="text-uppercase mb-3">
                    {t('open_hackathon_platform')}
                  </Badge>
                  <h2 className="fw-semibold">{t('cta_section_title')}</h2>
                  <p className="fs-5 text-white-50 mb-0">{t('cta_section_desc')}</p>
                </Col>
                <Col lg={4} className="text-lg-end">
                  <div className="d-flex flex-column flex-sm-row justify-content-lg-end gap-3">
                    {this.renderPrimaryActions()}
                    <Button
                      size="lg"
                      variant="outline-light"
                      href="https://kaiyuanshe.feishu.cn/wiki/wikcnR3wHyfVDrYW2TteaUzAnlh"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t('get_started')}
                    </Button>
                  </div>
                </Col>
              </Row>
            </div>
          </Container>
        </section>
      </>
    );
  }
}
