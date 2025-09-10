
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './CleanSteps.css';

function CleanSteps({
  fileId,
  executedSteps,
  setExecutedSteps,
  stepOutputs,
  setStepOutputs,
  openStepId,
  setOpenStepId,
  loading,
  setLoading,
}) {
  const [showSteps, setShowSteps] = useState(true);
  const [error, setError] = useState(null);
  const [columns, setColumns] = useState([]);
  const navigate = useNavigate();

  const [step4Result, setStep4Result] = useState(null);
  const [csvData,setcsvData] = useState("")

  const steps = [
    { id: 1, label: "Remove Duplicates", code: "remove_duplicates" },
    { id: 2, label: "Handle Missing Values", code: "clean_data" },
    { id: 3, label: "Check Data Types", code: "check_dtypes" },
    { id: 4, label: "Convert Data Types", code: "convert_dtypes" },
    { id: 5, label: "Save Cleaned Data", code: "save_data" },
  ];

  async function handleRunStep(step) {
    if (!fileId) {
      setError('Please upload a CSV file first!');
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const response = await fetch(`http://localhost:5000/process/${step.code}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file_id: fileId })
      });

      const result = await response.json();

      setcsvData(result.csv_data)

      if (response.ok) {
        setExecutedSteps(prev => [...new Set([...prev, step.id])]);
        setStepOutputs(prev => ({ ...prev, [step.id]: result.output }));
        

        if (step.id === 4) {
          setStep4Result(result);
        }
      } else {
        setError(result.error || 'Step failed');
      }
    } catch (err) {
      setError('Error processing step');
      console.error('Error in handleRunStep:', err);
    } finally {
      setLoading(false);
    }
  }

  const toggleStepOutput = (stepId) => {
    setOpenStepId(prev => (prev === stepId ? null : stepId));
  };

  const handleDownload = async () => {
    if (!fileId) {
      setError('No file uploaded!');
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/download/${fileId}`, {
        method: 'GET'
      });

      if (response.ok) {
        const blob = await response.blob();
        const contentDisposition = response.headers.get('content-disposition');
        let filename = 'cleaned_data.csv';

        if (contentDisposition) {
          const match = contentDisposition.match(/filename="?(.+)"?/);
          if (match?.[1]) filename = match[1];
        }

        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        const errorData = await response.json();
        setError(errorData.error || 'Download failed');
      }
    } catch (err) {
      setError('Error downloading file');
      console.error('Error in handleDownload:', err);
    }
  };

  const canExecuteStep = (stepId) => stepId === 1 || executedSteps.includes(stepId - 1);

  const allStepsCompleted = executedSteps.length === steps.length;

  useEffect(() => {
    if (step4Result?.output) {
      try {
        let outputData = step4Result.output;
        
        // If output is a string, try to extract JSON
        if (typeof outputData === 'string') {
          const jsonMatch = outputData.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            outputData = JSON.parse(jsonMatch[0].replace(/'/g, '"'));
          } else {
            console.error('No JSON found in step4 output:', outputData);
            return;
          }
        }

        // Convert to array format expected by Table component
        const columnsArray = Object.entries(outputData).map(([columnName, dataType]) => ({
          columnName,
          dataType: typeof dataType === 'string' ? dataType : String(dataType)
        }));

        setColumns(columnsArray);
        console.log('Parsed columns:', columnsArray); // Debugging
      } catch (err) {
        console.error('Error parsing columns data:', err);
        setError('Failed to parse column information');
      }
    }
  }, [step4Result]);

  return (
    <div className="clean-steps-container">
      <div className="section-header">
        <h3>🛠 Step 1: Clean Data</h3>
        <button className="toggle-btn" onClick={() => setShowSteps(!showSteps)}>
          {showSteps ? 'Hide' : 'Show'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showSteps && steps.map(step => (
        <div key={step.id} className="step">
          <div className="step-content">
            <span>{step.label}</span>

            {!executedSteps.includes(step.id) ? (
              <button
                className="execute-btn"
                onClick={() => handleRunStep(step)}
                disabled={loading || !fileId || !canExecuteStep(step.id)}
                title={!canExecuteStep(step.id) ? 'Complete previous step first' : ''}
              >
                Execute
              </button>
            ) : (
              <button
                className={`view-btn ${openStepId === step.id ? 'active' : ''}`}
                onClick={() => toggleStepOutput(step.id)}
              >
                {openStepId === step.id ? 'Hide' : 'View'}
              </button>
            )}
          </div>

          {executedSteps.includes(step.id) && openStepId === step.id && (
            <div className="step-output">
              <div className="output-header">
                ✔ {step.label} completed successfully
              </div>
              <pre className="code-output">{stepOutputs[step.id]}</pre>
            </div>
          )}
        </div>
      ))}

      <div className="note">
        <p>Note: Steps are executed in order. Ensure the previous step is completed before proceeding.</p>
      </div>

      {allStepsCompleted && (
        <div className="btn-position">
          <button className="blue-green-btn" onClick={handleDownload}>
            <span className="btn-text">Download Cleaned CSV</span>
            <span className="btn-icon">⬇</span>
          </button>
          <button
            className="blue-green-btn"
            onClick={() => navigate('/step2', { 
              state: { 
                fileId, 
                columns 
              } 
            })}
            style={{ marginLeft: '10px' }}
            disabled={columns.length === 0}
            title={columns.length === 0 ? 'No columns data available' : ''}
          >
            <span className="btn-text">Next Step</span>
            <span className="btn-icon">→</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default CleanSteps;