import React, { useState } from 'react';
import FileUpload from '../../Step1_Component/File_Upload/File_Upload';
import CSVPreview from '../../Step1_Component/CSV_Preview/CSV_Preview';
import CleanSteps from '../../Step1_Component/CleanSteps/CleanSteps';
import './Step1.css';

function Step1() {
  const [fileId, setFileId] = useState(null);
  const [executedSteps, setExecutedSteps] = useState([]);
  const [openStepId, setOpenStepId] = useState(null);
  const [stepOutputs, setStepOutputs] = useState({});
  const [loading, setLoading] = useState(false);
  const [csvPreview, setCsvPreview] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="container-box">
      <div className="title">Data Analysis</div>

      <FileUpload
        setFileId={setFileId}
        setLoading={setLoading}
        setCsvPreview={setCsvPreview}
        setShowPreview={setShowPreview}
        loading={loading}
      />

      <CSVPreview
        csvPreview={csvPreview}
        showPreview={showPreview}
        setShowPreview={setShowPreview}
      />

      <CleanSteps
        fileId={fileId}
        executedSteps={executedSteps}
        setExecutedSteps={setExecutedSteps}
        stepOutputs={stepOutputs}
        setStepOutputs={setStepOutputs}
        openStepId={openStepId}
        setOpenStepId={setOpenStepId}
        loading={loading}
        setLoading={setLoading}
      />
    </div>
  );
}

export default Step1;
