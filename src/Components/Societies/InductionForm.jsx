import React, { useEffect, useState } from "react";
import { useAlert } from "react-alert";
import { useDispatch, useSelector } from "react-redux";
import { createForm, DeleteFormById, fetchFormById, fetchFormBySocietyId, updateFormById } from "../../Actions/formActions";
import { useNavigate } from "react-router-dom";
import Loader from "../Loader/Loader";
import { getUserSocieties } from "../../Actions/societyactions";
import { GetAllSocietyTeams } from "../../Actions/TeamActions";

const InductionForm = () => {
  const navigate = useNavigate();
  const [societyType, setSocietyType] = useState("");
  const [societyName, setSocietyName] = useState("");
  const [universityName, setUniversityName] = useState("");
  const [description, setDescription] = useState("");
  const [societybanner, setSocietybanner] = useState({ url: "" });
  const [socialLinks, setSocialLinks] = useState({});
  const [sessionOptions, setSessionOptions] = useState([]);
  const [newSessionOption, setNewSessionOption] = useState("");
  const [fields, setFields] = useState([]);
  const [newField, setNewField] = useState({
    fieldName: "",
    fieldLabel: "",
    fieldType: "text",
    required: false,
    options: [], // For fields like radio that need options
  });


  // Predefined team options for the "Preferred Team" field
  
  const dispatch = useDispatch();
  const alert = useAlert();
  const { form, loading } = useSelector((state) => state.GetForm || {});
  const { user } = useSelector((state) => state.User || {});
  const { societies = [] } = useSelector((state) => state.GetSocieties);
  const { teams = [] } = useSelector((state) => state.CreateTeams);
  
  const adminSociety = societies.find((membership) => membership.role === "admin");

  useEffect(() => {
    if (user?._id) {
      dispatch(getUserSocieties(user._id));
    }
  }, [user]);

  useEffect(() => {
    if (adminSociety?.societyId) {
      const id = typeof adminSociety.societyId === "object" ? adminSociety.societyId._id : adminSociety.societyId;
      dispatch(fetchFormBySocietyId(id));
      dispatch(GetAllSocietyTeams(id))
    }
  }, [adminSociety]);

  useEffect(() => {
    if (form) {
      setSocietyType(form.societyType || "");
      setSocietyName(form.societyName || "");
      setUniversityName(form.universityName || "");
      setDescription(form.description || "");
      setSocietybanner(form.societybanner || { url: "" });
      const socialObj = {};
      form.socialLinks?.forEach((link) => {
        if (link.includes("facebook")) socialObj.facebook = link;
        if (link.includes("twitter")) socialObj.twitter = link;
        if (link.includes("instagram")) socialObj.instagram = link;
      });
      setSocialLinks(socialObj);
      setSessionOptions(form.sessionOptions || []);
      setFields(form.fields || []);
    }
  }, [form]);

  const handleSocietyChange = (e) => {
    const { name, value } = e.target;
    if (name === "societyType") setSocietyType(value);
    if (name === "societyName") setSocietyName(value);
    if (name === "universityName") setUniversityName(value);
    if (name === "description") setDescription(value);
  };

 const handleFieldChange = (e) => {
  const { name, value, type, checked } = e.target;
  setNewField({
    ...newField,
    [name]: type === "checkbox" ? checked : value,
    ...(name === "fieldType" && value === "radio" ? { options: teams.map(team => team.name) } : {}),
  });
};

  const handleSocialLinksChange = (e) => {
    const { name, value } = e.target;
    setSocialLinks((prevLinks) => ({
      ...prevLinks,
      [name]: value,
    }));
  };

  const handleBannerChange = (e) => {
    setSocietybanner({ url: e.target.value });
  };

  const handleAddField = () => {
    if (newField.fieldName && newField.fieldLabel) {
      setFields([...fields, newField]);
      setNewField({ fieldName: "", fieldLabel: "", fieldType: "text", required: false, options: [] });
    } else {
      alert.error("Field Name and Label are required.");
    }
  };

  const handleSessionOptionChange = (e) => {
    setNewSessionOption(e.target.value);
  };

  const handleAddSessionOption = () => {
    if (newSessionOption.trim()) {
      setSessionOptions([...sessionOptions, newSessionOption]);
      setNewSessionOption("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!adminSociety) {
      alert.error("You must be an admin of a society to create a form.");
      return;
    }

    const socialLinksArray = Object.values(socialLinks).filter((link) => link);
    const formData = {
      societyId: adminSociety.societyId?._id,
      societyType,
      societyName,
      universityName,
      societybanner,
      socialLinks: socialLinksArray,
      description,
      fields,
      sessionOptions,
    };

    let response;
    if (form?._id) {
      response = await dispatch(updateFormById(form._id, formData));
      alert.success("Form updated successfully");
    } else {
      response = await dispatch(createForm(formData));
      alert.success("Form created successfully");
    }

    if (response?.formId || response?._id) {
      dispatch(fetchFormById(response.formId || response._id));
      navigate(`/form/${response.formId || response._id}`);
    }
  };

  const handleDeleteForm = async (id) => {
    if (window.confirm("Are you sure you want to delete this form?")) {
      await dispatch(DeleteFormById(id));
      alert.success("Form deleted successfully");
      setSocietyType("");
      setSocietyName("");
      setUniversityName("");
      setDescription("");
      setSocietybanner({ url: "" });
      setSocialLinks([]);
      setSessionOptions([]);
      setFields([]);
    }
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div>
          <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="max-w-6xl w-full bg-white shadow-lg rounded-lg p-8">
              <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
                Create Induction Form
              </h1>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Society Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Society Type
                    </label>
                    <input
                      type="text"
                      name="societyType"
                      value={societyType}
                      onChange={handleSocietyChange}
                      placeholder="Enter Society Type"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Society Name
                    </label>
                    <input
                      type="text"
                      name="societyName"
                      value={societyName}
                      onChange={handleSocietyChange}
                      placeholder="Enter Society Name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    />


                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      University Name
                    </label>
                    <input
                      type="text"
                      name="universityName"
                      value={universityName}
                      onChange={handleSocietyChange}
                      placeholder="Enter University Name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                  <div>
                    <labelPolic className="block text-gray-700 font-medium mb-2">
                      Society Banner URL
                    </labelPolic>
                    <input
                      type="text"
                      value={societybanner.url}
                      onChange={handleBannerChange}
                      placeholder="Enter Banner Image URL"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Description:</label>
                    <textarea
                      name="description"
                      value={description}
                      onChange={handleSocietyChange}
                      placeholder="Enter Description"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md"
                      rows="4"
                    />
                  </div>
                </div>

                {/* Social Links */}
                <div>
                  <h3 className="text-lg font-medium text-gray-700 mb-4">Social Links</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <input
                      type="text"
                      name="facebook"
                      value={socialLinks.facebook || ""}
                      onChange={handleSocialLinksChange}
                      placeholder="Facebook URL"
                      className="px-4 py-2 border border-gray-300 rounded-md"
                    />
                    <input
                      type="text"
                      name="twitter"
                      value={socialLinks.twitter || ""}
                      onChange={handleSocialLinksChange}
                      placeholder="Twitter URL"
                      className="px-4 py-2 border border-gray-300 rounded-md"
                    />
                    <input
                      type="text"
                      name="instagram"
                      value={socialLinks.instagram || ""}
                      onChange={handleSocialLinksChange}
                      placeholder="Instagram URL"
                      className="px-4 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                </div>

                {/* Dynamic Session Options */}
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">Session Options:</label>
                  <div className="flex items-center mb-2">
                    <input
                      type="text"
                      value={newSessionOption}
                      onChange={handleSessionOptionChange}
                      placeholder="Enter session"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md mr-2"
                    />
                    <button
                      type="button"
                      onClick={handleAddSessionOption}
                      className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-500"
                    >
                      Add
                    </button>
                  </div>
                  {sessionOptions.length > 0 && (
                    <div className="mt-4">
                      <h2 className="text-lg font-medium">Sessions:</h2>
                      <ul className="list-disc ml-6 text-gray-700">
                        {sessionOptions.map((option, index) => (
                          <li key={index}>{option}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Dynamic Fields */}
                <div>
                  <h3 className="text-lg font-medium text-gray-700 mb-4">Dynamic Fields</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Field Name
                      </label>
                      <input
                        type="text"
                        name="fieldName"
                        value={newField.fieldName}
                        onChange={handleFieldChange}
                        placeholder="Enter field name (e.g., preferredTeam)"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Field Label
                      </label>
                      <input
                        type="text"
                        name="fieldLabel"
                        value={newField.fieldLabel}
                        onChange={handleFieldChange}
                        placeholder="Enter field label (e.g., Preferred Team)"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        Field Type
                      </label>
                      <select
                        name="fieldType"
                        value={newField.fieldType}
                        onChange={handleFieldChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md"
                      >
                        <option value="text">Text</option>
                        <option value="email">Email</option>
                        <option value="radio">Radio (e.g., Preferred Team)</option>
                        <option value="checkbox">Checkbox</option>
                      </select>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        name="required"
                        checked={newField.required}
                        onChange={handleFieldChange}
                        className="form-checkbox h-5 w-5 text-indigo-600"
                      />
                      <span className="ml-2 text-gray-700">Required</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddField}
                    className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-500"
                  >
                    Add Field
                  </button>
                </div>

                {/* Form Preview */}
                <div className="mt-8">
                  <h3 className="text-lg font-medium text-gray-700 mb-4">Form Preview</h3>
                  <div className="bg-gray-100 p-6 rounded-md shadow-md">
                    <h4 className="text-xl font-bold text-gray-800 mb-4">{societyName} Induction Form</h4>
                    <p className="text-gray-700 mb-4">{description}</p>

                    <div>
                      <h5 className="text-lg font-medium text-gray-800 mb-2">Social Links</h5>
                      <ul className="list-none space-y-2">
                        {Object.keys(socialLinks).map((link, index) => (
                          <li key={index} className="text-gray-700">
                            {socialLinks[link] && (
                              <a href={socialLinks[link]} target="_blank" rel="noopener noreferrer" className="text-blue-600">
                                {link.charAt(0).toUpperCase() + link.slice(1)}: {socialLinks[link]}
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <h5 className="text-lg font-medium text-gray-800 mb-2">Dynamic Fields</h5>
                      {fields.length > 0 ? (
                        <ul className="list-none space-y-4">
                          {fields.map((field, index) => (
                            <li key={index} className="text-gray-700">
                              <label className="block text-sm font-medium">{field.fieldLabel}</label>
                              {field.fieldType === "radio" ? (
                                <div className="mt-2 space-y-2">
                                  {field.options.map((option, optIndex) => (
                                    <div key={optIndex} className="flex items-center">
                                      <input
                                        type="radio"
                                        name={field.fieldName}
                                        value={option}
                                        className="form-radio h-4 w-4 text-indigo-600"
                                        disabled
                                      />
                                      <span className="ml-2">{option}</span>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <input
                                  type={field.fieldType}
                                  placeholder={`Enter ${field.fieldLabel}`}
                                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md"
                                  disabled
                                />
                              )}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-gray-500">No dynamic fields added.</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="mt-8 flex justify-center gap-4">
                  <button
                    type="submit"
                    className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-500 transition"
                  >
                    Submit Form
                  </button>
                  {form?._id && (
                    <button
                      type="button"
                      className="bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-md transition"
                      onClick={() => handleDeleteForm(form._id)}
                    >
                      Delete Form
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default InductionForm;