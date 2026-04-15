import { Body, Controller, Get, HttpCode, Param, Patch, Post, Delete } from "@nestjs/common";
import { ItemService } from "./item.service";
import { CreateItemDto } from "./dto/create-item.dto";

@Controller("Items")
export class ItemController{
  constructor(private itemService: ItemService){

  }
  @HttpCode(201)
  @Get("get_all_items")
  getItems(){
    return this.itemService.getItems()
  }

  @HttpCode(200)
  @Post("add_item")
  addItem(@Body() dto: CreateItemDto){
    return this.itemService.addItem(dto)
  }

  @HttpCode(200)
  @Get("get_one_item/:id")
  getOneItem(@Param("id") id: string){
    return this.itemService.getOneItem(+id)
  }

  @HttpCode(200)
  @Patch("update_item/:id")
  updateItem(@Param("id") id: string, @Body() dto: Partial<CreateItemDto>){
    return this.itemService.updateItem(+id, dto)
  }

  @HttpCode(200)
  @Delete("delete_item/:id")
  deleteItem(@Param("id") id: string){
    return this.itemService.deleteItem(+id)
  }
}  