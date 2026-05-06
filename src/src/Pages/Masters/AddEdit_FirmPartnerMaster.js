import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Col, Container, Row } from 'reactstrap';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Fn_AddEditData, Fn_DisplayData, Fn_FillListData } from '../../store/Functions';
import { API_WEB_URLS } from '../../constants/constAPI';
import Breadcrumbs from "../../components/Common/Breadcrumb";

function AddEdit_FirmPartnerMaster() {
  const API_URL_SAVE = `${API_WEB_URLS.FirmPartner}/0/token`;
  const API_URL_EDIT = `${API_WEB_URLS.MASTER}/0/token/FirmMaster/Id`; 
  const API_URL_EDIT1 = `${API_WEB_URLS.MASTER}/0/token/PartnerMaster/Id`;     
  const API_URL = API_WEB_URLS.MASTER + "/0/token/FirmMaster" ;
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/PartnerMaster"
  const [state, setState] = useState({
    id: 0,
    FillArray: [],
    FillArray1: [],
    formData: {},
    OtherDataScore: [], 
    isProgress: true,
  });

  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const Id = (location.state && location.state.Id) || 0;
    Fn_FillListData(dispatch, setState, "FillArray1", API_URL + "/Id/0")
    Fn_FillListData(dispatch, setState, "FillArray", API_URL1 + "/Id/0")
    if (Id > 0) {
      setState(prevState => ({
        ...prevState,
        id: Id
      }));
      Fn_DisplayData(dispatch, setState, Id, API_URL_EDIT);
      Fn_DisplayData(dispatch, setState, Id, API_URL_EDIT1);
    }
  }, [location.state, dispatch]);

  const validationSchema = Yup.object({
    
    F_PartnerMaster : Yup.string().required('PartnerMaster is required'),
    F_FirmMaster: Yup.string().required('FirmMaster is required'),
  });

  const handleSubmit = (values) => {
     

    const formData = new FormData();
     
    formData.append("F_PartnerMaster", values.F_PartnerMaster);
    formData.append("F_FirmMaster", values.F_FirmMaster);

    Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: state.id, formData } },
      API_URL_SAVE,
      true,
      "memberid",
      navigate,
      '#'
    );
  };

  return (
    <div className='page-content'>
      <Container boxed={true}> 
      <Breadcrumbs title="Create FirmPartner Master" breadcrumbItem="Create FirmPartner Masters" />
      <Formik
        initialValues={state.formData}
        enableReinitialize={true}
        validationSchema={validationSchema}
        onSubmit={(values) => handleSubmit(values)}
      >
        <Form className="form-horizontal">
        <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="F_PartnerMaster" className="form-label">
                  Partner Group
                </label>
                <Field
                  className="form-control"
                  as="select"
                  name="F_PartnerMaster"
                >
                  <option value="">Select Partner</option>
                  {state.FillArray.map(type => (
                    <option key={type.Id} value={type.Id}>
                      {type.Name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name="F_PartnerMaster"
                  component="div"
                  className="text-danger"
                />
              </Col>
            </Row>

            <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="F_FirmMaster" className="form-label">
                 Firm Group
                </label>
                <Field
                  className="form-control"
                  as="select"
                  name="F_FirmMaster"
                >
                  <option value="">Select Firm</option>
                  {state.FillArray1.map(type => (
                    <option key={type.Id} value={type.Id}>
                      {type.Name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name="F_FirmMaster"
                  component="div"
                  className="text-danger"
                />
              </Col>
            </Row>
            
           
          <button type="submit" className="btn btn-primary btn-block">Submit</button>
        </Form>
      </Formik>
      </Container>
    </div>
  );
}

export default AddEdit_FirmPartnerMaster;
