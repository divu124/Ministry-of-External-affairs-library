import RESTClient from "./RESTClient";

export default class FileService {
    static async download(baseURL) {
        try {
            const response = await RESTClient.getBlob("home/download?src=" + encodeURIComponent(baseURL));
            let fileName = "download";
            const contentDisposition = response.headers["content-disposition"];

            if (contentDisposition) {
                const match = contentDisposition.match(/filename\*?=(?:UTF-8'')?"?([^";]+)/);
                if (match && match[1]) {
                    fileName = decodeURIComponent(match[1]);
                }
            }
            const headers = response.headers;
            const blob = new Blob([response.data], { type: headers["content-type"] });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.log("ERROR: ", error.response);
        }

    }
}