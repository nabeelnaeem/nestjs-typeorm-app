// src/modules/products/products.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  ValidationPipe,
  Query,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto, UpdateProductDto } from './dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // POST /products
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body(ValidationPipe) createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  // GET /products
  @Get()
  findAll(@Query('available') available?: string) {
    // If ?available=true query parameter is provided
    if (available === 'true') {
      return this.productsService.findAvailable();
    }
    return this.productsService.findAll();
  }

  // GET /products/category/:category
  @Get('category/:category')
  findByCategory(@Param('category') category: string) {
    return this.productsService.findByCategory(category);
  }

  // GET /products/sku/:sku
  @Get('sku/:sku')
  findBySku(@Param('sku') sku: string) {
    return this.productsService.findBySku(sku);
  }

  // GET /products/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  // PATCH /products/:id
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body(ValidationPipe) updateProductDto: UpdateProductDto,
  ) {
    return this.productsService.update(id, updateProductDto);
  }

  // PATCH /products/:id/stock
  @Patch(':id/stock')
  adjustStock(
    @Param('id') id: string,
    @Body('quantity', ValidationPipe) quantity: number,
  ) {
    return this.productsService.adjustStock(id, quantity);
  }

  // DELETE /products/:id
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
}

// @Query('available') - Read query parameters (e.g., ?available=true)
// Route ordering matters: category/:category must come before :id
// @Body('quantity') - Extract single field from request body