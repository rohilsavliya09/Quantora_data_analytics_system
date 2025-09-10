
import { useLocation, useNavigate } from "react-router-dom";
import Table from "../../Step2-Component/Table/Table";
import ModelSelection from "../../Step2-Component/Model_Selection/Model_Selection";
import DataVisualization from "../../Step2-Component/Data_Visualization/Data_Visualization";
import { useState, useEffect } from "react";
import './Step2.css';

function Step2() {
  const location = useLocation();
  const navigate = useNavigate();

  const { fileId, columns: initialColumns } = location.state || {};
  const [columns, setColumns] = useState([]);
  const [selectedProcessing, setSelectedProcessing] = useState([]);
  const [selectedVisualizations, setSelectedVisualizations] = useState([]);
  const [targetColumn, setTargetColumn] = useState('');  // Changed to string for single selection
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!fileId) {
      navigate('/step1');
      return;
    }

    if (initialColumns) {
      const processedColumns = Array.isArray(initialColumns) 
        ? initialColumns 
        : Object.entries(initialColumns).map(([columnName, dataType]) => ({
            columnName,
            dataType
          }));
      
      setColumns(processedColumns);
    }
  }, [fileId, navigate, initialColumns]);

  const handleProcessData = () => {
    if (!targetColumn) {  // Changed check for empty string
      alert("Please select a target column before proceeding");
      return;
    }

    if (selectedProcessing.length === 0 || selectedVisualizations.length === 0) {
      alert("Please complete all selections before proceeding");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      navigate('/step3', {
        state: {
          fileId,
          targetColumn,           // Now passing a single column name
          selectedProcessing,
          selectedVisualizations,
        }
      });
    }, 500);
  };

  return (
    <div className="step2-container">
      <h1 className="step2-title">Data Selection</h1>
   
      <Table 
        columns={columns} 
        selectedTargetColumn={targetColumn}
        onSelectTargetColumn={setTargetColumn}
      />
      
      <div className="sections-container">
        <ModelSelection 
          selectedProcessing={selectedProcessing}
          setSelectedProcessing={setSelectedProcessing}
        />
        <DataVisualization 
          selectedVisualizations={selectedVisualizations}
          setSelectedVisualizations={setSelectedVisualizations}
        />
      </div>

      <div className="process-data-button-container">
        <button 
          className={`process-data-button ${loading ? 'loading' : ''}`}
          onClick={handleProcessData}
          disabled={!targetColumn || selectedProcessing.length === 0 || selectedVisualizations.length === 0 || loading}
        >
          {loading ? 'Processing...' : 'Process Data'}
          {loading && <span className="spinner"></span>}
        </button>
        
        {(!targetColumn || selectedProcessing.length === 0 || selectedVisualizations.length === 0) && (
          <p className="selection-hint">
            Please select a target column, at least one model processing option, and one visualization
          </p>
        )}
      </div>
    </div>
  );
}

export default Step2;