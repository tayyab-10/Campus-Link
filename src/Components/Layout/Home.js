import React, { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { clearError, getSocieties } from "../../Actions/societyactions";
import Loader from "../Loader/Loader";
import { message } from "antd";
import SocietyCard from "../Societies/Societycard";

const LandingPage = () => {

  const dispatch = useDispatch();
  // const navigate = useNavigate();

  const {user}=useSelector((state)=>state.User)
  const { filteredMembers: fetchedLeads } = useSelector(
    (state) => state.GetSocietyMembers
  );
 
  const {
    error,
    loading,
    societies = [],
  } = useSelector((state) => state.GetSocieties);

  console.log("The leads are",fetchedLeads)

  useEffect(() => {
    if (error) {
      message["error"](error)
      dispatch(clearError());
    }
    dispatch(getSocieties(user.university));
  }, [dispatch,user.university]);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="min-h-screen bg-gray-50 p-6 md:p-12 lg:p-20">
          <div className="">
            {societies && societies.length > 0 ? (
              societies.map((society) => (
                <SocietyCard key={society._id} society={society} formId={society.formId} fetchedLeads={fetchedLeads} />
              ))
            ) : (
              <p>No societies available.</p>
            )}
          </div>
        </div>
      )}
      {/* <Footer/> */}
    </>
  );
};

export default LandingPage;
