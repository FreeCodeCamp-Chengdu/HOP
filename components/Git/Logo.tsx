import { Icon } from 'idea-react';
import { observable } from 'mobx';
import { observer } from 'mobx-react';
import { Component } from 'react';
import { Badge, Image } from 'react-bootstrap';

export interface GitLogoProps {
  name: string;
}

@observer
export class GitLogo extends Component<GitLogoProps> {
  @observable
  accessor path = '';

  async componentDidMount() {
    const { name } = this.props;
    const topic = name.toLowerCase();

    try {
      const { src } = await this.loadImage(
        `https://raw.githubusercontent.com/github/explore/master/topics/${topic}/${topic}.png`,
      );
      this.path = src;
    } catch {
      try {
        const { src } = await this.loadImage(`https://github.com/${name}.png`);

        this.path = src;
      } catch {
        this.path = '';
      }
    }
  }

  loadImage(path: string) {
    return new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new globalThis.Image();

      image.onload = () => resolve(image);
      image.onerror = reject;

      image.src = path;
    });
  }

  render() {
    const { path } = this;
    const { name } = this.props;

    return path ? (
      <Image fluid src={path} alt={name} />
    ) : (
      <Badge
        bg="secondary-subtle"
        text="secondary"
        className="d-inline-flex align-items-center gap-1 px-2 py-1 fw-medium"
      >
        <Icon name="code-slash" />
        {name}
      </Badge>
    );
  }
}
