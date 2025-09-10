import { useEffect, useState } from 'react';

function CsvViewer() {
  const [csvData, setCsvData] = useState([]);
  function Fetch_Data()
  {
    // res - backend thi je response ave a res ma store
    // automatic fetch data not need to any butto press and then fetched data

        fetch('http://localhost:5000/download').then((res) => res.text()).then((text) => 
        {

            const rows = text.split('\n');
            const parsed = rows.map((row) => row.split(','));
            setCsvData(parsed);

        }).catch((err) => console.error('Failed to fetch CSV:', err));
  }

  useEffect(Fetch_Data, []);

  return (
    <div>
      <h2>CSV Preview</h2>
      <table border="1">
        <tbody>
        {
            // key like matrix jevu kam kere badha data ne proper index ape.
            
            csvData.map((row, i) => 
                (
                    // Fethc all row and define index for perticuler column
                    <tr key={i}>
                        {
                            row.map((item, j) => 
                                (
                                    // Fetch all item on row and define index for particuler item
                                    <td key={j}>{item}</td>
                                ))
                        }
                    </tr>
                ))
        }
        </tbody>
      </table>
    </div>
  );
}

export default CsvViewer;
