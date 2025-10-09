import React from 'react';

function ViewRecordsTable({ records }) {
  return (
    <table>
      <thead>
        <tr><th>Name</th><th>Email</th></tr>
      </thead>
      <tbody>
        {records.map((record, index) => (
          <tr key={index}>
            <td>{record.name}</td>
            <td>{record.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ViewRecordsTable;