import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createPost } from "../../Actions/PostActions";
import { Button, Input, Upload, Card, message, Space, Divider } from "antd";
import { Modal } from "antd";
import { UploadOutlined, PictureOutlined, FileTextOutlined, SendOutlined } from "@ant-design/icons";

const { TextArea } = Input;

const PostCreateForm = ({ societyId }) => {
  const [videoModalVisible, setVideoModalVisible] = useState(false);
  const dispatch = useDispatch();
  const [content, setContent] = useState("");
  const [pictures, setPictures] = useState([]);
  const [threads, setThreads] = useState([]);
  const { loading } = useSelector((state) => state.Post || {});

  const handleUpload = (fileList, type) => {
    // File size restriction: 5MB
    const maxSize = 5 * 1024 * 1024;
    let validFiles = [];
    for (let file of fileList) {
      // Block video uploads
      if (file.type && file.type.startsWith('video/')) {
        setVideoModalVisible(true);
        continue;
      }
      if (file.size > maxSize) {
        message.error('File size must be less than 5MB');
        continue;
      }
      validFiles.push(file);
    }
    if (type === "pictures") setPictures(validFiles);
    if (type === "threads") setThreads(validFiles);
  };

  const handleRemove = (file, type) => {
    if (type === "pictures") {
      setPictures(pictures.filter(item => item.uid !== file.uid));
    }
    if (type === "threads") {
      setThreads(threads.filter(item => item.uid !== file.uid));
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim() && pictures.length === 0 && threads.length === 0) {
      message.warning("Please add some content, image, or file to post.");
      return;
    }
    const formData = new FormData();
    formData.append("societyId", societyId);
    formData.append("content", content);
    pictures.forEach((file) => formData.append("pictures", file.originFileObj));
    threads.forEach((file) => formData.append("threads", file.originFileObj));
    dispatch(createPost(formData));
    setContent("");
    setPictures([]);
    setThreads([]);
  };

  return (
    <>
      <Card 
        className="mb-6 shadow-sm border-0 bg-white rounded-xl"
        bodyStyle={{ padding: '16px' }}
      >
        <h3 className="font-semibold text-lg mb-4 text-gray-800">Create a Post</h3>
        <form onSubmit={handleSubmit}>
          <TextArea
            rows={3}
            placeholder="Share something with your society..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="mb-3 border-gray-300 hover:border-blue-400 focus:border-blue-400 rounded-lg"
            style={{ resize: 'none' }}
          />
          {/* Upload Previews */}
          <div className="mb-3">
            <div className="flex flex-wrap gap-2 mb-2">
              {pictures.map((file) => (
                <div key={file.uid} className="relative">
                  <img 
                    src={file.thumbUrl || URL.createObjectURL(file.originFileObj)} 
                    alt="preview" 
                    className="w-16 h-16 object-cover rounded-lg border"
                  />
                  <Button
                    type="text"
                    danger
                    size="small"
                    className="absolute -top-2 -right-2 bg-white rounded-full p-0 w-6 h-6 min-w-0 shadow"
                    onClick={() => handleRemove(file, "pictures")}
                  >
                    ×
                  </Button>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {threads.map((file) => (
                <div key={file.uid} className="relative">
                  <div className="w-16 h-16 bg-gray-100 border rounded-lg flex items-center justify-center">
                    <FileTextOutlined className="text-2xl text-gray-400" />
                  </div>
                  <Button
                    type="text"
                    danger
                    size="small"
                    className="absolute -top-2 -right-2 bg-white rounded-full p-0 w-6 h-6 min-w-0 shadow"
                    onClick={() => handleRemove(file, "threads")}
                  >
                    ×
                  </Button>
                </div>
              ))}
            </div>
          </div>
          <Divider className="my-3" />
          <div className="flex justify-between items-center">
            <Space>
              <Upload
                multiple
                fileList={pictures}
                beforeUpload={() => false}
                onChange={({ fileList }) => handleUpload(fileList, "pictures")}
                showUploadList={false}
                accept="image/*"
              >
                <Button 
                  icon={<PictureOutlined />} 
                  type="text" 
                  className="text-blue-500 hover:text-blue-600 hover:bg-blue-50"
                >
                  Photo
                </Button>
              </Upload>
              <Upload
                multiple
                fileList={threads}
                beforeUpload={() => false}
                onChange={({ fileList }) => handleUpload(fileList, "threads")}
                showUploadList={false}
                accept=".pdf,.doc,.docx,.txt"
              >
                <Button 
                  icon={<FileTextOutlined />} 
                  type="text" 
                  className="text-green-500 hover:text-green-600 hover:bg-green-50"
                >
                  File
                </Button>
              </Upload>
            </Space>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              icon={<SendOutlined />}
              className="rounded-lg px-6 font-medium"
              disabled={!content.trim() && pictures.length === 0 && threads.length === 0}
            >
              Post
            </Button>
          </div>
        </form>
      </Card>
      <Modal
        open={videoModalVisible}
        onCancel={() => setVideoModalVisible(false)}
        footer={null}
        centered
      >
        <div className="text-center p-6">
          <h3 className="text-lg font-semibold mb-2">Video Upload Coming Soon</h3>
          <p className="text-gray-600">This feature will be available in a future update. Please upload images or documents only.</p>
          <Button type="primary" onClick={() => setVideoModalVisible(false)} className="mt-4">OK</Button>
        </div>
      </Modal>
    </>
  );
};

export default PostCreateForm;