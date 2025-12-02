import "./LikeContainer.css"


import { BsHeart, BsHeartFill } from "react-icons/bs"

const LikeContainer = ({ photo, user, handleLike}) => {

    // Verificar se a foto existe
  if (!photo) {
    return null;
  }

  // Verificar se o usuário já curtiu a foto
  const isLiked = photo.likes && user && photo.likes.includes(user._id);

  return (
    <div className="like">
      {isLiked ? (
        <BsHeartFill className="like-icon" onClick={handleLike} />
      ) : (
        <BsHeart className="like-icon" onClick={handleLike} />
      )}
      <p>{photo.likes ? photo.likes.length : 0} {photo.likes && photo.likes.length === 0 || photo.likes.length === 1 ? "like" : "likes"}</p>
    </div>
  )
}

export default LikeContainer