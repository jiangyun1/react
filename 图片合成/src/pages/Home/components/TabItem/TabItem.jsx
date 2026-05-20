import { Select } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import ImageList from './ImageList';
import './TabItem.css';

function TabItem(props) {
  const { item, onImageClick } = props;
  const { groups } = item;
  const [value, setValue] = useState();

  const images = useMemo(
    () => groups.find((item) => item.name === value)?.images ?? [],
    [value]
  );

  useEffect(() => {
    setValue(groups?.[0]?.name);
  }, []);

  const onChange = (val) => {
    setValue(val);
  };

  return (
    <div className="tab-item">
      <Select
        value={value}
        options={groups.map((item) => ({
          label: item.name,
          value: item.name,
        }))}
        onChange={onChange}
        style={{ width: 'calc(100% - 40px)', height: 40 }}
      />

      <div className="tab-item-main">
        <ImageList images={images} onImageClick={onImageClick} />
      </div>
    </div>
  );
}

export default TabItem;
