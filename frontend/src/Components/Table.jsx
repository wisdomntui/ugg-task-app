function Table({tasks}) {
  return (
    <div className="border rounded-md border-slate-200">
      <table>
        <thead className="border border-slate-200">
          <tr>
            <td className="p-3">S/N</td>
            <td className="border-x border-slate-200 px-3">Title</td>
            <td className="border-x border-slate-200 px-3">Completed</td>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task, key) => (
            <>
              <tr>
                <td className="p-3">{key + 1}</td>
                <td className="border-x border-slate-200 px-3">{task.title}</td>
                <td className="border-x border-slate-200 px-3">
                  {task.completed ? 'True' : 'False'}
                </td>
              </tr>
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
