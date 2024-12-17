// AttachmentPreview.js
import React from "react";
import { Badge, Button } from "antd";

const AttachmentPreview = ({ attachments, removeAttachment }) => {
  return (
    <div style={{ marginTop: "8px" }}>
      {attachments.map((file) => (
        <Badge
          key={file.uid}
          count="x"
          onClick={() => removeAttachment(file)}
          style={{ cursor: "pointer" }}
        >
          <Button style={{ marginRight: "8px" }}>{file.name}</Button>
        </Badge>
      ))}
    </div>
  );
};

export default AttachmentPreview;
