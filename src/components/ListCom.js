import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { memberListThunk } from "../service/authThunk";

const ListCom = () => {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state) => state.memberData);

  useEffect(() => {
    dispatch(memberListThunk());
  }, [dispatch]);

  if (loading) return <div>loading...</div>;

  return (
    <div style={{ paddingTop: "120px", width: "600px", margin: "0 auto" }}>
      <h3>LIST</h3>
      <ul>
        {list.map((m, idx) => (
          <li key={idx}>
            아이디: {m.username} / 비밀번호: {m.password} / ROLE: {m.role}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListCom;
