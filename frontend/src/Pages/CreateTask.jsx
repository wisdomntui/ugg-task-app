import {useState} from 'react';
import Header from '../Components/Header';
import api from '../api';
import {toast} from 'react-toastify';
import {useNavigate} from 'react-router-dom';

function CreateTask() {
  const [title, setTitle] = useState('');
  const [completed, setCompleted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    // Set payload
    const payload = {
      title,
      completed,
    };

    // Post to endpoint
    api
      .post('/tasks', payload)
      .then((response) => handleSuccess(response.data))
      .catch((error) => handleError(error.response))
      .finally(() => setIsSubmitting(false));
  };

  const handleSuccess = (data) => {
    toast.success(data.message);
    navigate('/home');
  };

  const handleError = (response) => {
    toast.error(response?.data?.message);
  };

  return (
    <>
      <Header text="Create a new Task" />
      <div className="flex justify-center mt-5 border rounded-md border-slate-200">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 py-5">
          <div className="flex gap-2">
            <label>Title</label>
            <input
              type="text"
              className="border border rounded-md border-slate-200"
              name="title"
              value={title}
              onInput={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <label>Completed</label>
            <div>
              <label>False</label>
              <input
                type="radio"
                value={false}
                onChange={() => setCompleted(false)}
                checked
              />
            </div>
            <div>
              <label>True</label>
              <input
                type="radio"
                value={true}
                onChange={() => setCompleted(true)}
              />
            </div>
          </div>
          <div>
            <button
              type="submit"
              className="bg-teal-50 p-2 text-sm border-teal-200 rounded-md"
              disabled={isSubmitting}
            >
              Create task
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default CreateTask;
