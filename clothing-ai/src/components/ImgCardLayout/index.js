import './index.css'

import ImgExportCard from '../ImgExportCard'
// import ImgCropperCard from '../ImgCropperCard'
import ImgAdjustCard from '../ImgAdjustCard'

const ImgCardLayout = () => {

  return <div className="img-card-layout">
    {/* <ImgCropperCard /> */}
    <ImgAdjustCard />
    <ImgExportCard />
  </div>
}

export default ImgCardLayout