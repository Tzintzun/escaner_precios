import {Dexie, type EntityTable} from "dexie"
import {type Product} from "./tipos"

const db = new Dexie("Productos") as Dexie & {
    products: EntityTable<
        Product,
        "bar_code"
    >
}

db.version(1).stores({
    products:"nombre,presio,&bar_code"
})


export async function nuevo_producto(producto: Product):Promise<Product | Error>{
    try{
        const id = await db.products.add(producto)
        console.log(id)
        if (typeof(id) == "string"){
            return producto
        }
        return new Error("No se pudo registrar al usuario.")
        
    }catch (error){
        return error as Error
    }
}

export async function get_productos() {
    return await db.products.toArray()
}



export {db}