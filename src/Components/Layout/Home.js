import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearError, getSocieties, getSocietyMembers } from "../../Actions/societyactions";
import Loader from "../Loader/Loader";
import { Modal, Form, Input, Upload, Button, Select, message as antdMessage } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import SocietyCard from "../Societies/Societycard";
import { RegisterSocietyRequest } from "../../Actions/RegisterSocietyAction";
import { fetchFormBySocietyId } from "../../Actions/formActions";
import { useLocale } from "antd/es/locale";
import { useLocation } from "react-router-dom";

const LandingPage = () => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [fileListBanner, setFileListBanner] = useState([]);
  const [fileListCard, setFileListCard] = useState([]);
  const location = useLocation();

  const [message, setMessage] = useState(location?.state?.message || null);
  const [showMainContent, setShowMainContent] = useState(false);

  const { user } = useSelector((state) => state.User);
  const { loading, error, societies = [] } = useSelector((state) => state.GetSocieties);
  const { filteredMembers: allLeads } = useSelector((state) => state.GetSocietyMembers);

  useEffect(() => {
  if (message) {
    const timer = setTimeout(() => {
      setMessage(null);
      setShowMainContent(true);
    }, 5000);

    return () => clearTimeout(timer);
  } else {
    setShowMainContent(true); // If no message, render immediately
  }
}, [message]);


  useEffect(() => {
    if (error) {
      // message.error(error);
      dispatch(clearError());
    }
    dispatch(getSocieties(user?.university));
  }, [dispatch, user?.university, error]);

  useEffect(() => {
    if (societies.length > 0) {
      societies.forEach((society) => {
        dispatch(getSocietyMembers(society._id, "lead"));
      });
    }
  }, [dispatch, societies]);

  const leadsBySociety = React.useMemo(() => {
    const groupedLeads = {};
    allLeads.forEach((lead) => {
      if (!groupedLeads[lead.societyId]) {
        groupedLeads[lead.societyId] = [];
      }
      groupedLeads[lead.societyId].push(lead);
    });
    return groupedLeads;
  }, [allLeads]);

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const handleSubmit = (values) => {
    const formData = new FormData();
    formData.append('societyName', values.societyName);
    formData.append('category', values.category);
    formData.append('description', values.description);
    formData.append('contactEmail', values.contactEmail);
    // Append files if they exist
    if (values.societybanner?.[0]?.originFileObj) {
      formData.append('societybanner', values.societybanner[0].originFileObj);
    }
    if (values.presidentialProof?.[0]?.originFileObj) {
      formData.append('presidentialProof', values.presidentialProof[0].originFileObj);
    }

    dispatch(RegisterSocietyRequest(formData));
    setOpen(false);
    form.resetFields();
    setFileListBanner([]);
    setFileListCard([]);
    setShowSuccessModal(true);
  };
      <Modal
        title="Request Submitted"
        open={showSuccessModal}
        onCancel={() => setShowSuccessModal(false)}
        footer={[
          <Button key="ok" type="primary" onClick={() => setShowSuccessModal(false)}>
            OK
          </Button>
        ]}
        centered
      >
        <div className="text-center p-4">
          <h3 className="text-lg font-semibold mb-2">Thank you for your request!</h3>
          <p>Our team will contact you through your provided email address soon.</p>
        </div>
      </Modal>

  // Custom upload handler for Ant Design Upload component with 1MB size restriction
  const handleUpload = (file, setFileList) => {
    if (file.size > 1 * 1024 * 1024) {
      antdMessage.error('File size must be less than 1MB');
      return Upload.LIST_IGNORE;
    }
    setFileList([{
      uid: file.uid,
      name: file.name,
      status: 'done',
      originFileObj: file,
    }]);
    return false; // Prevent default upload
  };

  return (
    <>
  <>
    {message && (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-4">
    <div className="bg-white border border-blue-200 text-gray-800 px-8 py-6 rounded-xl shadow-lg max-w-xl text-center animate-fade-in-up">
      <div className="flex flex-col items-center">
        <svg
          className="w-14 h-14 text-blue-500 mb-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2l4 -4m6 2a9 9 0 11-18 0a9 9 0 0118 0z"
          />
        </svg>
        <h2 className="text-2xl font-bold mb-2">Welcome to CampusLink!</h2>
        <p className="text-sm text-gray-600">{message}</p>
      </div>
    </div>
  </div>
    )}

    {!message && showMainContent && (
      loading ? (
        <Loader />
      ) : (
        <div className="min-h-screen bg-gray-50 p-6 md:p-12 lg:p-20">
          <button
            className="fixed top-6 right-6 bg-blue-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-blue-700 transition-all"
            onClick={() => setOpen(true)}
          >
            Request for a Society
          </button>

          <div className="mt-10">
            {societies.length > 0 ? (
              societies.map((society) => {
                const leads = leadsBySociety[society._id] || [];
                return (
                  <SocietyCard
                    key={society._id}
                    society={society}
                    fetchedLeads={leads}
                  />
                );
              })
            ) : (
              <p className="text-gray-500 text-center mt-10">No societies available.</p>
            )}
          </div>
        </div>
      )
    )}
  </>
);

      <Modal
        title="Request a Society"
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        centered
        className="custom-modal"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{ societybanner: [], presidentialProof: [] }}
        >
          {/* Text Input Fields */}
          <Form.Item name="societyName" label="Society Name" rules={[{ required: true }]}> 
            <Input placeholder="Enter society name" />
          </Form.Item>

          <Form.Item name="category" label="Category" rules={[{ required: true }]}> 
            <Select
              placeholder="Select category"
              options={[
                { value: "Tech", label: "Tech" },
                { value: "Sports", label: "Sports" },
                { value: "Cultural", label: "Cultural" },
                { value: "Social Welfare", label: "Social Welfare" },
                { value: "Media", label: "Media" },
                { value: "Art", label: "Art" },
                { value: "Debates", label: "Debates" },
                { value: "Entrepreneurship", label: "Entrepreneurship" },
                { value: "Gaming", label: "Gaming" },
                { value: "Music", label: "Music" },
                { value: "Literature", label: "Literature" },
              ]}
            />
          </Form.Item>

          <Form.Item name="description" label="Description" rules={[{ required: true }]}> 
            <Input.TextArea placeholder="Enter description" rows={3} />
          </Form.Item>

          <Form.Item name="contactEmail" label="Contact Email" rules={[{ required: true, type: 'email' }]}> 
            <Input placeholder="Enter contact email" />
          </Form.Item>

          {/* File Uploads */}
          <Form.Item
            name="societybanner"
            label="Society Banner"
            valuePropName="fileList"
            getValueFromEvent={(e) => e.fileList}
            rules={[{ required: true, message: "Please upload a society banner" }]}
          >
            <Upload
              listType="picture"
              beforeUpload={(file) => handleUpload(file, setFileListBanner)}
              onRemove={() => setFileListBanner([])}
              fileList={fileListBanner}
              accept="image/*"
            >
              <Button icon={<UploadOutlined />}>Upload Banner (Max 5MB)</Button>
            </Upload>
          </Form.Item>

          <Form.Item
            name="presidentialProof"
            label="Presidential Proof (Any)"
            valuePropName="fileList"
            getValueFromEvent={(e) => e.fileList}
            rules={[{ required: true, message: "Please upload a university ID card" }]}
          >
            <Upload
              listType="picture"
              beforeUpload={(file) => handleUpload(file, setFileListCard)}
              onRemove={() => setFileListCard([])}
              fileList={fileListCard}
              accept="image/*"
            >
              <Button icon={<UploadOutlined />}>Upload ID Card (Max 5MB)</Button>
            </Upload>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" className="w-full">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <style>{`
        .custom-modal .ant-modal-title {
          text-align: center;
          width: 100%;
        }
      `}</style>
    </>
  );
};

export default LandingPage;