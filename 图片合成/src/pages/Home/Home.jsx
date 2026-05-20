import ImagePannel from './components/ImagePannel';
import DrawPannel from './components/DrawPannel';
import PreiewPannel from './components/PreiewPannel';
import ImgEditPannel from './components/ImgEditPannel';
import './Home.css';
import { useEffect, useState } from 'react';
import { EventEmitter, Events } from '../../utils/EventBus';
import { Button } from 'antd';
import modelPhoto from '../../images/model.jpg'
import modelPhotoBack from '../../images/model_back.png'
import modelMaskPhoto from '../../images/model_mask.png'
import modelMaskPhotoBack from '../../images/model_back_mask.png'

function Home() {
  const [show, setCount] = useState(9999); // -9999是初始值
  useEffect(() => {
    EventEmitter.addListener(Events.ClOSE, (payload) => {
      console.log(payload);
      setCount(payload.show)
    });
  }, []);




  return (
    <main className="home">
        
      <div className="home-left">
        <ImagePannel />
      </div>
      <div className="home-center">
        <DrawPannel />
      </div>
      <div className="home-right">
        <PreiewPannel />
      </div>
      <div className='home-Top' style={{position: 'absolute',top: show,left: show}}>
        <ImgEditPannel />
      </div>

      <img id="logo_img" className='hide' src="" alt="" />
        {/* 模特图 */}
        <img id="model" src={modelPhoto} className='hide' alt="model" />
        <img id="model_back" src={modelPhotoBack} className='hide' alt="model" />

        {/* 模特图 mask */}
        <img id="model_mask" src={modelMaskPhoto} className='hide' alt="model mask" />
        <img id="model_back_mask" src={modelMaskPhotoBack} className='hide' alt="model mask" />
    </main>
  );
}

export default Home;
