import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import THeader from "./THeader";
import { Fn_FillListData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import DeleteView from "./DeleteView";
import TenderAllSearchForm from "./TenderAllSearchForm";
import TimeForNextTender from "./TimeForNextTender";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import TimeForLeftTender from "./TimeForLeftTender";

const TenderAllSearch = () => {
  const dispatch = useDispatch();
  const [postId, setPostId] = useState(null);
  const [headerState, setHeaderState] = useState({ F_PostMaster: "" });
  const [state, setState] = useState({
    ParticularArray: [],
  });

  const API_URL7 = `${API_WEB_URLS.MASTER}/0/token/PostMaster`;

  useEffect(() => {
    Fn_FillListData(
      dispatch,
      setState,
      "ParticularArray",
      `${API_URL7}/TBL.F_PostGroupMaster/10`
    );
  }, [dispatch]);

  const handleChange = (e) => {
    const { value } = e.target;
    setPostId(value);
    console.log("Selected PostId:", value);
  };

  return (
    <div style={{ marginTop: "70px" }}>
      
    <div style={{ marginBottom: "-20px" }}>
      <Breadcrumbs title="TENDER ALL SEARCH" breadcrumbItem="TENDER ALL SEARCH" />
    </div>
      <THeader
        F_PostMaster={postId}
        handleChange={handleChange}
        PostOptions={state.ParticularArray}
      />
      {postId == 12 && <TenderAllSearchForm HeaderState={headerState} />}
      {postId == 13 && <DeleteView HeaderState={headerState} />}
      {postId == 14 && <TimeForNextTender HeaderState={headerState} />}
      {postId == 74 && <TimeForLeftTender HeaderState={headerState} />}
    </div>
  );
};

export default TenderAllSearch;
