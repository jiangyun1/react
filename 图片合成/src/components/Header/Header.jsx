import { DeleteOutlined, UndoOutlined, RedoOutlined } from '@ant-design/icons';
import { Button, Space } from 'antd';
import { EventEmitter, Events } from '../../utils/EventBus';
import './Header.css';
import { useEffect, useRef, useState } from 'react';
import { global as eventBus } from '../../utils/js/lib/EventBus';

const Header = () => {
  const [file, setFile] = useState([]);
  useEffect(() => {
    EventEmitter.addListener(Events.newIMAGE, (payload) => {
      setFile(payload.file)
      console.log(payload);
    })})
  const handeClick = () => {
    EventEmitter.emit(Events.CLEAR);
  };
  const imgClick = () => {
    EventEmitter.emit(Events.ClOSE, {
      show: 0
    });
    eventBus.emit('import:file',file );
  }
  return (
    <header className="header">
      <a href="/" style={{ color: '#000', fontWeight: 'bold' }}>
        产品名称
      </a>
      <div>
        <Space size="large">
          <Button icon={<UndoOutlined />} onClick={imgClick}>图片处理</Button>
          <Button icon={<UndoOutlined />}>撤销</Button>
          <Button icon={<RedoOutlined />}>重做</Button>
          <Button icon={<DeleteOutlined />} onClick={handeClick} type="primary" danger>
            清空
          </Button>
        </Space>
      </div>

      <div />
    </header>
  );
};

export default Header;
