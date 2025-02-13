import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { ProductDetail } from "@/types/product";

import { AplicacionType, CategoriaType, PresentacionType } from "@/types/product";
interface productRequest {
  id: number;
  name: string;
}

export async function GET(req: Request) {
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "data",
      "products.json"
    );
    console.log("filePath", filePath);
    const fileContents = fs.readFileSync(filePath, "utf8");
    const products = JSON.parse(fileContents);
  
    return NextResponse.json({
      success: true,
      tipo: "success",
      data: products,
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      tipo: "error",
      message: "Error obteniendo productos: " + error,
    });
  }
}
