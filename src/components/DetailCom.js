import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { deleteThunk } from "../service/authThunk";
import { updateThunk } from "../service/authThunk";

const DetailCom = () => {
  const { username } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onDelete = () => {
    dispatch(deleteThunk(username)).then(() => {
      navigate("/list");
    });
  };

  const onUpdate = () => {
  dispatch(
    updateThunk({
      username: username,
      password: "111",  
      role: "USER",
    })
  ).then(() => {
    navigate(`/detail/${username}`); 
  });
};

  return (
    <>
      <h3>개인정보</h3>
      <div>username : {username}</div>
      <button onClick={onDelete}>삭제</button>
      <button onClick={onUpdate}>수정</button>
    </>
  );
};

export default DetailCom;
