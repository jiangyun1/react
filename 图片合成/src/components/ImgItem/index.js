import { useState } from "react"
import { toPng } from 'html-to-image'
import { Rnd } from "react-rnd"

const style = {
  width: '99%',
  height: '99%'
}

// const RndDefaultStyle = {
//   background: 'red',
//   width: '100px',
//   height: '100px',
// }

const ImgItem = (props) => {
  const save2png = () => {
    const element = document.getElementById('mid_card_content')
    const targetImg = document.getElementById('logo_img')
    // const devicePixelRatio = window.devicePixelRatio >= 2 ? window.devicePixelRatio : 1
    toPng(element,{ cacheBust: true})
      .then((dataUrl) => {
        targetImg.src = dataUrl
      })
      .catch((err) => {
        console.log(err)
      })
  }

  const { src, width, height } = props

  return <Rnd
    className="img-item"
    default={{
      width: width,
      height: height,
      x: 150,
      y: 150

    }}
    maxWidth={400}
    maxHeight={400}
    lockAspectRatio={width / height}
    onResizeStop={(e, direction, ref, delta, position) => {
      // 需要把调整后的图像，渲染同步到 logo_img
      // console.log(12313, {
      //   width: ref.style.width,
      //   height: ref.style.height,
      //   ...position
      // });
      save2png()
    }}
    onDragStop={(e, d) => {
      save2png()
    }}
  >
    <img draggable="false" style={style} src={src} />
  </Rnd>
}

export default ImgItem