

import React from "react";
import "./Table.css";

function Table({ columns, selectedTargetColumn = '', onSelectTargetColumn }) {

  const handleSelect = (index) => {
    const colName = columns[index].columnName;
    
    if (selectedTargetColumn === colName) {
      // If clicking the already selected column, deselect it
      onSelectTargetColumn('');
    } else {
      // Select the new column
      onSelectTargetColumn(colName);
    }
  };

  return (
    <div className="data-selection-container">
      <div className="scrollable-table-container">
        <table className="data-table">
          <thead>
            <tr className="table-header-row">
              <th className="column-header">Column Name</th>
              <th className="column-header">Data Type</th>
              <th className="action-header">Action</th>
            </tr>
          </thead>
          <tbody>
            {columns.map((col, idx) => {
              const isSelected = selectedTargetColumn === col.columnName;
              return (
                <tr
                  key={`${col.columnName}-${idx}`}
                  className={`table-data-row ${isSelected ? "row-selected" : ""}`}
                >
                  <td className="column-name-cell">{col.columnName}</td>
                  <td className="data-type-cell">{col.dataType}</td>
                  <td className="action-cell">
                    <button
                      className={`selection-button ${isSelected ? "selected" : ""}`}
                      onClick={() => handleSelect(idx)}
                    >
                      {isSelected ? (
                        <>
                          <span className="check-icon">✓</span> Selected
                        </>
                      ) : (
                        "Select"
                      )}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="selected-columns-display">
        <h4>Selected Target Column:</h4>
        {selectedTargetColumn ? (
          <p>{selectedTargetColumn}</p>
        ) : (
          <p>None selected</p>
        )}
      </div>
    </div>
  );
}

export default Table;