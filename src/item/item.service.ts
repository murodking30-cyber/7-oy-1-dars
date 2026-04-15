import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateItemDto } from "./dto/create-item.dto";

@Injectable()
export class ItemService{
  private Items: any = [
    {
      id: 1,
      title: "Nima"
    },
    {
      id: 2,
      title: "nima gap"
    }
  ]

  getItems(){
    return this.Items
  }

  addItem(dto: CreateItemDto){
    this.Items.push(dto)
    return 'Created'
  }

  getOneItem(id: number){
    const foundedItem = this.Items.find(itemcha => itemcha.id === id)

    if(!foundedItem) throw new NotFoundException();

    return foundedItem
  }

  updateItem(id: number, dto: Partial<CreateItemDto>){
     const foundedItem = this.Items.findIndex(item => item.id === id)

    if(!foundedItem) throw new NotFoundException()

    this.Items[foundedItem] = dto
    return "Updated"
  }

  deleteItem(id: number){
     const foundedItem = this.Items.findIndex(item => item.id === id)

    if(!foundedItem) throw new NotFoundException()

    this.Items.splice(foundedItem, 1)
    return "Deleted"
  }
}