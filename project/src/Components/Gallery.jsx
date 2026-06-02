import axios from "axios";
import { useState } from "react";
   



function Gallery() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const searchImages = async () => {
    if (!query.trim()) {
      setMessage("Please enter a search term");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await axios.get(
        "https://api.unsplash.com/search/photos",
        {
          params: {
            query,
            per_page: 30,
          },
          headers: {
            Authorization: `Client-ID ${import.meta.env.VITE_Ajmal}`,
          },
        }
      );

      setImages(response.data.results);

      if (response.data.results.length === 0) {
        setMessage("No images found 😢");
      }
    } catch (error) {
      setMessage("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Image Search App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search anything..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button onClick={searchImages}>Search</button>
      </div>

      {loading && <h2 className="msg">Loading...</h2>}

      {message && <h2 className="msg">{message}</h2>}

      <div className="image-grid">
        {images.map((image) => (
          <div className="card" key={image.id}>
            <img
              src={image.urls.small}
              alt={image.alt_description}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;