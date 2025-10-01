import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearError, clearSocietyMembers, getSocieties, getSocietyMembers } from "../../Actions/societyactions";
import Loader from "../Loader/Loader";
import { Modal, Form, Input, Upload, Button, Select, message as antdMessage, Card } from "antd";
import { UploadOutlined, TeamOutlined, GlobalOutlined, RocketOutlined } from "@ant-design/icons";
import SocietyCard from "../Societies/Societycard";
import { RegisterSocietyRequest } from "../../Actions/RegisterSocietyAction";
import { useLocation } from "react-router-dom";
import MetaData from "./MetaData";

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
  return () => {
    // Clear society members when component unmounts
    dispatch(clearSocietyMembers());
  };
}, [dispatch]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage(null);
        setShowMainContent(true);
      }, 5000);

      return () => clearTimeout(timer);
    } else {
      setShowMainContent(true);
    }
  }, [message]);

  useEffect(() => {
    if (error) {
      dispatch(clearError());
    }
  
    dispatch(getSocieties(user?.university));
  }, [dispatch, user?.university, error]);
    console.log("User University is ", user?.university);
  useEffect(() => {
  if (societies.length > 0) {
    // Fetch leads for each society sequentially instead of all at once
    const fetchLeadsSequentially = async () => {
      for (const society of societies) {
        await dispatch(getSocietyMembers(society._id, "lead"));
      }
    };
    fetchLeadsSequentially();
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
    return false;
  };

  return (
    <>
    <MetaData title={"Explore Societies - Campus Link"} />
      {message && (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-4">
          <div className="bg-white border border-blue-200 text-gray-800 px-8 py-6 rounded-xl shadow-lg max-w-xl text-center animate-fade-in-up">
            <div className="flex flex-col items-center">
              <svg className="w-14 h-14 text-blue-500 mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2l4 -4m6 2a9 9 0 11-18 0a9 9 0 0118 0z" />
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
              className="fixed top-6 right-6 bg-blue-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-blue-700 transition-all z-10 flex items-center gap-2"
              onClick={() => setOpen(true)}
            >
              <RocketOutlined />
              Request New Society
            </button>

            <div className="mt-10">
              {(() => {
                const universitySocieties = societies.filter(s => s.university === user?.university);
                const globalSocieties = societies.filter(s => !s.university);
                if (societies.length === 0) {
                  return (
              <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                  <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl w-full border border-gray-100">
                    <div className="flex justify-center mb-6">
                      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                        <TeamOutlined className="text-3xl text-blue-600" />
                      </div>
                    </div>
                    
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                      No Societies Found at Your University
                    </h2>
                    
                    <p className="text-gray-600 mb-6 text-lg">
                      It looks like there are no societies currently active at {user?.university || "your university"}. 
                      This is your opportunity to be a pioneer and start something amazing!
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <GlobalOutlined className="text-blue-600 text-2xl mb-3" />
                        <h3 className="font-semibold text-blue-800 mb-2">Invite Friends</h3>
                        <p className="text-blue-600 text-sm">Invite your friends to join and help build your new society together!</p>
                      </div>
                      
                      <div className="bg-green-50 p-4 rounded-lg">
                        <RocketOutlined className="text-green-600 text-2xl mb-3" />
                        <h3 className="font-semibold text-green-800 mb-2">Start Your Own</h3>
                        <p className="text-green-600 text-sm">Be the change and create the first society at your campus</p>
                      </div>
                    </div>

                    <button
                      onClick={() => setOpen(true)}
                      className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-600 transition-all shadow-md"
                    >
                      Launch Your Society Journey
                    </button>
                  </div>
                </div>
                  );
                }
                if (universitySocieties.length === 0 && globalSocieties.length > 0) {
                  // Show message for 3 seconds, then show global societies
                  if (!window.__showGlobalSocieties) {
                    window.__showGlobalSocieties = true;
                    setTimeout(() => {
                      window.__showGlobalSocieties = false;
                      document.getElementById('globalSocietiesMsg')?.remove();
                      document.getElementById('globalSocietiesList')?.classList.remove('hidden');
                    }, 3000);
                    return (
                      <div id="globalSocietiesMsg" className="flex flex-col items-center justify-center py-16 px-4 text-center">
                        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl w-full border border-gray-100">
                          <div className="flex justify-center mb-6">
                            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                              <TeamOutlined className="text-3xl text-blue-600" />
                            </div>
                          </div>
                          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Societies Found at Your University</h2>
                          <p className="text-gray-600 mb-6 text-lg">
                            It looks like there are no societies currently active at {user?.university || "your university"}. 
                            This is your opportunity to be a pioneer and start something amazing!
                          </p>
                          <div className="grid md:grid-cols-2 gap-6 mb-8">
                            <div className="bg-green-50 p-4 rounded-lg">
                              <RocketOutlined className="text-green-600 text-2xl mb-3" />
                              <h3 className="font-semibold text-green-800 mb-2">Start Your Own</h3>
                              <p className="text-green-600 text-sm">Be the change and create the first society at your campus</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div id="globalSocietiesList" className="hidden">
                      {globalSocieties.map((society) => {
                        const leads = leadsBySociety[society._id] || [];
                        return (
                          <SocietyCard
                            key={society._id}
                            society={society}
                            fetchedLeads={leads}
                          />
                        );
                      })}
                    </div>
                  );
                }
                // Default: show all societies (university + global)
                return (
                  <>
                    {societies.map((society) => {
                      const leads = leadsBySociety[society._id] || [];
                      return (
                        <SocietyCard
                          key={society._id}
                          society={society}
                          fetchedLeads={leads}
                        />
                      );
                    })}
                  </>
                );
              })()}
            </div>
          </div>
        )
      )}

      {/* Request Society Modal */}
      <Modal
        title={
          <div className="text-center">
            <h2 className="text-xl font-bold text-blue-700">Create New Society</h2>
            <p className="text-gray-600 text-sm">Start your campus community journey</p>
          </div>
        }
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        centered
        width={600}
        className="modern-modal"
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit} initialValues={{ societybanner: [], presidentialProof: [] }} className="px-1" >
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <Form.Item name="societyName" label="Society Name" rules={[{ required: true }]}>
              <Input placeholder="Enter society name" size="large" />
            </Form.Item>

            <Form.Item name="category" label="Category" rules={[{ required: true }]}>
              <Select
                placeholder="Select category"
                size="large"
                options={[
                  { value: "Tech", label: "Technology" },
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
          </div>

          <Form.Item name="description" label="Description" rules={[{ required: true }]}>
            <Input.TextArea placeholder="Describe your society's mission and activities" rows={3} />
          </Form.Item>

          <Form.Item name="contactEmail" label="Contact Email" rules={[{ required: true, type: 'email' }]}>
            <Input placeholder="society@university.edu" size="large" />
          </Form.Item>

          <div className="grid md:grid-cols-2 gap-4 mb-4">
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
                <div>
                  <UploadOutlined />
                  <div className="mt-2">Upload Banner</div>
                </div>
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
                listType="picture-card"
                beforeUpload={(file) => handleUpload(file, setFileListCard)}
                onRemove={() => setFileListCard([])}
                fileList={fileListCard}
                accept="image/*"
              >
                <div>
                  <UploadOutlined />
                  <div className="mt-2">Upload Proof</div>
                </div>
              </Upload>
            </Form.Item>
          </div>

          <Form.Item>
            <Button type="primary" htmlType="submit" size="large" className="w-full bg-blue-600 hover:bg-blue-700 h-12">
              Submit Request
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      {/* Success Modal */}
      <Modal
        open={showSuccessModal}
        onCancel={() => setShowSuccessModal(false)}
        footer={[
          <Button key="ok" type="primary" onClick={() => setShowSuccessModal(false)} className="bg-blue-600">
            Got It
          </Button>
        ]}
        centered
        className="success-modal"
      >
        <div className="text-center p-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Request Submitted Successfully!</h3>
          <p className="text-gray-600">
            Thank you for your interest in starting a society. Our team will review your application 
            and contact you at the provided email address within 3-5 business days.
          </p>
        </div>
      </Modal>

      <style>{`
        .modern-modal .ant-modal-header {
          border-bottom: 2px solid #e2e8f0;
          padding: 20px 24px;
        }
        
        .modern-modal .ant-modal-body {
          padding: 24px;
        }
        
        .success-modal .ant-modal-body {
          padding: 0;
        }
      `}</style>
    </>
  );
};

export default LandingPage;