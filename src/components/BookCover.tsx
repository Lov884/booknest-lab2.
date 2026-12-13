import { useState } from "react";
import { getCoverUrl, getGenreColor } from "../covers";

interface BookCoverProps {
  id: number;
  title: string;
  author: string;
  genre: string;
}

function BookCover({ id, title, author, genre }: BookCoverProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const coverUrl = getCoverUrl(id);

  return (
    <div className="cover" style={{ backgroundColor: getGenreColor(genre) }}>
      <span className="cover-title">{title}</span>
      <span className="cover-author">{author}</span>
      {coverUrl && !imageFailed && (
        <img
          className="cover-img"
          src={coverUrl}
          alt={`Cover of ${title}`}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  );
}

export default BookCover;