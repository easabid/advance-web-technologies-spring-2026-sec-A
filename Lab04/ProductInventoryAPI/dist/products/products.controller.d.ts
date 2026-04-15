import { CreateProductDto } from './dto/create-product.dto';
import { PartialUpdateProductDto } from './dto/partial-update-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    create(dto: CreateProductDto): Promise<{
        message: string;
        data: import("./entities/products.entity").Products;
    }>;
    findAll(): Promise<{
        message: string;
        count: number;
        data: import("./entities/products.entity").Products[];
    }>;
    search(keyword: string): Promise<{
        message: string;
        count: number;
        data: import("./entities/products.entity").Products[];
    }>;
    findByCategory(category: string): Promise<{
        message: string;
        count: number;
        data: import("./entities/products.entity").Products[];
    }>;
    findOne(id: number): Promise<{
        message: string;
        data: import("./entities/products.entity").Products;
    }>;
    update(id: number, dto: PartialUpdateProductDto): Promise<{
        message: string;
        data: import("./entities/products.entity").Products;
    }>;
    replace(id: number, dto: UpdateProductDto): Promise<{
        message: string;
        data: import("./entities/products.entity").Products;
    }>;
    remove(id: number): Promise<{
        message: string;
        id: number;
    }>;
    toggleActive(id: number): Promise<{
        message: string;
        data: import("./entities/products.entity").Products;
    }>;
}
