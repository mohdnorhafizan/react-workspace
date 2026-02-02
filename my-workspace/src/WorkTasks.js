import { useState } from 'react';

function Company({ name, tasks }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <li
        className="list-group-item"
        onClick={() => setOpen(!open)}
        style={{ cursor: 'pointer' }}
      >
        <strong>{name}</strong>
        <span className="pull-right glyphicon glyphicon-chevron-down"></span>
      </li>

      {open &&
        tasks.map((task, i) => (
          <li key={i} className="list-group-item">
            <input type="checkbox" /> {task}
          </li>
        ))}
    </>
  );
}

export default function WorkTasks() {
  return (
    <section id="work" className="container section-alt">
      <div className="row">
        <div className="col-md-6">
          <h2>📋 Work Tasks</h2>

          <ul className="list-group">
            <Company
              name="AmBank"
              tasks={[
                'Fix production bug',
                'VAPT remediation',
                '8th Feb EAI renew password',
              ]}
            />

            <Company name="Maxis" tasks={['Wi-Fi Status Up Async']} />

            <Company
              name="GlobeOSS"
              tasks={['Justify benefit of Github Copilot']}
            />
          </ul>
        </div>

        <div className="col-md-6">
          <h3>Add New Task</h3>
          <input className="form-control" placeholder="Enter task" />
          <br />
          <button className="btn btn-primary">Add Task</button>
        </div>
      </div>
    </section>
  );
}
