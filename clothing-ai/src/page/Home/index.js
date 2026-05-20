import './index.css'
import ImgCardLayout from '../../components/ImgCardLayout'
import modelPhoto from '../../images/model.jpg'
import modelPhotoBack from '../../images/model_back.png'
import modelMaskPhoto from '../../images/model_mask.png'
import modelMaskPhotoBack from '../../images/model_back_mask.png'

const Index = () => {
  return (
    <div className="App">
      <header className="App-header">

      </header>
      <div className="container">
        <ImgCardLayout />


        <img id="logo_img" className='hide' src="" alt="" />
        {/* 模特图 */}
        <img id="model" src={modelPhoto} className='hide' alt="model" />
        <img id="model_back" src={modelPhotoBack} className='hide' alt="model" />

        {/* 模特图 mask */}
        <img id="model_mask" src={modelMaskPhoto} className='hide' alt="model mask" />
        <img id="model_back_mask" src={modelMaskPhotoBack} className='hide' alt="model mask" />
      </div>

    </div>
  );
}

export default Index;