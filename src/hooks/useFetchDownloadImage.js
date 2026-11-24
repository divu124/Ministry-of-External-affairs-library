import React, { useEffect, useState } from 'react'
import RESTClient from '../services/RESTClient';

export const useFetchDownloadImage = (imageUrl) => {
  const [image, setImage] = useState(undefined);
    const fetchImage = async (encodedUrl) => {
        try {
            const response = await RESTClient.getBlob(`/cms/public/download?src=${encodedUrl}`);
            if (response && response.data) {
                const blob = new Blob([response.data], { type: "image/*" });
                const objectUrl = window.URL.createObjectURL(blob);
                setImage(objectUrl);
            }
        } catch (err) {
            console.error("Error fetching image:", err);
        }
    }

    useEffect(() => {
        if (imageUrl) {
            const encodedUrl = encodeURIComponent(imageUrl);
            fetchImage(encodedUrl);
        }
    }, [imageUrl]);

    return image;
}