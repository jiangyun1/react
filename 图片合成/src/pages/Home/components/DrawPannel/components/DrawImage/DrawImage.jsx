import React from 'react';
import { Image } from 'react-konva';
import { actual_height, actual_width, aspectX, aspectY } from '../../contant';

class DrawImage extends React.Component {
  state = {
    image: null,
    width: 0,
    height: 0,
  };
  componentDidMount() {
    this.loadImage();
  }
  componentDidUpdate(oldProps) {
    if (oldProps.src !== this.props.src) {
      this.loadImage();
    }
  }
  componentWillUnmount() {
    this.image.removeEventListener('load', this.handleLoad);
  }
  loadImage() {
    this.image = new window.Image();
    this.image.src = this.props.src;
    this.image.addEventListener('load', this.handleLoad);
  }
  handleLoad = () => {
    const width = this.image.width / aspectX;
    const height = this.image.height / aspectY;

    this.setState({
      image: this.image,
      width,
      height,
      // center
      x: actual_width / 2 - width / 2,
      y: actual_height / 2 - height / 2,
    });
  };
  render() {
    return (
      <Image
        x={this.props.x || this.state.x}
        y={this.props.y || this.state.y}
        draggable={this.props.draggable}
        image={this.state.image}
        width={this.state.width}
        height={this.state.height}
        ref={(node) => {
          this.imageNode = node;
        }}
      />
    );
  }
}

export default DrawImage;
