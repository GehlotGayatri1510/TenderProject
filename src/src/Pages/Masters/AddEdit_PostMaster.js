import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Col, Container, Row } from 'reactstrap';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Fn_AddEditData, Fn_DisplayData, Fn_FillListData } from '../../store/Functions';
import { API_WEB_URLS } from '../../constants/constAPI';

function AddEdit_PostMaster() {
  const API_URL_SAVE = `${API_WEB_URLS.PostMaster}/0/token`;
  const API_URL_EDIT = `${API_WEB_URLS.MASTER}/0/token/PostMasterEdit/Id`;
  const API_URL = API_WEB_URLS.MASTER + "/0/token/PostGroupMaster"
  const [state, setState] = useState({
    id: 0,
    FillArray: [],
    formData: {},
    OtherDataScore: [],
    isProgress: true,
  });

  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const Id = (location.state && location.state.Id) || 0;
    Fn_FillListData(dispatch, setState, "FillArray", API_URL + "/Id/0")
    if (Id > 0) {
      setState(prevState => ({
        ...prevState,
        id: Id
      }));
      Fn_DisplayData(dispatch, setState, Id, API_URL_EDIT);
    }
  }, [location.state, dispatch]);

  const validationSchema = Yup.object({
    Name: Yup.string().required('Name is required'),
    F_PostGroupMaster: Yup.string().required('Post Group is required'),
  });

  const handleSubmit = (values) => {
    const formData = new FormData();
    formData.append("Name", values.Name);
    formData.append("F_PostGroupMaster", values.F_PostGroupMaster);

    Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: state.id, formData } },
      API_URL_SAVE,
      true,
      "memberid",
      navigate,
      '/Postmaster'
    );
  };

  return (
    <div className='page-content'>
      <Container boxed={true}>
      <Formik
        initialValues={state.formData}
        enableReinitialize={true}
        validationSchema={validationSchema}
        onSubmit={(values) => handleSubmit(values)}
      >
        <Form className="form-horizontal">
        <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="F_PostGroupMaster" className="form-label">
                  Post Group
                </label>
                <Field
                  className="form-control"
                  as="select"
                  name="F_PostGroupMaster"
                >
                  <option value="">Select Post Group</option>
                  {state.FillArray.map(type => (
                    <option key={type.Id} value={type.Id}>
                      {type.Name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name="F_PostGroupMaster"
                  component="div"
                  className="text-danger"
                />
              </Col>
            </Row>
          <Row>
            <Col lg='6' className="mb-3">
              <label htmlFor="Name" className="form-label">Name</label>
              <Field className="form-control" type="text" name="Name" />
              <ErrorMessage name="Name" component="div" className="text-danger" />
            </Col>
          </Row>
          <button type="submit" className="btn btn-primary btn-block">Submit</button>
        </Form>
      </Formik>
      </Container>
    </div>
  );
}

export default AddEdit_PostMaster;
