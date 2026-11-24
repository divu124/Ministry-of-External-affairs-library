import { useFetchDownloadImage } from "../hooks/useFetchDownloadImage";

export const ImageRenderer = ({ imageUrl, alt }) => {
  const image = useFetchDownloadImage(imageUrl);

  return (
    <img
      src={image}
      alt={alt}
      className="block w-full h-full object-cover object-center"
    />
  );
};