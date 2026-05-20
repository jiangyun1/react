import { useEffect,useCallback, useRef } from 'react'
import { toPng } from 'html-to-image'
import './index.css'
import { EventEmitter, Events } from '../../utils/EventBus';
const warpImg = (src, baseimg, maskmat, cv = window.cv) => {
  // 创建一个图像
  let dst = new cv.Mat();

  // 尺寸必须于原图一致，不然会报错
  let dsize = new cv.Size(1600, 2400);

  let imageHeight = src.rows;
  let imageWidth = src.cols;

  let dstTri = cv.matFromArray(4, 1, cv.CV_32FC2, [603, 525, 1105, 471, 1031, 1349, 550, 1315]);
  let srcTri = cv.matFromArray(4, 1, cv.CV_32FC2, [0, 0, imageWidth, 0, imageWidth, imageHeight, 0, imageHeight]);
  let M = cv.getPerspectiveTransform(srcTri, dstTri);

  // You can try more different parameters
  cv.warpPerspective(src, dst, M, dsize, cv.INTER_LINEAR, cv.BORDER_CONSTANT, new cv.Scalar());

  // cv.imshow('canvasOutput', dst);
  // 初步变形完毕
  // return dst

  let rgbaPlanes_logo = new cv.MatVector()
  cv.split(dst, rgbaPlanes_logo);
  let mask_logo = rgbaPlanes_logo.get(3);

  let rgbaPlanes = new cv.MatVector()
  cv.split(maskmat, rgbaPlanes);

  // 黑白蒙层图像
  let mask = rgbaPlanes.get(3);

  // return mask_logo
  // return mask

  let mask_logo_inv = new cv.Mat()
  let baseimg_bg = new cv.Mat()
  let mask_and = new cv.Mat()
  let dst_fg = new cv.Mat()
  let mask_inv = new cv.Mat()
  let baseimg_bg2 = new cv.Mat()


  cv.bitwise_and(mask_logo, mask, mask_and)
  cv.bitwise_not(mask_and, mask_logo_inv)
  cv.bitwise_not(mask, mask_inv)

  cv.bitwise_and(baseimg, baseimg, baseimg_bg, mask_logo_inv)
  cv.bitwise_and(baseimg, baseimg, baseimg_bg2, mask_inv)
  cv.bitwise_and(dst, dst, dst_fg, mask)


  console.log("mask size", mask.size());
  console.log("mask", mask.channels());

  let dst2 = new cv.Mat();

  // cv.bitwise_and(baseimg_bg,dst,dst2,mask_logo);
  // let whitebg = new cv.Mat(baseimg.rows, baseimg.cols, baseimg.type(), new cv.Scalar(255,255,255))
  // cv.bitwise_and(whitebg,whitebg,baseimg_bg,mask_logo_inv)

  cv.add(baseimg_bg, dst_fg, dst2, mask)

  let dst_final = new cv.Mat();
  cv.multiply(baseimg, dst2, dst_final, 1 / (255.0))

  cv.add(baseimg_bg2, dst_final, dst_final)

  return dst_final
}

const ImgExportCard = () => {
  const exportRef = useRef(null)

  useEffect(() => {
    EventEmitter.addListener(Events.NIMPORT, (payload) => {
      handleImport()
    });

  }, []);
  // const handleImport = () => {
  //   const exportEL = exportRef.current
  //   exportEL.innerHTML = ''

  //   const targetElList = document.querySelectorAll('.img-item')

  //   for (let i = 0; i < targetElList.length; i++) {
  //     exportEL.appendChild(targetElList[i].cloneNode(true))
  //   }
  // }

  // 新版导入按钮，点击后调用 warpImg 函数变形调整后的 logo
  const handleImport = () => {
    const cv = window.cv
    const isFront = document.getElementById('front_btn').classList.contains('active')
    let mat = cv.imread('logo_img');

    let baseMat = cv.imread(isFront ? 'model' : 'model_back');
    let maskMat = cv.imread(isFront ? 'model_mask' : 'model_back_mask');

    mat = warpImg(mat, baseMat, maskMat);

    cv.imshow('canvasOutput', mat);
    mat.delete();
    console.log('canvasOutput 渲染完成')
  }

  // const handleDownload = useCallback(() => {
  //   if (exportRef.current === null) return

  //   const devicePixelRatio = window.devicePixelRatio >= 2 ? window.devicePixelRatio : 1
  //   toPng(exportRef.current, { cacheBust: true, width: 800 / devicePixelRatio, height: 800 / devicePixelRatio })
  //     .then((dataUrl) => {
  //       const link = document.createElement('a')
  //       link.download = '保存图片.png'
  //       link.href = dataUrl
  //       link.click()
  //     })
  //     .catch((err) => {
  //       console.log(err)
  //     })
  // }, [exportRef])

  const handleDownload = useCallback(() => {
    if (exportRef.current === null) return

    // 采用data:application/octet-stream ,让浏览器识别为下载，有大小限制，12000*4000无法保存
    const link = document.createElement('a')
    const canvas = document.getElementById('canvasOutput')
    const dataUrl = canvas.toDataURL({ format: 'image/png', quality: 1 });
    link.download = '保存图片.png'
    link.href = dataUrl
    link.click()

  }, [exportRef])


  return <div className="img-card-item img-card-export" style={{position: 'absolute',top: 999999,left: 999999}}>
    <div className="img-content" id="export" ref={exportRef}>
      <canvas id="canvasOutput" ></canvas>
    </div>
    {/* <div className="card-footer">
      <button className='btn' onClick={handleImport}>导入</button>
      <button className='btn' onClick={handleDownload}>下载</button>
    </div> */}
  </div>
}

export default ImgExportCard