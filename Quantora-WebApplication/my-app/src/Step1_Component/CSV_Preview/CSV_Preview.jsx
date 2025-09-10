import React from 'react';
import './CSV_Preview.css';

function CSVPreview({ csvPreview, showPreview, setShowPreview }) {
  if (!csvPreview || csvPreview.length === 0) return null;

  return (
    <div className="csv-preview-section">
      <div className="preview-header">
        <h4>📊 CSV Preview</h4>
        <button
          className="toggle-btn"
          onClick={() => setShowPreview(!showPreview)}
        >
          {showPreview ? 'Hide Preview' : 'Show Preview'}
        </button>
      </div>

      {showPreview && (
        <div className="table-container">
          <div className="scrollable-table">
            <table>
              <thead>
                <tr>
                  {csvPreview[0]?.map((header, idx) => (
                    <th key={idx}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {csvPreview.slice(1, 51).map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, i) => (
                      <td key={i}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="preview-footer">
            Showing {Math.min(csvPreview.length - 1, 50)} of {csvPreview.length - 1} rows
          </div>
        </div>
      )}
    </div>
  );
}

export default CSVPreview;