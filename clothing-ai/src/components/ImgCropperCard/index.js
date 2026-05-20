
import { useState, useRef } from 'react'
import Cropper from "react-cropper";
import "cropperjs/dist/cropper.css";
import './index.css'

const ImgCropperCard = () => {
  console.log('🚀 ~ ImgCropperCard ~ ImgCropperCard')
  const [image, setImage] = useState(null)
  const [finishImg, setFinishImg] = useState(null)
  const [showImg, setShowImg] = useState(false)
  const cropperRef = useRef(null);
  const finishImgSize = useRef(null)

  const handleChange = (e) => {
    console.log('选择图片', e)
    e.preventDefault();
    let files;
    if (e.dataTransfer) {
      files = e.dataTransfer.files;
    } else if (e.target) {
      files = e.target.files;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (showImg) setShowImg(false)
      setImage(reader.result);
    };
    reader.readAsDataURL(files[0]);
  }

  const handleCrop = () => {
    if(!image) return
    const imageElement = cropperRef?.current;
    const cropper = imageElement?.cropper;
    const base64Url = cropper.getCroppedCanvas().toDataURL()
    // console.log('点击了抠图', finishImgSize.current)
    setShowImg(true)
    setFinishImg(base64Url)

  }

  const onCrop = (event) => {
    // console.log(event.detail.x);
    // console.log(event.detail.y);
    // console.log(event.detail.width);
    // console.log(event.detail.height);
    // console.log(event.detail.rotate);
    // console.log(event.detail.scaleX);
    // console.log(event.detail.scaleY);
    const devicePixelRatio = window.devicePixelRatio >= 2 ? window.devicePixelRatio : 1
    finishImgSize.current = {
      width: event.detail.width / devicePixelRatio,
      height: event.detail.height / devicePixelRatio,
    }
    console.log('onCrop');
  }

  const handleDrag = (e) => {

    console.log('🚀 ~ handleDrag ~ handleDrag', e)
    // alert(222)
    setShowImg(false)
  }

  return <div className="img-card-item">
    <div className="img-content">
      {!showImg && <Cropper
        style={{ height: 400, width: "100%" }}
        initialAspectRatio={1}
        src={image}
        viewMode={1}
        minCropBoxHeight={10}
        minCropBoxWidth={10}
        background={false}
        responsive={true}
        autoCropArea={1}
        guides={true}
        crop={onCrop}
        ref={cropperRef}
      />}
      {showImg && <div className='finish-crop'>
        <img id="finishImg" style={finishImgSize?.current || {}} src={finishImg} alt="" draggable onDragEnd={handleDrag} />
      </div>}
    </div>
    <div className="card-footer">
      <div className="upload-btn">
        <button className="btn">上传</button>
        <input className="btn-file" type="file" accept="image/*" onChange={handleChange} />
      </div>
      <button onClick={handleCrop} className="btn" disabled={showImg}>抠图</button>
    </div>
  </div>
}

export default ImgCropperCard