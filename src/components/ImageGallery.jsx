import { useEffect, useState } from "react";
import api from "../api/axios";

const ImageGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("https://picsum.photos/v2/list?page=1&limit=6")
      .then(res => setImages(res.data))
      .catch(() => setError("Failed to load images"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading images...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ display: "flex", gap: "10px" }}>
      {images.map(img => (
        <img key={img.id} src={img.download_url} width="150" />
      ))}
    </div>
  );
};

export default ImageGallery;