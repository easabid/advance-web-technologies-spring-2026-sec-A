import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { PartialUpdateProductDto } from './dto/partial-update-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Products } from './entities/products.entity';

@Injectable()
export class ProductsService {
	constructor(
		@InjectRepository(Products)
		private readonly productsRepo: Repository<Products>,
	) {}

	async create(dto: CreateProductDto) {
		const product = this.productsRepo.create(dto);
		const savedProduct = await this.productsRepo.save(product);

		return { message: 'Product created successfully', data: savedProduct };
	}

	async findAll() {
		const products = await this.productsRepo.find({
			order: { createdAt: 'DESC' },
		});

		return {
			message: 'Products fetched successfully',
			count: products.length,
			data: products,
		};
	}

	async findOne(id: number) {
		const product = await this.productsRepo.findOne({ where: { id } });
		if (!product) {
			throw new NotFoundException(`Product with id ${id} not found`);
		}

		return { message: 'Product fetched successfully', data: product };
	}

	async update(id: number, dto: PartialUpdateProductDto) {
		const product = await this.productsRepo.findOne({ where: { id } });
		if (!product) {
			throw new NotFoundException(`Product with id ${id} not found`);
		}

		Object.assign(product, dto);
		const updated = await this.productsRepo.save(product);

		return { message: 'Product updated successfully', data: updated };
	}

	async replace(id: number, dto: UpdateProductDto) {
		const product = await this.productsRepo.findOne({ where: { id } });
		if (!product) {
			throw new NotFoundException(`Product with id ${id} not found`);
		}

		product.name = dto.name;
		product.description = dto.description ?? null;
		product.price = dto.price;
		product.stock = dto.stock ?? 0;
		product.category = dto.category;
		product.isActive = dto.isActive ?? true;

		const replaced = await this.productsRepo.save(product);
		return { message: 'Product replaced successfully', data: replaced };
	}

	async remove(id: number) {
		const product = await this.productsRepo.findOne({ where: { id } });
		if (!product) {
			throw new NotFoundException(`Product with id ${id} not found`);
		}

		await this.productsRepo.delete(id);
		return { message: 'Product deleted successfully', id };
	}

	async findByCategory(category: string) {
		const products = await this.productsRepo.find({ where: { category } });

		return {
			message: 'Products fetched by category successfully',
			count: products.length,
			data: products,
		};
	}

	async search(keyword: string) {
		const products = await this.productsRepo.find({
			where: { name: ILike(`%${keyword}%`) },
		});

		return {
			message: 'Products searched successfully',
			count: products.length,
			data: products,
		};
	}

	async toggleActive(id: number) {
		const product = await this.productsRepo.findOne({ where: { id } });
		if (!product) {
			throw new NotFoundException(`Product with id ${id} not found`);
		}

		product.isActive = !product.isActive;
		const updated = await this.productsRepo.save(product);

		return { message: 'Product active status toggled successfully', data: updated };
	}
}
