import {
  BadRequestException,
  Body,
	Controller,
	Delete,
	Get,
	Param,
	Patch,
	Post,
	Put,
	UploadedFile,
	UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { mkdirSync } from 'fs';
import { diskStorage } from 'multer';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Controller('course')
export class CourseController {
	constructor(private readonly courseService: CourseService) {}

	@Get()
	getAllCourses() {
		return this.courseService.getAllCourses();
	}

	@Get(':id')
	getCourseById(@Param('id') id: string) {
		return this.courseService.getCourseById(id);
	}

	@Post()
	createCourse(@Body() dto: CreateCourseDto) {
		return this.courseService.createCourse(dto);
	}

	@Put(':id')
	updateCourse(@Param('id') id: string, @Body() dto: UpdateCourseDto) {
		return this.courseService.updateCourse(id, dto);
	}

	@Patch(':id')
	patchCourse(@Param('id') id: string, @Body() dto: UpdateCourseDto) {
		return this.courseService.patchCourse(id, dto);
	}

	@Delete(':id')
	deleteCourse(@Param('id') id: string) {
		return this.courseService.deleteCourse(id);
	}

	@Post(':id/upload')
	@UseInterceptors(
		FileInterceptor('file', {
			storage: diskStorage({
				destination: (_req, _file, cb) => {
					mkdirSync('./uploads', { recursive: true });
					cb(null, './uploads');
				},
				filename: (_req, file, cb) => {
					cb(null, `${Date.now()}-${file.originalname}`);
				},
			}),
			limits: { fileSize: 2 * 1024 * 1024 },
			fileFilter: (_req, file, cb) => {
				const allowed = /\.(jpg|jpeg|png|pdf)$/i.test(file.originalname);
				if (!allowed) {
					cb(
						new BadRequestException(
							'Only .jpg, .jpeg, .png, .pdf files are allowed',
						),
						false,
					);
					return;
				}

				cb(null, true);
			},
		}),
	)
	uploadCourseMaterial(
		@Param('id') id: string,
		@UploadedFile() file: Express.Multer.File,
	) {
		if (!file) {
			throw new BadRequestException('File is required');
		}

		return this.courseService.uploadCourseMaterial(id, file);
	}
}
