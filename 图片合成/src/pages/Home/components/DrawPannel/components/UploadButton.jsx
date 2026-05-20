import { UploadOutlined } from '@ant-design/icons';
import { Button, message, Upload } from 'antd';
import { base64ToBlob } from '../../../../../utils/BlobUtil';
import { EventEmitter, Events } from '../../../../../utils/EventBus';

const UploadButton = () => {
  const customRequest = (option) => {
    const formData = new FormData();
    formData.append('files[]', option.file);
    const reader = new FileReader();
    reader.readAsDataURL(option.file);
    reader.onloadend = function (e) {
      const b64data = e.target.result;
      const blob = base64ToBlob(b64data, option.file.type);
      const blobUrl = URL.createObjectURL(blob);

      EventEmitter.emit(Events.UPLOAD_IMAGE, { src: blobUrl });
      console.log(blobUrl);
      if (e && e.target && e.target.result) {
        option.onSuccess();
        message.success('操作成功');
      }
    };
  };

  return (
    <Upload
      accept=".bmp,.gif,.png,.jpeg,.jpg"
      customRequest={customRequest}
      showUploadList={false}
    >
      <Button icon={<UploadOutlined />} type="primary">
        上传素材
      </Button>
    </Upload>
  );
};
export default UploadButton;
