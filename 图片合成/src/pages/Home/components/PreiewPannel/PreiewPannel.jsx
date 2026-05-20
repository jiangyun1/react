import { Button, Form, Input, Checkbox, Carousel, message } from 'antd';
import { useEffect, useRef, useState } from 'react';
// import { base64ToBlob } from '../../../../utils/BlobUtil';
import { EventEmitter, Events } from '../../../../utils/EventBus';
import { downloadURI } from '../../../../utils/Download';

import './PreiewPannel.css';
import ImgExportCard from '../../../../components/ImgExportCard'


function PreiewPannel() {
  const [form] = Form.useForm();
  const base64Ref = useRef();
  const [url, setUrl] = useState();

  const imagesRef = useRef({
    1: null,
    // 2: null,
    3: null,
    4: null,
    5: null,
  });

  useEffect(() => {
    EventEmitter.addListener(Events.ADD_IMAGES, (payload) => {
      const { index } = payload || {};
      if (index === 2) {
        // 类别2  加入到画布 不处理
        return;
      }
      message.success('已选择');
      imagesRef.current[index] = payload.image;
    });
    EventEmitter.addListener(Events.CALL_PREVIEW, (payload) => {
      setUrl(payload.src);
      base64Ref.current = payload.base64;
    });
    EventEmitter.addListener(Events.CLEAR, (payload) => {
      setUrl(undefined);
      base64Ref.current = null;
    });
  }, []);

  const onFinish = (values) => {
    const { agree, name, link } = values;
    const images = imagesRef.current;

    const unsetSort = [];

    console.log('images', images);
    Object.keys(images).forEach((key) => {
      if (images[key] === null) {
        unsetSort.push(key);
      }
    });

    if (unsetSort.length > 0) {
      message.warning(
        `以下类别的图片未选择：${unsetSort.join(',')}，请选择后保存`
      );
      return;
    }

    if (!name) {
      message.warning('请输入商品名称');
      return;
    }
    if (!agree) {
      message.warning('请先勾选');
      return;
    }

    const data = JSON.stringify(
      {
        name: name || '',
        link: link || '',
        images: [
          { name: '类别1', src: images[1] },
          { name: '类别3', src: images[3] },
          { name: '类别4', src: images[4] },
          { name: '类别5', src: images[5] },
        ],
        url: base64Ref.current || '',
      },
      undefined,
      4
    );
    const blob = new Blob([data], { type: 'text/json' });
    const url = URL.createObjectURL(blob);
    downloadURI(url, 'result.json');
  };

  const renderCarousel = () => {
    if (url) {
      return new Array(8)
        .fill(true)
        .map((_, index) => (
         
          <img
            src={url}
            key={index}
            width={300}
            height={300}
            style={{ objectFit: 'cover', margin: '0 auto' }}
          />
        ));
    }
    return null;
  };

  return (
    <div className="preview-pannel">
      
      <Form
        layout="vertical"
        form={form}
        initialValues={{ agree: true }}
        onFinish={onFinish}
      >
        <Form.Item label="商品名称" name="name" required>
          <Input placeholder="请输入" />
        </Form.Item>
        <Form.Item label="商品连接" name="link">
          <Input placeholder="请输入" />
        </Form.Item>

        <div
          className="preview-swiper"
          style={
            {
              // backgroundImage: `url('./image/background.png')`,
            }
          }
        >
           <ImgExportCard />
          <Carousel autoplay>{renderCarousel()}</Carousel>
        </div>

        <Form.Item style={{ marginTop: 24, textAlign: 'center' }}>
          {/* <Button type="primary" htmlType="submit">
            保存
          </Button> */}
        </Form.Item>

        <Form.Item
          name="agree"
          valuePropName="checked"
          wrapperCol={{ offset: 8, span: 16 }}
        >
          <Checkbox>同意使用该功能</Checkbox>
        </Form.Item>
      </Form>
    </div>
  );
}

export default PreiewPannel;
