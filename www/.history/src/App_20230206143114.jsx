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
    let liNum = 0 // 表示当前变色的li是第几个




    // 播放
    $('#play').on('click', function () {
      $('#pause').css('opacity', '1')
      $('#play').css('opacity', '0')
      $('#play').css('left', '32px')
      if (selectProgress()) {
        $('.progress').css('animationPlayState', 'running')
        const liWidth= $('#ul li').width()
        // @ts-ignore
        let restTime = parseInt((liWidth - progressWidth) / (liWidth / 10) * 1000)
        setTimeout(() => {
          run()
        },
          restTime
        );
      } else {
        // @ts-ignore
        $('#ul').children().eq(liNum).children(0).addClass('progress')
        timer = setInterval(() => {
          run()
        }, 10000)
      }
    })

    // 鼠标进入轮播区域 滑杆显示 离开10s后隐藏
    $('#carousel').on('mouseenter', function () {
      clearTimeout(timer2)
      $('#scroll').css('display', 'block')
    })

    $('#carousel').on('mouseleave', function () {
      timer2 = setTimeout(() => {
        $('#scroll').css('display', 'none')
      }, 10000)
    })

    // 1、动态生成缩略图
    let carouselHTML = ''
    $.each(data, function (index, element) {
      carouselHTML += `<li><div><span>${element.name}</span></div></li>`
    })
    $('#ul').append(carouselHTML)

    // 2、给每个小li添加点击事件 （添加active 轮播暂停）
    $('#ul').on('click', 'li', function () {
      $(this).addClass('active').siblings('li').removeClass('active')
      $('.progress').removeClass('progress')
      $('#pause').css('opacity', '0')
      $('#play').css('opacity', '1')
      $('#play').css('left', '8px')
      clearInterval(timer)
      let index = 0
      index = $(this).index();
      liNum = index
      render(data[index])
    })

    // 2、默认第一个小li有active
    $('#ul li').eq(0).addClass('active')
    $('#ul li').eq(0).children('div').addClass('progress')

    /**
     * 实现滑杆的拖拽移动
     */
    function scrollBar() {
      // 内容是内容父级的几倍
      const multiple = Math.floor($('#ul').width() / $('#carousel').width())
      let scrollLeft = 0;	// 滚动条走的距离
      let offsetLeft = 24 // 初始偏移量
      let distanceX = 0 // 
      const maxWidth = $('#carousel').width() - $('#scroll').width()	//滑块能走的最大距离
      $('#scroll').on('mousedown', function (e) {
        const startX = e.pageX  //按下时鼠标的坐标
        offsetLeft = 100
        $(document).on('mousemove', move)
        function move(e) {
          // console.log(e.pageX);
          scrollLeft = e.pageX - startX
          distanceX = offsetLeft + scrollLeft
          if (distanceX < 0) {
            distanceX = 0
          }
          if (distanceX > maxWidth) {
            distanceX = maxWidth
          }
          $('#scroll').css('left', distanceX + 'px')
          $('#ul').css('left', -distanceX * multiple + 'px')
        }
        $(document).on('mouseup', function () {
          $(document).off('mousemove', move)
        })
      })
    }
    scrollBar()


  })


  let timer2 = setTimeout(() => {
    $('#scroll').css('display', 'none')
  }, 10000)
  const onOpen = () => {
    document.querySelector('#carousel').style.width = '99%'
    document.querySelector('#open').style.opacity = '0';
    document.querySelector('#shrink').style.opacity = '1';
  }
  const onShrink = () => {
    document.querySelector('#carousel').style.width = '714px'
    document.querySelector('#open').style.opacity = '1';
    document.querySelector('#shrink').style.opacity = '0';
  }
  const onPause = () => {
    document.querySelector('#pause').style.opacity = '0';
    document.querySelector('#play').style.opacity = '1';
    document.querySelector('#play').style.left = '8px';
    document.querySelector('.progress').style.animationPlayState = 'paused'; clearInterval(timer);
    progressWidth = document.querySelector('.progress').style.width;
  }
  const onPlay = () => {
    document.querySelector('#pause').style.opacity = '1';
    document.querySelector('#play').style.opacity = '0';
    document.querySelector('#play').style.left = '32px';
    if (selectProgress()) {
      document.querySelector('#play').style.animationPlayState = 'running';
      const liWidth = document.querySelectorAll('#ul li').forEach(function (li) { li.style.width = "whatever"; });
      let restTime = parseInt((liWidth - progressWidth) / (liWidth / 10) * 1000)
      setTimeout(() => {
        run()
      },
        restTime
      );
    } else {
      document.querySelector('#ul').children[liNum].children[0].classList.add('progress');
      // $('#ul').children().eq(liNum).children(0).addClass('progress')
      timer = setInterval(() => {
        run()
      }, 10000)
    }
  }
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
      <div className="play" id="play" onClick={onPlay}>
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

      <div className="open" id="open" onClick={onOpen}>
        <img src="./assets/image/arrow-right.png" alt="" />
      </div>
      <div className="shrink" id="shrink" onClick={onShrink}>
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
