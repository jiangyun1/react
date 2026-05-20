import { useEffect, useState } from 'react';
import classanmes from 'classnames';
import { useLatest } from 'ahooks';

import { EventEmitter, Events } from '../../../../utils/EventBus';
import dataAll from '../../../../datas/dataAll';
import TabItem from '../TabItem';
import ImageList from '../TabItem/ImageList';

import './ImagePannel.css';

function Tabs(props) {
  const { tabs, disabled, defaultActiveKey } = props;
  const [activeKey, setActiveKey] = useState(defaultActiveKey);

  return (
    <div className="tabs">
      <div className="tabs-list">
        {tabs.map((tab) => (
          <div
            key={tab.value}
            className={classanmes('tabs-list-item', {
              'tabs-list-active': activeKey === tab.value,
            })}
            onClick={() => {
              if (!disabled) {
                setActiveKey(tab.value);
              }
            }}
          >
            {tab.label}
          </div>
        ))}
      </div>

      <div className="tabs-pannel">
        {tabs.map((tab) => (
          <div
            className="tabs-pannel-item"
            key={tab.value}
            style={{
              display: activeKey === tab.value ? 'block' : 'none',
            }}
          >
            {tab.children}
          </div>
        ))}
      </div>
    </div>
  );
}

function ImagePannel() {
  const [uploadedImg, setUploadImg] = useState([]);
  const uploadedImgRef = useLatest(uploadedImg);
  const [heightData, set] = useState()
  const handleClick = (item, index) => {
    EventEmitter.emit(Events.ADD_IMAGES, {
      image: item,
      draggable: true,
      index,
    });
  };

  useEffect(() => {
    EventEmitter.addListener(Events.UPLOAD_IMAGE, (payload) => {
      const { src } = payload;
      setUploadImg([...uploadedImgRef.current, src]);
    });
  }, []);

  return (
    <section className="image-pannel">
      <div style={{ height: 530 }}>
        <Tabs
          defaultActiveKey={dataAll[0].name}
          tabs={dataAll.map((item, index) => {
            return {
              label: item.name,
              value: item.name,
              children: (
                <TabItem
                  item={item}
                  onImageClick={(item) => handleClick(item, index + 1)}
                />
              ),
            };
          })}
        />
      </div>

      <div style={{ height: heightData, background: '#eee' }}></div>

      <div
        style={{
          height: `calc(100vh - 60px - 530px - 10px)`,
        }}
      >
        <Tabs
          defaultActiveKey="key-6"
          disabled
          tabs={[
            {
              label: '类别6',
              value: 'key-6',
              children: (
                <ImageList
                  style={{}}
                  onImageClick={(item) => handleClick(item, 2)}
                  images={uploadedImg}
                // images={dataAll[0].groups[0].images}
                />
              ),
            },
          ]}
        />
      </div>
    </section>
  );
}

export default ImagePannel;
