export default function Technology() {
  return (
    <section id="tech" className="container">
      <h2>💻 Technology Learn</h2>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Technology</th>
            <th>Status</th>
            <th>Progress</th>
            <th>Remarks</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>React Native</td>
            <td>Planned</td>
            <td>30%</td>
            <td></td>
          </tr>
          <tr>
            <td>Github Copilot</td>
            <td>Planned</td>
            <td>0%</td>
            <td></td>
          </tr>
        </tbody>
      </table>

      <h3>Add New Technology</h3>
      <input className="form-control" placeholder="Enter technology" />
      <br />
      <button className="btn btn-primary">Add Technology</button>
    </section>
  );
}
