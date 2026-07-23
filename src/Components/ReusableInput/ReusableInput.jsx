import React, { useState } from "react";
import { Input, Select, DatePicker, Radio, Upload, Form, message } from "antd";
import {
  EyeInvisibleOutlined,
  EyeOutlined,
  UploadOutlined,
} from "@ant-design/icons";

const { Option } = Select;

const ReusableInput = ({ input, errors }) => {
  const {
    type,
    name,
    placeholder,
    value,
    options,
    required,
    multiFiles,
    initialValue,
  } = input;
  const [fileList, setFileList] = useState([]); // State to store uploaded files

  // Validate and preview files
  const beforeUpload = (file) => {
    const isLt2M = file.size / 1024 / 1024 < 2; // Check if file is smaller than 2MB
    if (!isLt2M) {
      message.error("File must be smaller than 2MB!");
      return Upload.LIST_IGNORE;
    }
    return true;
  };

  const handleChange = (info) => {
    if (multiFiles) {
      // Handle multiple file uploads
      setFileList([...info.fileList]);
    } else {
      // Handle single file uploads
      if (info.file.status === "done" || info.file.status === "uploading") {
        const reader = new FileReader();
        reader.onload = () => {
          setFileList([{ url: reader.result }]); // Store the file preview
        };
        reader.readAsDataURL(info.file.originFileObj);
      }
    }
  };

  const renderInput = () => {
    if (type === "text" || type === "email" || type === "number") {
      return <Input type={type} placeholder={placeholder} />;
    } else if (type === "password") {
      return (
        <Input.Password
          iconRender={(visible) =>
            visible ? <EyeOutlined /> : <EyeInvisibleOutlined />
          }
          placeholder={placeholder}
        />
      );
    } else if (type === "select") {
      return (
        <Select placeholder={placeholder}>
          {options?.map((option) => (
            <Option key={option.value} value={option.value}>
              {option.name}
            </Option>
          ))}
        </Select>
      );
    } else if (type === "date") {
      return <DatePicker placeholder={placeholder} />;
    } else if (type === "radio") {
      return (
        <Radio.Group>
          {options?.map((option) => (
            <Radio key={option.value} value={option.value}>
              {option.name}
            </Radio>
          ))}
        </Radio.Group>
      );
    } else if (type === "upload") {
      return (
        <Upload
          name={name}
          listType={multiFiles ? "text" : "picture-card"}
          fileList={fileList}
          onChange={handleChange}
          beforeUpload={beforeUpload}
          multiple={multiFiles}
          showUploadList
        >
          {multiFiles ? (
            <div>
              <UploadOutlined />
              <div style={{ marginTop: 8 }}>Upload Files</div>
            </div>
          ) : fileList.length > 0 ? (
            <img
              src={fileList[0]?.url}
              alt="uploaded"
              style={{ width: "100%", borderRadius: "8px" }}
            />
          ) : (
            <div>
              <UploadOutlined />
              <div style={{ marginTop: 8 }}>Upload Image</div>
            </div>
          )}
        </Upload>
      );
    }
    return null;
  };

  return (
    <Form.Item
      label={placeholder}
      name={name}
      rules={[{ required, message: `${placeholder} is required!` }]}
      validateStatus={errors[name] ? "error" : ""}
      help={errors[name]?.message}
      initialValue={initialValue}
    >
      {renderInput()}
    </Form.Item>
  );
};

export default ReusableInput;
