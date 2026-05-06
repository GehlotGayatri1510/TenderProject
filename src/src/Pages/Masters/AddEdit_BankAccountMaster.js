import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Col, Container, Row } from 'reactstrap';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Fn_AddEditData, Fn_DisplayData, Fn_FillListData } from '../../store/Functions';
import { API_WEB_URLS } from '../../constants/constAPI';
import Breadcrumbs from '../../components/Common/Breadcrumb';

function AddEdit_BankAccountMaster() {
  const API_URL_SAVE = `${API_WEB_URLS.BankAccountMaster}/0/token`;
  const API_URL_EDIT = `${API_WEB_URLS.MASTER}/0/token/BankAccountEdit/Id`;
  const API_URL = API_WEB_URLS.MASTER + "/0/token/LedgerMaster"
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
    AccountNo: Yup.string().required('Account Number is required'),
    F_LedgerMaster: Yup.string().required('Ledger  is required'),
    BranchName: Yup.string().required('Branch Name is required'),
    IFSCCode: Yup.string().required('IFSC Code is required'),
    Address: Yup.string().required('Address is required'),
  });

  const handleSubmit = (values) => {
    const formData = new FormData();
    formData.append("AccountNo", values.AccountNo);
    formData.append("BranchName", values.BranchName);
    formData.append("IFSCCode", values.IFSCCode);
    formData.append("Address", values.Address);
    formData.append("F_LedgerMaster", values.F_LedgerMaster);

    Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: state.id, formData } },
      API_URL_SAVE,
      true,
      "memberid",
      navigate,
      '/BankAccountMaster'
    );
  };

  return (
    <div className='page-content'>
         <Container boxed={true}>
         <Breadcrumbs title="Bank Account Master" breadcrumbItem="Master" />
      <Formik
        initialValues={state.formData}
        enableReinitialize={true}
        validationSchema={validationSchema}
        onSubmit={(values) => handleSubmit(values)}
      >
        <Form className="form-horizontal">
        <Row>
              <Col lg="6" className="mb-3">
                <label htmlFor="F_LedgerMaster" className="form-label">
                  Ledger
                </label>
                <Field
                  className="form-control"
                  as="select"
                  name="F_LedgerMaster"
                >
                  <option value="">Select Ledger</option>
                  {state.FillArray.map(type => (
                    <option key={type.Id} value={type.Id}>
                      {type.Name}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name="F_LedgerMaster"
                  component="div"
                  className="text-danger"
                />
              </Col>
            </Row>
          <Row>
            <Col lg='6' className="mb-3">
              <label htmlFor="AccountNo" className="form-label">Account Number</label>
              <Field className="form-control" type="text" name="AccountNo" />
              <ErrorMessage name="AccountNo" component="div" className="text-danger" />
            </Col>
          </Row>
          <Row>
            <Col lg='6' className="mb-3">
              <label htmlFor="BranchName" className="form-label">Branch Name</label>
              <Field className="form-control" type="text" name="BranchName" />
              <ErrorMessage name="BranchName" component="div" className="text-danger" />
            </Col>
          </Row>
          <Row>
            <Col lg='6' className="mb-3">
              <label htmlFor="IFSCCode" className="form-label">IFSC Code</label>
              <Field className="form-control" type="text" name="IFSCCode" />
              <ErrorMessage name="IFSCCode" component="div" className="text-danger" />
            </Col>
          </Row>
          <Row>
            <Col lg='6' className="mb-3">
              <label htmlFor="Address" className="form-label">Address</label>
              <Field className="form-control" type="text" name="Address" />
              <ErrorMessage name="Address" component="div" className="text-danger" />
            </Col>
          </Row>
          <button type="submit" className="btn btn-primary btn-block">Submit</button>
        </Form>
      </Formik>
      </Container>
    </div>
  );
}

export default AddEdit_BankAccountMaster;
