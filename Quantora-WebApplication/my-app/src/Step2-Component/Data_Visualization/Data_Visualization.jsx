
import React, { useState } from 'react';
import './Data_Visualization.css';

const visualizationOptions = [
  {
    key: 'histogram',
    title: '1. Histogram',
    description: 'Show distribution for numeric columns',
    id: 'Histogram'
  },
  {
    key: 'boxPlot',
    title: '2. Box Plot',
    description: 'Display spread, median, and outliers for numeric columns',
    id: 'Box_Plot'
  },
  {
    key: 'scatterMatrix',
    title: '3. Scatter Matrix (Pair Plot)',
    description: 'Visualize pairwise relationships between numeric columns',
    id: 'Scatter_Matrix'
  },
  {
    key: 'correlationHeatmap',
    title: '4. Correlation Heatmap',
    description: 'Show correlation between numeric columns',
    id: 'Correlation_Heatmap'
  },
  {
    key: 'barChart',
    title: '5. Bar Chart of Value Counts',
    description: 'Display counts of unique values in categorical columns',
    id: 'Bar_Chart'
  },
  {
    key: 'countPlot',
    title: '6. Count Plot',
    description: 'Show frequency distribution of categorical data',
    id: 'Count_Plot'
  },
  {
    key: 'pieChart',
    title: '7. Pie Chart of Top Categories',
    description: 'Display percentage distribution of top categorical values',
    id: 'Pie_Chart'
  },
  {
    key: 'linePlot',
    title: '8. Line Plot for Time Series',
    description: 'Show trends for date/time columns',
    id: 'Line_Plot'
  }
];

function DataVisualization({ selectedVisualizations, setSelectedVisualizations, disabled }) {
  const [expandedViz, setExpandedViz] = useState(
    visualizationOptions.reduce((acc, curr) => {
      acc[curr.key] = false;
      return acc;
    }, {})
  );

  const toggleViz = (vizKey) => {
    setExpandedViz(prev => ({
      ...prev,
      [vizKey]: !prev[vizKey]
    }));
  };

  const handleVisualizationSelect = (item) => {
    setSelectedVisualizations(prev =>
      prev.includes(item)
        ? prev.filter(v => v !== item)
        : [...prev, item]
    );
  };

  return (
    <div className={`section-right ${disabled ? 'disabled-section' : ''}`}>
      <h3>Data Visualization</h3>
      <div className="section-content">
        {visualizationOptions.map(({ key, title, description, id }) => (
          <div className="viz-section" key={key}>
            <div 
              className="viz-header" 
              onClick={() => !disabled && toggleViz(key)}
              style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
            >
              <span>{title}</span>
              <span className={`arrow ${expandedViz[key] ? 'down' : 'right'}`}>
                {expandedViz[key] ? '▼' : '▶'}
              </span>
            </div>
            {expandedViz[key] && (
              <div className="viz-items">
                <div className="viz-item">
                  <span>{description}</span>
                  <button
                    className={`select-btn ${selectedVisualizations.includes(id) ? 'selected' : ''}`}
                    onClick={() => !disabled && handleVisualizationSelect(id)}
                    disabled={disabled}
                  >
                    {selectedVisualizations.includes(id) ? 'Selected' : 'Select'}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default DataVisualization;