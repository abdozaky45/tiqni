import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common'
import { v2 as Cloudinary, UploadApiResponse } from 'cloudinary'
import { CLOUDINARY } from './cloudinary.provider'

@Injectable()
export class UploadService {
  constructor(@Inject(CLOUDINARY) private readonly cloudinary: typeof Cloudinary) {}

  uploadBuffer(buffer: Buffer, folder = 'tiqni'): Promise<UploadApiResponse> {
    return new Promise((resolve, reject) => {
      const stream = this.cloudinary.uploader.upload_stream(
        { folder, resource_type: 'image' },
        (err, result) => {
          if (err || !result) {
            reject(new InternalServerErrorException(err?.message || 'Upload failed'))
            return
          }
          resolve(result)
        },
      )
      stream.end(buffer)
    })
  }
}
