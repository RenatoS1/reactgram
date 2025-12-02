import "./Photo.css";

import { uploads } from "../../utils/config";

// Components
import Message from "../../components/Mensagens/Message";
import { Link, useParams } from "react-router-dom";
import PhotoItem from "../../components/PhotoItem/PhotoItem";

// Hooks
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useResetComponentMessage } from "../../hooks/useResetComponentMessage";

// Redux
import { comment, getPhoto, like } from "../../slices/photoSlice";
import LikeContainer from "../../components/LikeContainer/LikeContainer";

const Photo = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  const resetMessage = useResetComponentMessage(dispatch);

  const { user } = useSelector((state) => state.auth);

  const { photo, loading, error, message } = useSelector(
    (state) => state.photo
  );

  // comentários
  const [commentText, setCommentText] = useState("");

  // Load photo data
  useEffect(() => {
    dispatch(getPhoto(id));
  }, [dispatch, id]);

  // Insert a like
  const handleLike = () => {
    // Dispatch the like action
    dispatch(like(photo._id));

    resetMessage();
  };

  // Insert a comment
  const handleComment = (e) => {
    e.preventDefault();

    const commentData = {
      comment: commentText,
      id: photo._id,
    };

    // Dispatch the comment action
    dispatch(comment(commentData));

    setCommentText("");

    resetMessage();
  };

  if (loading) {
    return <p>Carregando...</p>;
  }

  return (
    <div id="photo">
      <PhotoItem photo={photo} />
      <LikeContainer photo={photo} user={user} handleLike={handleLike} />
      <div className="message-container">
        {error && <Message msg={error} type="error" />}
        {message && <Message msg={message} type="success" />}
      </div>
      <div className="comments">
        {photo.comments && (
        <>
          <h3>Comentários: ({photo.comments?.length || 0})</h3>
          <form onSubmit={handleComment}>
            <input
              type="text"
              placeholder="Insira o seu comentário..."
              onChange={(e) => setCommentText(e.target.value)}
              value={commentText || ""}
            />
            <input type="submit" value="Comentar" />
          </form>
          {photo.comments.length === 0 && <p>Não há comentários ainda...</p>}
          {photo.comments.map((comment) => (
            <div className="comment" key={comment.comment}>
              <div className="author">
                {comment.userImage && (
                  <img
                    src={`${uploads}/users/${comment.userImage}`}
                    alt={comment.userName}
                  />
                )}
                <Link to={`/users/${comment.userId}`}>{comment.userName}</Link>
              </div>
              <p>{comment.comment}</p>
            </div>
            
          ))}
        </>
        )}
      </div>
    </div>
  );
};

export default Photo;
