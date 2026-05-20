import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import 'antd/dist/reset.css';
import './App.css';
import mapboxgl from 'mapbox-gl';
import $ from 'jquery'
import React from 'react'
function App() {
  React.useEffect(() => {
    mapboxgl.accessToken = 'pk.eyJ1Ijoiaml5ZXdlbiIsImEiOiJjbGIwNTNya2IxZnNuM25ucHA4N3Z4dWJuIn0.ZAhnDshInudonuR1kweCBg';
    const map = new mapboxgl.Map({
      container: 'map',
      zoom: 7,
      minZoom: 4,
      maxZoom: 18,
      center: [120.2000, 30.2666],
      style: 'mapbox://styles/mapbox/dark-v10'
    });



    map.on('load', () => {
      addData(data[0])
    })

    function getCoords() {
      let { lng, lat } = map.getCenter()
      lng = lng.toFixed(4)
      lat = lat.toFixed(4)
      $('#coords').text(`${lng} ${lat}`)
    }

    map.on('zoom', () => {
      getCoords()
      let currentZoom = Math.round(map.getZoom())
      $('#currentZoom').text(`${currentZoom}`)
    })

    map.on('move', () => {
      getCoords()
    })
  })
  
  const onPause = () => {
    document.querySelector('#pause').style.opacity = '0';
    document.querySelector('#play').style.opacity = '1';
    document.querySelector('#play').style.left = '8px';
    document.querySelector('.progress').style.animationPlayState = 'paused'; clearInterval(timer); progressWidth = Number(document.querySelector('.progress').style.width);
  }
  // document.querySelector('#pause').addEventListener('click', onPause);
  return (
    <div className="suwrap w">

      <div id="map" style={{ width: "100%", height: "100%" }} className="marker">
      </div>

      <div className="logo">
        <img className="headbj" src="./assets/image/Group 2608958.png" alt="" />
        <img className='su' src="./assets/image/SU.png" alt="" />
      </div>

      <div className="pause" id="pause" onClick={onPause}>
        <img src="./assets/image/pause.png" alt="" />
      </div>
      <div className="play" id="play">
        <img src="./assets/image/play.png" alt="" />
      </div>


      <div className="carousel" id="carousel">
        <ul id="ul">
        </ul>

        <div className="scroll-wrap">
          <div className="scroll" id="scroll">
          </div>
        </div>
      </div>

      <div className="open" id="open">
        <img src="./assets/image/arrow-right.png" alt="" />
      </div>
      <div className="shrink" id="shrink">
        <img src="./assets/image/arrow-left.png" alt="" />
      </div>

      <div className="info" id="info">
        <div>
          <span>中心位置：</span>
          <span id="coords">120.3490 30.1808</span>
        </div>
        <div>
          <span>显示层级：</span>
          <span id="currentZoom">7</span>
        </div>
        <div>
          <span>最新数据：</span>
          <span>2022-12-17 23：12</span>
        </div>
        <div>
          <span>地图寿命（天）：</span>
          <span>0</span>
          <span className="maplife"></span>
          <span>30</span>
        </div>
      </div>
    </div>
  );
}

export default App;
