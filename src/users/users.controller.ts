import { BadRequestException, Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
@Controller('users')
export class UsersController {
    @Post('uploadavatar')
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: './uploads',
                filename: (req, file, cb) => {
                    const uniqueName =
                        Date.now() + '-' + file.originalname;

                    cb(null, uniqueName);
                },
            }),
        }),
    )
    uploadAvatar(@UploadedFile() file?: Express.Multer.File) {
        if (!file) {
            throw new BadRequestException('Please upload a file with field name "file"');
        }

        return {
            message: 'File uploaded successfully',
            originalName: file.originalname,
            mimeType: file.mimetype,
            size: file.size,
        };
    }

}
