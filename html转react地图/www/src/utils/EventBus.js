import EventEmitter3 from 'eventemitter3';

const EventEmitter = new EventEmitter3();

const Events = {
  // 增加图像
  ADD_IMAGES: 'ADD_IMAGES',
  // 上传图片
  UPLOAD_IMAGE: 'UPLOAD_IMAGE',
  // 点击了预览
  CALL_PREVIEW: 'CALL_PREVIEW',
  // 重做
  CLEAR: 'CLEAR'
};

export { EventEmitter, Events };
