import {useEffect, useState} from 'react';
import api from '../api';
import Header from '../Components/Header';
import Table from '../Components/Table';

function Home() {
  const [data, setData] = useState(null);
  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    setIsFetching(true);

    api
      .get('/tasks')
      .then((response) => setData(response.data))
      .catch((error) => console.log(error))
      .finally(() => setIsFetching(false));
  }, []);

  if (isFetching) return <>Fetching!</>;

  return (
    <>
      <Header text="Task Manager" />

      <div className="flex justify-center mt-5">
        {!isFetching && data?.length == 0 && (
          <p>There are no tasks at this moment</p>
        )}
        {data?.length > 0 && <Table tasks={data} />}
      </div>
    </>
  );
}

export default Home;
