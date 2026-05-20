import { useEffect, useRef, useState } from 'react';
import { Stage, Layer } from 'react-konva';
import { useLatest } from 'ahooks';
import { Button, Space, Radio } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import { EventEmitter, Events } from '../../../../utils/EventBus';
import DrawImage from './components/DrawImage';
import UploadButton from './components/UploadButton';
import { actual_width, actual_height } from './contant';
import './DrawPannel.css';
// import { downloadURI } from '../../../../utils/Download';
import { base64ToBlob } from '../../../../utils/BlobUtil';
import { global as eventBus } from '../../../../utils/js/lib/EventBus';
import { toPng } from 'html-to-image'
import ImgAdjustCard from '../../../../components/ImgAdjustCard'
function DrawPannel() {
  const [images, setImages] = useState([]);
  const curImagesRef = useLatest(images);
  const stageRef = useRef();
  var newdata = images


  const [isFront, setIsFront] = useState(true)
  const clear = () => {
    const exportEl = document.getElementById('export')
    exportEl.innerHTML = '<canvas id="canvasOutput"></canvas>'
    exportEl.className = `img-content img-content-${!isFront ? 'front' : 'back'}`
    const targetImg = document.getElementById('logo_img')
    targetImg.src = ''
  }
  const handleSwitchFront = () => {
    if (isFront) return
    setIsFront(true)
    clear()
  }

  const handleSwitchBack = () => {
    if (!isFront) return
    setIsFront(false)
    clear()
  }



  useEffect(() => {
    EventEmitter.addListener(Events.newgxIMAGE, (payload) => {
      setImages([]);
    })
    EventEmitter.addListener(Events.ADD_IMAGES, (payload) => {
      const { index } = payload || {};
      if (index === 2) {
        // 类别2  加入到画布
        if (payload) {

          function objectURLToBlob(url, callback) {
            const http = new XMLHttpRequest();
            http.open("GET", url, true);
            http.responseType = "blob";
            http.onload = function (e) {
              if (this.status == 200 || this.status === 0) {
                callback(this.response);
              }
            };
            http.send();
          };

          // 调用
          objectURLToBlob(payload.image, function (blob) {
            const file = new window.File([blob], 'avatar.png', { type: blob.type });
            //创建一个FormData对象，然后通过append() 方法向对象中添加键值对
            const formData = new window.FormData();
            formData.append(file.name, file);
            EventEmitter.emit(Events.newIMAGE, {
              file
            });
          });

          setImages([...curImagesRef.current, payload]);
        }
      }
    });
    EventEmitter.addListener(Events.CLEAR, () => {
      setImages([]);
    });
  }, []);

  const handlePreview = () => {
    const element = document.getElementById('draw-main')
    const targetImg = document.getElementById('logo_img')
    toPng(element, { cacheBust: true })
      .then((dataUrl) => {
        targetImg.src = dataUrl
      }).then(() => {
          EventEmitter.emit(Events.NIMPORT, {  });
          const element1 = document.getElementById('export')
          toPng(element1, { cacheBust: true })
          .then((dataUrl1) => {
              // const dataURL = stageRef.current.toDataURL({ pixelRatio: 2 });
              console.log(dataUrl1);
              const blob = base64ToBlob(dataUrl1);
              const blobUrl = URL.createObjectURL(blob);
              EventEmitter.emit(Events.CALL_PREVIEW, { src: blobUrl, base64: dataUrl1 });
          }).catch((err) => {
          })
      })
      .catch((err) => {
      })


  };

  return (
    <div className="draw-pannel">
      {/* <ImgAdjustCard /> */}
      <div className="draw-header">
        <Button id="front_btn" className={`btn ${isFront && 'active'}`} onClick={handleSwitchFront}>正面</Button>
        <Button className={`btn ${!isFront && 'active'}`} onClick={handleSwitchBack}>背面</Button>
        {/* <Radio.Group defaultValue="a">
          <Radio.Button value="a" id="front_btn" className={`btn ${isFront && 'active'}`} onClick={handleSwitchFront}>正面</Radio.Button>
          <Radio.Button value="b" className={`btn ${!isFront && 'active'}`} onClick={handleSwitchBack}>背面</Radio.Button>
        </Radio.Group> */}
      </div>
      <div
        id="draw-main"
        className="draw-main"
        style={{
          backgroundImage: `url('./image/background.png')`,
        }}
      >
        <Stage width={actual_width} height={actual_height} ref={stageRef}>
          <Layer>
            {images.map(({ image, draggable }, index) => (
              <DrawImage key={index} src={image} draggable={draggable} />
            ))}
          </Layer>
        </Stage>
      </div>

      <div className="draw-footer">
        <Space>
          <UploadButton />
          <Button type="primary" onClick={handlePreview} icon={<EyeOutlined />}>
            预览
          </Button>
        </Space>
      </div>
    </div>
  );
}

export default DrawPannel;
