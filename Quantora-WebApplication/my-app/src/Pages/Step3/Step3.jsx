import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import LinModels from "../../Step3_Component/Lin_Models/Lin_Models";
import Poly_Models from "../../Step3_Component/Poly_Models/Poly_Models";
import Knn_Models from "../../Step3_Component/Knn_Models/Knn_Models";
import "./Step3.css";

function Step3() {
  const location = useLocation();
  const navigate = useNavigate();

  const { 
    fileId, 
    targetColumn = "", 
    selectedProcessing = [], 
    selectedVisualizations = [] 
  } = location.state || {};

  const [modelItems, setModelItems] = useState({ 
    linear: [], 
    knn: [], 
    polynomial: [] 
  });
  
  const [linearData, setLinearData] = useState(null);
  const [polyData, setPolyData] = useState(null);
  const [knnData, setKnnData] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [loading, setLoading] = useState({
    linear: false,
    knn: false,
    polynomial: false
  });

  useEffect(() => {
    const categorized = { linear: [], knn: [], polynomial: [] };
    
   selectedProcessing.forEach(item => {
      const lower = item.toLowerCase();
      if (lower.includes("linear")) categorized.linear.push(item);
      else if (lower.includes("knn")) categorized.knn.push(item);
      else if (lower.includes("poly")) categorized.polynomial.push(item);
    });

    setModelItems(categorized);
  }, [selectedProcessing]);

  useEffect(() => {
    if (!fileId) navigate("/step1");
    if (!targetColumn) navigate("/step2");
  }, [fileId, targetColumn, navigate]);

  useEffect(() => {
    const hasLinearModels = modelItems.linear.length > 0;
    const hasKnnModels = modelItems.knn.length > 0;
    const hasPolyModels = modelItems.polynomial.length > 0;
    
    const linearReady = !hasLinearModels || linearData !== null;
    const knnReady = !hasKnnModels || knnData !== null;
    const polyReady = !hasPolyModels || polyData !== null;
    
    const allReady = linearReady && knnReady && polyReady;
    
    setDataLoaded(allReady);
  }, [linearData, knnData, polyData, modelItems]);

  // Format metric names for display
  const formatMetricName = (key) => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .replace(/R 2/, 'R²')
      .replace(/Mse/, 'MSE')
      .replace(/Rmse/, 'RMSE')
      .replace(/Mae/, 'MAE');
  };

  // Render metrics for a specific model
  const renderModelMetrics = (data, modelType) => {
    if (!data || !data.Final_Data) return <p className="no-data">No data available</p>;
    
    const metrics = data.Final_Data;
    
    return (
      <div className="metrics-grid">
        {Object.entries(metrics).map(([key, value]) => {
          if (value === null || value === undefined) return null;
          
          return (
            <div key={key} className="metric-card">
              <h4 className="metric-title">{formatMetricName(key)}</h4>
              <div className="metric-value">
                {Array.isArray(value) 
                  ? `[${value.map(v => typeof v === 'number' ? v.toFixed(4) : v).join(', ')}]`
                  : typeof value === 'number' 
                    ? value.toFixed(4) 
                    : value.toString()
                }
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // Get model display name
  const getModelDisplayName = (modelKey) => {
    if (modelKey.includes('linear')) return 'Linear Regression';
    if (modelKey.includes('knn')) return 'KNN Regression';
    if (modelKey.includes('poly')) return 'Polynomial Regression';
    return modelKey;
  };

  // Get model description
  const getModelDescription = (modelKey) => {
    if (modelKey.includes('linear')) return 'Linear regression model results with various performance metrics.';
    if (modelKey.includes('knn')) return 'K-Nearest Neighbors regression results.';
    if (modelKey.includes('poly')) return 'Polynomial regression model results.';
    return 'Machine learning model results.';
  };

  return (
    <div className="step3-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Data Analysis-Dashboard</h1>
        <p className="dashboard-subtitle">Analysis results for your selected models</p>
      </div>

      {/* Summary Card */}
      <div className="summary-card">
        <div className="summary-header">
          <h2>Analysis Summary</h2>
          <div className="file-info">
            <span className="file-id">File ID: {fileId}</span>
            <span className="target-column">Target: {targetColumn}</span>
          </div>
        </div>
        
        <div className="summary-content">
          <div className="models-summary">
            <h3>Selected Models</h3>
            <div className="model-tags">
              {selectedProcessing.map((item, index) => (
                <span key={index} className="model-tag">
                  {getModelDisplayName(item)}
                </span>
              ))}
            </div>
          </div>
          
          {selectedVisualizations.length > 0 && (
            <div className="visualizations-summary">
              <h3>Selected Visualizations</h3>
              <div className="vis-tags">
                {selectedVisualizations.map((vis, index) => (
                  <span key={index} className="vis-tag">
                    {vis.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Model Results Section */}
      <div className="results-section">
        {/* Linear Regression Results */}
        {modelItems.linear.length > 0 && (
          <div className="model-results-card">
            <div className="model-results-header">
              <h3>Linear Regression Results</h3>
              <p>{getModelDescription('linear')}</p>
            </div>
            
            <LinModels 
              targetColumn={targetColumn}
              modelItems={modelItems}
              fileId={fileId}
              setLineardata={setLinearData}
              setLoading={setLoading}
            />
            
            {loading.linear && <div className="loading-spinner">Loading linear regression data...</div>}
            
            {linearData && renderModelMetrics(linearData, 'linear')}
          </div>
        )}

        {/* KNN Regression Results */}
        {modelItems.knn.length > 0 && (
          <div className="model-results-card">
            <div className="model-results-header">
              <h3>KNN Regression Results</h3>
              <p>{getModelDescription('knn')}</p>
            </div>
            
            <Knn_Models
              targetColumn={targetColumn}
              modelItems={modelItems}
              fileId={fileId}
              setKnndat={setKnnData}
              setLoading={setLoading}
            />
            
            {loading.knn && <div className="loading-spinner">Loading KNN regression data...</div>}
            
            {knnData && renderModelMetrics(knnData, 'knn')}
          </div>
        )}

        {/* Polynomial Regression Results */}
        {modelItems.polynomial.length > 0 && (
          <div className="model-results-card">
            <div className="model-results-header">
              <h3>Polynomial Regression Results</h3>
              <p>{getModelDescription('poly')}</p>
            </div>
            
            <Poly_Models
              targetColumn={targetColumn}
              modelItems={modelItems}
              fileId={fileId}
              setPolydat={setPolyData}
              setLoading={setLoading}
            />
            
            {loading.polynomial && <div className="loading-spinner">Loading polynomial regression data...</div>}
            
            {polyData && renderModelMetrics(polyData, 'polynomial')}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="dashboard-actions">
        <button className="btn-secondary" onClick={() => navigate("/step2")}>
          ← Back to Model Selection
        </button>
        <button className="btn-primary" onClick={() => navigate("/step1")}>
          Upload New File
        </button>
      </div>
    </div>
  );
}

export default Step3;