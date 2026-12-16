import { Organizer } from '@freecodecamp-chengdu/hop-service';
import { observer } from 'mobx-react';
import { FC, useContext, useState } from 'react';
import { Card } from 'react-bootstrap';

import { OrganizerTypeName } from '../../models/Activity/Organization';
import { I18nContext } from '../../models/Base/Translation';

export const OrganizationCard: FC<Organizer> = observer(
  ({ name, description, type, logo, url }) => {
    const i18n = useContext(I18nContext);
    const [imageError, setImageError] = useState(false);

    return (
      <Card>
        {logo?.uri && !imageError && (
          <Card.Img
            className="p-3"
            src={logo.uri}
            alt={logo.name || name}
            title={logo.name || name}
            onError={() => setImageError(true)}
          />
        )}
        <Card.Body>
          <Card.Title>{name}</Card.Title>
          <Card.Subtitle className="text-muted small">
            {OrganizerTypeName(i18n)[type]}
          </Card.Subtitle>
          <Card.Text className="border-top my-2 pt-2">{description}</Card.Text>
          {url && (
            <a
              className="stretched-link"
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
            >
              <span className="visually-hidden">{name}</span>
            </a>
          )}
        </Card.Body>
      </Card>
    );
  },
);
