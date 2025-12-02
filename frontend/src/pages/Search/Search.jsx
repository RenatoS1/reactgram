import "./Search.css";

// HOOKS
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useResetComponentMessage } from "../../hooks/useResetComponentMessage";
import { useQuery } from "../../hooks/useQuery";
// COMPONENTS
import LikeContainer from "../../components/LikeContainer/LikeContainer";
import PhotoItem from "../../components/PhotoItem/PhotoItem";
// REDUX
import { Link } from "react-router-dom";
import { like, searchPhotos } from "../../slices/photoSlice";

const Search = () => {
  const query = useQuery();
  const search = query.get("query");

  const dispatch = useDispatch();

  const resetMessage = useResetComponentMessage(dispatch);

  const { user } = useSelector((state) => state.auth);
  const { photos, loading } = useSelector((state) => state.photo);

  // Load search photos
  useEffect(() => {
    dispatch(searchPhotos(search));
  }, [dispatch, search]);

  // Like a photo
  const handleLike = (photo) => {
    dispatch(like(photo._id));
    resetMessage();
  };

  if (loading) {
    return <p>Carregando...</p>;
  }

  return (
    <div id="search">
      <h2>Você está buscando por: {search}</h2>
      {photos &&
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
        ))} 
        {photos && photos.length === 0 && (
            <h3 className="no-photos">
                Não foram encontradas fotos com esse título!
            </h3>

        )}
    </div>
  );
};

export default Search;
