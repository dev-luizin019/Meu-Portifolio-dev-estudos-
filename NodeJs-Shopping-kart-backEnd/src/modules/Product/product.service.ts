import { HttpError } from "../../errors/HttpError";
import { builImageUrl, deleteFileExists } from "../../uploadFunctions/functions";
import { Type } from "../Type/type.model";
import { Product, productData } from "./product.model";
import { productSchema, updateProduct } from "./product.schema";

export const productService = {
  getAll: async () => {
    const getProducts = await Product.getAll();
    if (!getProducts) {
      throw new HttpError(404, "Nenhum produto encontrado");
    }

      getProducts.forEach(item => item.image = builImageUrl(item.image))
    return getProducts;
  },
  save: async (data: productData, fileName: string) => {
    try {
       if( fileName === 'undefined' || fileName === '' || !fileName || fileName === undefined){
        throw new HttpError(422, 'Imagem do produto obrigatória')
      }
      const validateProduct = productSchema.safeParse(data);

      if (!validateProduct.success) {
        throw new HttpError(422, `${validateProduct.error.issues[0].message}`);
      }
      const typeId = Number(validateProduct.data.type.id);
      if (typeId) {
        const check = await cehckType(typeId);
        if (!check) {
          throw new HttpError(404, `"Type" não encontrado`);
        }
      }
      validateProduct.data!.image = fileName
      const product = new Product(validateProduct.data);
      const newProduct = await product.save();
      return newProduct;
    } catch (error) {
      deleteFileExists(fileName)
      throw new HttpError(500, ` ${error}`);
    }
  },
  getById: async (id: number) => {
    const product = await productExists(id)
    
    product.image = builImageUrl(product.image)
    return product;
  },
  update: async (id: number, data: productData, fileName: string| undefined) => {
    const checkProdut = await productExists(id)
    const validateProduct = updateProduct.safeParse(data);
    if (!validateProduct.success) {
      throw new HttpError(422, `${validateProduct.error.issues[0].message}`);
    }
    const product:any = {
      title: data.title,
      content: data.content,
      price: data.price,
      stockQuantity: data.quantity,
      image: fileName
    }

    if(validateProduct.data.type?.id){
      const check = await cehckType(validateProduct.data.type?.id);
        if (!check) {
          throw new HttpError(404, `"Type" não encontrado`);
        }
      product.type = {connect: {id: validateProduct.data.type?.id}}
    } else {
      product.type = { create: {name: validateProduct.data.type?.name} }
    }
    if(fileName){
      
    }
    const update = await Product.update(id, product);
    if (!update) {
      deleteFileExists(fileName)
      throw new HttpError(401, `Erro ao fazer update de produto`);
    }
    if(fileName && checkProdut){
      deleteFileExists(checkProdut.image)
    }
    return update;
  },
  delete: async (id: number) => {
    const checkProdut = await productExists(id)
    const del = await Product.delete(id);
    
    if (!del) {
      throw new HttpError(401, `Erro ao deletar produto`);
    }
    deleteFileExists(checkProdut.image)
    return del;
  },
  isAtive: async (id: number)=> {
    const checkProdut = await productExists(id)
    const ative = checkProdut.isActive === true ? false : true 
    const product = Product.isInative(id, ative)
    return product
  },
  search: async () => {},
};

async function productExists(id: number) {
  const productExists = await Product.getById(id)
  if(!productExists){
          throw new HttpError(404, `Produto não encontrado`);
  }
  return productExists;
}

async function cehckType(id: number) {
  const type = await Type.checkType(Number(id));
  return type;
}
