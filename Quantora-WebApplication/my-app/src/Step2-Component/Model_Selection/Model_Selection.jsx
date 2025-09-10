
import React, { useState } from 'react';
import './Model_Selection.css';

const modelOptions = [
  {
    key: 'linearRegression',
    title: 'Linear Regression',
    description: 'Linear Regression model with options like R²-Score, Mean Square Error, Predictions, and more.',
    items: [
      { label: 'R²-Score', key: 'linear_R²-Score' },
      { label: 'Mean Square Error', key: 'linear_Mean Square Error' },
      { label: 'Root Mean Squared Error', key: 'linear_Root Mean Squared Error' },
      { label: 'Mean Absolute Error', key: 'linear_Mean Absolute Error' },
      { label: 'Coefficients', key: 'linear_Coefficients' },
      { label: 'Intercept', key: 'linear_Intercept' },
    ]
  },
  {
    key: 'knnRegression',
    title: 'KNN Regression',
    description: 'KNN Regression model with options like Prediction, R²-Score, and various error metrics.',
    items: [
      { label: 'R²-Score', key: 'knn_R²-Score' },
      { label: 'Mean Square Error', key: 'knn_Mean Square Error' },
      { label: 'Root Mean Squared Error', key: 'knn_Root Mean Squared Error' },
      { label: 'Mean Absolute Error', key: 'knn_Mean Absolute Error' },
    ]
  },
  {
    key: 'polynomialFeature',
    title: 'Polynomial Regression',
    description: 'Polynomial Regression model with options like feature generation, model comparison, and coefficient inspection.',
    items: [
      { label: 'R²-Score', key: 'poly_R²-Score' },
      { label: 'Mean Square Error', key: 'poly_Mean Square Error' },
      { label: 'Root Mean Squared Error', key: 'poly_Root Mean Squared Error' },
      { label: 'Mean Absolute Error', key: 'poly_Mean Absolute Error' },
      { label: 'Coefficients', key: 'poly_Coefficients' },
      { label: 'Intercept', key: 'poly_Intercept' },
    ]
  }
];

function ModelSelection({ selectedProcessing, setSelectedProcessing, disabled }) {
  const [expandedModels, setExpandedModels] = useState(
    modelOptions.reduce((acc, curr) => {
      acc[curr.key] = false;
      return acc;
    }, {})
  );

  const toggleModel = (modelKey) => {
    if (disabled) return;
    setExpandedModels(prev => ({
      ...prev,
      [modelKey]: !prev[modelKey]
    }));
  };

  const handleProcessingSelect = (itemKey) => {
    setSelectedProcessing(prev =>
      prev.includes(itemKey)
        ? prev.filter(i => i !== itemKey)
        : [...prev, itemKey]
    );
  };

  const isSelected = (itemKey) => selectedProcessing.includes(itemKey);

  return (
    <div className={`section-left ${disabled ? 'disabled-section' : ''}`}>
      <h2>Model Selection</h2>
      <div className="section-content">
        {modelOptions.map(({ key, title, description, items }) => (
          <div className="model-section" key={key}>
            <div 
              className="model-header" 
              onClick={() => toggleModel(key)}
              style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
            >
              <span>{title}</span>
              <span className={`arrow ${expandedModels[key] ? 'down' : 'right'}`}>
                {expandedModels[key] ? '▼' : '▶'}
              </span>
            </div>
            <div className="model-description">{description}</div>
            {expandedModels[key] && (
              <div className="model-items">
                {items.map(item => (
                  <div className="model-item" key={item.key}>
                    <span>{item.label}</span>
                    <button
                      className={`select-btn ${isSelected(item.key) ? 'selected' : ''}`}
                      onClick={() => !disabled && handleProcessingSelect(item.key)}
                      disabled={disabled}
                    >
                      {isSelected(item.key) ? 'Selected' : 'Select'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ModelSelection;
