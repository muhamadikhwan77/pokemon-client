import { useParams, Outlet, Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Detail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3001/Users/${id}`)
      .then((resp) => resp.json())
      .then((data) => {
        setUser(data);
      })
      .catch((err) => console.log(err));
  }, [id]);

  return (
    <div>
      <h1>Detail page</h1>
      <h2>program :id {id}</h2>
      <pre>{JSON.stringify(user, null, 2)}</pre>
      <hr />
      <nav>
        <Link to="post">post</Link> | <Link to="product">product</Link>
      </nav>
      <Outlet />
    </div>
  );
};

export default Detail;
