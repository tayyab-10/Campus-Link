import React from 'react';
import { Button, Typography } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';

const { Text } = Typography;

const FilePreview = ({ file, onRemove }) => {
  const getFileIcon = () => {
    const ext = file.name.split('.').pop().toLowerCase();
    const icons = {
      pdf: '📄', doc: '📝', docx: '📝',
      jpg: '🖼️', jpeg: '🖼️', png: '🖼️', gif: '🖼️',
      mp4: '🎬', mov: '🎬', avi: '🎬',
      mp3: '🎵', wav: '🎵', m4a: '🎵',
      zip: '🗄️', rar: '🗄️',
      default: '📎'
    };
    return icons[ext] || icons.default;
  };

  return (
    <div className="flex items-center bg-gray-100 rounded-lg p-2">
      <span className="mr-2 text-lg">{getFileIcon()}</span>
      <div className="flex-1 min-w-0">
        <Text ellipsis className="text-sm block">
          {file.name}
        </Text>
        <Text type="secondary" className="text-xs">
          {(file.size / 1024).toFixed(1)} KB
        </Text>
      </div>
      {onRemove && (
        <Button 
          type="text" 
          size="small" 
          icon={<DeleteOutlined />} 
          onClick={() => onRemove(file)}
        />
      )}
    </div>
  );
};

export default FilePreview;