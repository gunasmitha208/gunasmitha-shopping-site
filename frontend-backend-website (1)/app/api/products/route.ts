import { NextRequest, NextResponse } from "next/server"
import { getAllProducts, addProduct, deleteProduct } from "@/lib/store"

export async function GET() {
  const products = getAllProducts()
  return NextResponse.json({ products })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, price, description, category, image } = body

    if (!name || price === undefined || !description || !category) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 })
    }

    if (Number(price) <= 0) {
      return NextResponse.json({ error: "Price must be greater than zero." }, { status: 400 })
    }

    const product = addProduct({
      name: name.trim(),
      price: Number(price),
      description: description.trim(),
      category,
      image: image || "/images/product-1.jpg",
    })

    return NextResponse.json({ product })
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")

  if (!id) {
    return NextResponse.json({ error: "Product ID is required." }, { status: 400 })
  }

  const deleted = deleteProduct(id)
  if (!deleted) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 })
  }

  return NextResponse.json({ success: true })
}
