import { uploadDocument } from "@/api/upload.api";

class UploadService {

    upload(file: File) {
        return uploadDocument(file);
    }

}

export default new UploadService();