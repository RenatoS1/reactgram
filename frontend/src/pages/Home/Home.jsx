import "./Home.css";

// components
import LikeContainer from "../../components/LikeContainer/LikeContainer";
import PhotoItem from "../../components/PhotoItem/PhotoItem";
import { Link } from "react-router-dom";

// Hooks
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useResetComponentMessage } from "../../hooks/useResetComponentMessage";

// Redux
import { getPhotos, like } from "../../slices/photoSlice";

const Home = () => {
  const dispatch = useDispatch();
  const resetMessage = useResetComponentMessage(dispatch);

  const { user } = useSelector((state) => state.auth);
  const { photos, loading } = useSelector((state) => state.photo);

  // Load all photos
  useEffect(() => {
    dispatch(getPhotos());
  }, [dispatch]);

  // Like a photo
  const handleLike = (photo) => {
    if (!photo || !photo._id) {
      console.error("Foto inválida:", photo);
      return;
    }

    dispatch(like(photo._id));
    resetMessage();
  };

  if (loading) {
    return <p>Carregando...</p>;
  }

  return (
    <div id="home">
      {photos && photos.length > 0 ? (
        photos.map((photo) => (
          <div key={photo._id} className="photo-container">
            <PhotoItem photo={photo} />
            <LikeContainer 
              photo={photo} 
              user={user} 
              handleLike={() => handleLike(photo)} 
            />
            <Link to={`/photos/${photo._id}`} className="btn">
              Ver mais
            </Link>
          </div>
        ))
      ) : (
        <div className="no-photos">
          <h2>Não há fotos publicadas</h2>
          <Link to={`/users/${user._id}`} className="btn">
            Compartilhe suas fotos
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;