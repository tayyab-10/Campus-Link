import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { 
  createForm, 
  DeleteFormById, 
  fetchFormById, 
  fetchFormBySocietyId, 
  updateFormById 
} from "../../Actions/formActions";
import { useNavigate } from "react-router-dom";
import Loader from "../Loader/Loader";
import { getUserSocieties } from "../../Actions/societyactions";
import { GetAllSocietyTeams } from "../../Actions/TeamActions";
import { getSelectedSociety } from "../../Utils/societyStorage";
import { FaTrash, FaEdit, FaPlus, FaCalendarAlt } from "react-icons/fa";
import { message, Modal } from "antd";

const InductionForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Form state
  const [formData, setFormData] = useState({
    societyType: "",
    societyName: "",
    universityName: "",
    description: "",
    societybanner: { url: "" },
    socialLinks: {},
    sessionOptions: [],
    fields: []
  });
  // Track form mode: 'create' or 'update'
  const [formMode, setFormMode] = useState('create');

  // Field editing state
  const [newField, setNewField] = useState({
    fieldName: "",
    fieldLabel: "",
    fieldType: "text",
    required: false,
    options: []
  });
  const [newSessionOption, setNewSessionOption] = useState("");
  const [editingFieldIndex, setEditingFieldIndex] = useState(null);
  const [editingSessionIndex, setEditingSessionIndex] = useState(null);
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [itemToDelete, setItemToDelete] = useState({ type: null, index: null });

  // Redux state
  const { form, loading } = useSelector((state) => state.GetForm || {});
  const { user } = useSelector((state) => state.User || {});
  const { societies = [] } = useSelector((state) => state.GetSocieties);
  const { totalteams : teams } = useSelector((state) => state.CreateTeams);
  const societyId = getSelectedSociety();

  useEffect(() => {
    if (societyId) {
      dispatch(fetchFormBySocietyId(societyId));
      dispatch(GetAllSocietyTeams(societyId));
    }
  }, [societyId, dispatch]);


  useEffect(() => {
    if (form && form._id) {
      const socialObj = {};
      form.socialLinks?.forEach((link) => {
        if (link.includes("facebook")) socialObj.facebook = link;
        if (link.includes("linkedin")) socialObj.linkedin = link;
        if (link.includes("instagram")) socialObj.instagram = link;
      });
      setFormData({
        societyType: form.societyType || "",
        societyName: form.societyName || "",
        universityName: form.universityName || "",
        description: form.description || "",
        societybanner: form.societybanner || { url: "" },
        socialLinks: socialObj,
        sessionOptions: form.sessionOptions || [],
        fields: form.fields || []
      });
      setFormMode('update');
    } else {
      setFormMode('create');
    }
  }, [form]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSocialLinksChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [name]: value }
    }));
  };

  const handleBannerChange = (e) => {
    setFormData(prev => ({
      ...prev,
      societybanner: { url: e.target.value }
    }));
  };

  const handleFieldChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewField({
      ...newField,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "fieldType" && value === "radio" ? { options: teams.map(team => team.name) } : {}),
    });
  };

  const handleAddField = () => {
    if (!newField.fieldName || !newField.fieldLabel) {
      message.error("Field Name and Label are required.");
      return;
    }

    if (editingFieldIndex !== null) {
      // Update existing field
      const updatedFields = [...formData.fields];
      updatedFields[editingFieldIndex] = newField;
      setFormData(prev => ({ ...prev, fields: updatedFields }));
      setEditingFieldIndex(null);
    } else {
      // Add new field
      setFormData(prev => ({ ...prev, fields: [...prev.fields, newField] }));
    }

    setNewField({ 
      fieldName: "", 
      fieldLabel: "", 
      fieldType: "text", 
      required: false, 
      options: [] 
    });
  };

  const handleEditField = (index) => {
    setNewField(formData.fields[index]);
    setEditingFieldIndex(index);
  };

  const handleAddSessionOption = () => {
    if (!newSessionOption.trim()) return;

    if (editingSessionIndex !== null) {
      // Update existing session
      const updatedSessions = [...formData.sessionOptions];
      updatedSessions[editingSessionIndex] = newSessionOption;
      setFormData(prev => ({ ...prev, sessionOptions: updatedSessions }));
      setEditingSessionIndex(null);
    } else {
      // Add new session
      setFormData(prev => ({
        ...prev,
        sessionOptions: [...prev.sessionOptions, newSessionOption]
      }));
    }

    setNewSessionOption("");
  };

  const handleEditSession = (index) => {
    setNewSessionOption(formData.sessionOptions[index]);
    setEditingSessionIndex(index);
  };

  const showDeleteConfirmation = (type, index) => {
    setItemToDelete({ type, index });
    setConfirmModalVisible(true);
  };

  const handleDeleteConfirmed = () => {
    if (itemToDelete.type === "field") {
      const updatedFields = [...formData.fields];
      updatedFields.splice(itemToDelete.index, 1);
      setFormData(prev => ({ ...prev, fields: updatedFields }));
    } else if (itemToDelete.type === "session") {
      const updatedSessions = [...formData.sessionOptions];
      updatedSessions.splice(itemToDelete.index, 1);
      setFormData(prev => ({ ...prev, sessionOptions: updatedSessions }));
    }
    setConfirmModalVisible(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { societyType, societyName, universityName, description } = formData;
    
    if (!societyType || !societyName || !universityName || !description) {
      message.error("All basic information fields are required.");
      return;
    }

    const socialLinksArray = Object.values(formData.socialLinks).filter(link => link);
    // Send all field properties as required by the backend model
    const mappedFields = formData.fields.map(({ fieldName, fieldLabel, fieldType, required, options }) => ({
      fieldName,
      fieldLabel,
      fieldType,
      required,
      options,
    }));
    const submissionData = {
      societyId,
      societyType,
      societyName,
      universityName,
      societybanner: formData.societybanner,
      socialLinks: socialLinksArray,
      description,
      fields: mappedFields,
      sessionOptions: formData.sessionOptions,
    };

    try {
      let response;
      if (formMode === 'update' && form?._id) {
        response = await dispatch(updateFormById(form._id, submissionData));
        message.success("Form updated successfully");
      } else {
        response = await dispatch(createForm(submissionData));
        message.success("Form created successfully");
        setFormMode('update');
      }
      if (response?.formId || response?._id) {
        dispatch(fetchFormById(response.formId || response._id));
        navigate(`/form/${response.formId || response._id}`);
      }
    } catch (error) {
      message.error("Failed to submit form");
    }
  };

  const handleDeleteForm = async (id) => {
    Modal.confirm({
      title: "Confirm Deletion",
      content: "Are you sure you want to delete this form? This action cannot be undone.",
      okText: "Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        await dispatch(DeleteFormById(id));
        message.success("Form deleted successfully");
        setFormData({
          societyType: "",
          societyName: "",
          universityName: "",
          description: "",
          societybanner: { url: "" },
          socialLinks: {},
          sessionOptions: [],
          fields: []
        });
        setFormMode('create');
      }
    });
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
              <h1 className="text-3xl font-bold">
                {form?._id ? "Edit Induction Form" : "Create Induction Form"}
              </h1>
              <p className="mt-2 opacity-90">
                Customize your society's induction form with dynamic fields and session options
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-8">
              {/* Society Information */}
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
                  Society Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Society Type
                    </label>
                    <input
                      type="text"
                      name="societyType"
                      value={formData.societyType}
                      onChange={handleChange}
                      placeholder="E.g., Technical, Cultural, Sports"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Society Name
                    </label>
                    <input
                      type="text"
                      name="societyName"
                      value={formData.societyName}
                      onChange={handleChange}
                      placeholder="Enter Society Name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      University Name
                    </label>
                    <input
                      type="text"
                      name="universityName"
                      value={formData.universityName}
                      onChange={handleChange}
                      placeholder="Enter University Name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Society Banner URL
                    </label>
                    <input
                      type="text"
                      value={formData.societybanner.url}
                      onChange={handleBannerChange}
                      placeholder="Enter Banner Image URL"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe your society's purpose and activities"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows="4"
                  />
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
                  Social Links
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Facebook
                    </label>
                    <input
                      type="url"
                      name="facebook"
                      value={formData.socialLinks.facebook || ""}
                      onChange={handleSocialLinksChange}
                      placeholder="https://facebook.com/yourpage"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      LinkedIn
                    </label>
                    <input
                      type="url"
                      name="linkedin"
                      value={formData.socialLinks.linkedin || ""}
                      onChange={handleSocialLinksChange}
                      placeholder="https://linkedin.com/yourpage"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Instagram
                    </label>
                    <input
                      type="url"
                      name="instagram"
                      value={formData.socialLinks.instagram || ""}
                      onChange={handleSocialLinksChange}
                      placeholder="https://instagram.com/yourpage"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Session Options */}
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
                  Session Options
                </h2>
                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <input
                      type="text"
                      value={newSessionOption}
                      onChange={(e) => setNewSessionOption(e.target.value)}
                      placeholder="E.g., 2022, 2023, 2024, 2025"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAddSessionOption}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition flex items-center gap-2"
                  >
                    {editingSessionIndex !== null ? <FaEdit /> : <FaPlus />}
                    {editingSessionIndex !== null ? "Update" : "Add"}
                  </button>
                </div>
                
                {formData.sessionOptions.length > 0 && (
                  <div className="border rounded-lg overflow-hidden">
                    <ul className="divide-y divide-gray-200">
                      {formData.sessionOptions.map((option, index) => (
                        <li key={index} className="p-3 hover:bg-gray-50 flex justify-between items-center">
                          <div className="flex items-center gap-3">
                            <FaCalendarAlt className="text-blue-500" />
                            <span>{option}</span>
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditSession(index)}
                              className="text-blue-600 hover:text-blue-800 p-1 rounded-full hover:bg-blue-50"
                            >
                              <FaEdit />
                            </button>
                            <button
                              type="button"
                              onClick={() => showDeleteConfirmation("session", index)}
                              className="text-red-600 hover:text-red-800 p-1 rounded-full hover:bg-red-50"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Dynamic Fields */}
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
                  Custom Form Fields
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Field Name (internal use)
                    </label>
                    <input
                      type="text"
                      name="fieldName"
                      value={newField.fieldName}
                      onChange={handleFieldChange}
                      placeholder="E.g., preferredTeam, phoneNumber"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Field Label (display text)
                    </label>
                    <input
                      type="text"
                      name="fieldLabel"
                      value={newField.fieldLabel}
                      onChange={handleFieldChange}
                      placeholder="E.g., Preferred Team, Phone Number"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Field Type
                    </label>
                    <select
                      name="fieldType"
                      value={newField.fieldType}
                      onChange={handleFieldChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="text">Text</option>
                      <option value="email">Email</option>
                      <option value="radio">Radio (Team Selection)</option>
                      <option value="checkbox">Checkbox</option>
                      <option value="textarea">Text Area</option>
                      <option value="number">Number</option>
                    </select>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="required"
                      checked={newField.required}
                      onChange={handleFieldChange}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label className="ml-2 block text-sm text-gray-700">
                      Required Field
                    </label>
                  </div>
                </div>
                
                <button
                  type="button"
                  onClick={handleAddField}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition flex items-center gap-2"
                >
                  {editingFieldIndex !== null ? <FaEdit /> : <FaPlus />}
                  {editingFieldIndex !== null ? "Update Field" : "Add Field"}
                </button>
                
                {formData.fields.length > 0 && (
  <div>
    {/* Desktop Table (hidden on mobile) */}
    <div className="hidden md:block border rounded-lg overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Label</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Required</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {formData.fields.map((field, index) => (
            <tr key={index}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                {field.fieldLabel}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {field.fieldName}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {field.fieldType}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  field.required ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {field.required ? "Yes" : "No"}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleEditField(index)}
                    className="text-blue-600 hover:text-blue-800 p-1 rounded-full hover:bg-blue-50"
                    aria-label={`Edit ${field.fieldLabel}`}
                  >
                    <FaEdit />
                  </button>
                  <button
                    type="button"
                    onClick={() => showDeleteConfirmation("field", index)}
                    className="text-red-600 hover:text-red-800 p-1 rounded-full hover:bg-red-50"
                    aria-label={`Delete ${field.fieldLabel}`}
                  >
                    <FaTrash />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Mobile Cards (shown on mobile) */}
    <div className="md:hidden space-y-3">
      {formData.fields.map((field, index) => (
        <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-medium text-gray-900">{field.fieldLabel}</h4>
              <p className="text-sm text-gray-500 mt-1">
                <span className="font-medium">Name:</span> {field.fieldName}
              </p>
              <div className="flex items-center mt-2 space-x-2">
                <span className="text-sm text-gray-500">
                  <span className="font-medium">Type:</span> {field.fieldType}
                </span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                  field.required ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {field.required ? "Required" : "Optional"}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleEditField(index)}
                className="text-blue-600 hover:text-blue-800 p-1 rounded-full hover:bg-blue-50"
                aria-label={`Edit ${field.fieldLabel}`}
              >
                <FaEdit size={16} />
              </button>
              <button
                type="button"
                onClick={() => showDeleteConfirmation("field", index)}
                className="text-red-600 hover:text-red-800 p-1 rounded-full hover:bg-red-50"
                aria-label={`Delete ${field.fieldLabel}`}
              >
                <FaTrash size={16} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
)}
              </div>

              {/* Form Preview */}
<div className="space-y-6 -mx-4 sm:mx-0">
  <h2 className="text-xl font-semibold text-gray-800 border-b pb-2 px-4 sm:px-0">
    Form Preview
  </h2>
  <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 w-screen sm:w-full -ml-4 sm:ml-0">
    <div className="text-center mb-6">
      {formData.societybanner.url && (
        <img 
          src={formData.societybanner.url} 
          alt="Society Banner" 
          className="mx-auto h-32 object-cover rounded-lg mb-4"
        />
      )}
      <h3 className="text-2xl font-bold text-gray-800">
        {formData.societyName || "Society Name"} Induction Form
      </h3>
      <p className="text-gray-600 mt-2">
        {formData.description || "Society description will appear here"}
      </p>
    </div>

    {Object.values(formData.socialLinks).filter(link => link).length > 0 && (
      <div className="mb-6">
        <h4 className="text-lg font-medium text-gray-800 mb-3">Connect With Us</h4>
        <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
          {formData.socialLinks.facebook && (
            <a 
              href={formData.socialLinks.facebook} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline flex items-center gap-1"
            >
              <span className="bg-blue-100 p-2 rounded-full">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                </svg>
              </span>
              Facebook
            </a>
          )}
          {formData.socialLinks.linkedin && (
            <a 
              href={formData.socialLinks.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline flex items-center gap-1"
            >
              <span className="bg-blue-100 p-2 rounded-full">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                </svg>
              </span>
              LinkedIn
            </a>
          )}
          {formData.socialLinks.instagram && (
            <a 
              href={formData.socialLinks.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-pink-600 hover:underline flex items-center gap-1"
            >
              <span className="bg-pink-100 p-2 rounded-full">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </span>
              Instagram
            </a>
          )}
        </div>
      </div>
    )}

    {formData.sessionOptions.length > 0 && (
      <div className="mb-6">
        <h4 className="text-lg font-medium text-gray-800 mb-3">Available Sessions</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {formData.sessionOptions.map((session, index) => (
            <div key={index} className="bg-white p-3 rounded-lg border border-gray-200 flex items-center gap-3">
              <FaCalendarAlt className="text-blue-500 flex-shrink-0" />
              <span>{session}</span>
            </div>
          ))}
        </div>
      </div>
    )}

    {formData.fields.length > 0 ? (
      <div>
        <h4 className="text-lg font-medium text-gray-800 mb-3">Application Form</h4>
        <div className="space-y-4">
          {formData.fields.map((field, index) => (
            <div key={index} className="bg-white p-4 rounded-lg border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {field.fieldLabel}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              {field.fieldType === "radio" ? (
                <div className="space-y-2 mt-2">
                  {field.options.map((option, optIndex) => (
                    <div key={optIndex} className="flex items-center">
                      <input
                        type="radio"
                        name={`preview-${field.fieldName}`}
                        id={`preview-${field.fieldName}-${optIndex}`}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                        disabled
                      />
                      <label
                        htmlFor={`preview-${field.fieldName}-${optIndex}`}
                        className="ml-2 block text-sm text-gray-700"
                      >
                        {option}
                      </label>
                    </div>
                  ))}
                </div>
              ) : field.fieldType === "checkbox" ? (
                <div className="flex items-center mt-2">
                  <input
                    type="checkbox"
                    name={`preview-${field.fieldName}`}
                    id={`preview-${field.fieldName}`}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    disabled
                  />
                </div>
              ) : field.fieldType === "textarea" ? (
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  rows={3}
                  disabled
                />
              ) : (
                <input
                  type={field.fieldType}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  disabled
                />
              )}
            </div>
          ))}
        </div>
      </div>
    ) : (
      <div className="text-center py-8 text-gray-500">
        No custom fields added yet. Add fields above to see them in the preview.
      </div>
    )}
  </div>
</div>

              {/* Form Actions */}
              <div className="flex flex-wrap justify-center gap-4 pt-6 border-t border-gray-200">
                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition flex items-center gap-2"
                >
                  {formMode === 'update' ? "Update Form" : "Create Form"}
                </button>
                {formMode === 'update' && (
                  <button
                    type="button"
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md transition flex items-center gap-2"
                    onClick={() => handleDeleteForm(form._id)}
                  >
                    <FaTrash />
                    Delete Form
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      <Modal
        title="Confirm Deletion"
        visible={confirmModalVisible}
        onOk={handleDeleteConfirmed}
        onCancel={() => setConfirmModalVisible(false)}
        okText="Delete"
        okType="danger"
        cancelText="Cancel"
      >
        <p>Are you sure you want to delete this {itemToDelete.type}?</p>
        <p className="text-sm text-gray-500 mt-2">
          This action cannot be undone.
        </p>
      </Modal>
    </>
  );
};

export default InductionForm;