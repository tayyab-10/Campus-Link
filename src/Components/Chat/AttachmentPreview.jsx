import React from "react";
import { Tag, Button } from "antd";
import { CloseOutlined } from "@ant-design/icons";

const AttachmentPreview = ({ attachments, removeAttachment }) => {
  const getFileIcon = (fileName) => {
    const extension = fileName.split(".").pop().toLowerCase();
    const icons = {
      pdf: "📄",
      doc: "📝",
      docx: "📝",
      jpg: "🖼️",
      png: "🖼️",
      gif: "🖼️",
      mp4: "🎬",
      mov: "🎬",
      default: "📎",
    };
    return icons[extension] || icons.default;
  };

  return (
    <div className="flex flex-wrap gap-2 mb-2">
      {attachments.map((file) => (
        <Tag
          key={file.uid}
          closable
          onClose={() => removeAttachment(file)}
          closeIcon={<CloseOutlined className="text-xs" />}
          className="flex items-center pl-2 pr-1 py-1 border rounded-lg"
        >
          <span className="mr-1">{getFileIcon(file.name)}</span>
          <span className="text-xs max-w-[120px] truncate">{file.name}</span>
        </Tag>
      ))}
    </div>
  );
};

export default AttachmentPreview;