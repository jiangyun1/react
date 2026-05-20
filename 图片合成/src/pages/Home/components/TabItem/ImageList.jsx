import './ImageList.css';

function ImageList(props) {
  const { images, onImageClick, style } = props;

  return (
    <div className="images" style={style}>
      <div className="images-container">
        {images.map((item) => {
          return (
            <div key={item} className="images-item">
              <img
                src={item}
                className="images-item-img"
                alt=""
                onClick={() => onImageClick?.(item)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ImageList;
