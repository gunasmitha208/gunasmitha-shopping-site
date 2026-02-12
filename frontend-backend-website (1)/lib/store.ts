// In-memory data store (resets on server restart)

export interface User {
  id: string
  name: string
  email: string
  password: string
}

export interface Product {
  id: string
  name: string
  price: number
  description: string
  category: string
  image: string
  createdAt: string
}

// In-memory users
const users: User[] = []

// In-memory products with seed data
const products: Product[] = [
  {
    id: "p1",
    name: "Wireless Headphones",
    price: 149.99,
    description: "Premium noise-cancelling wireless headphones with 40-hour battery life and studio-quality sound.",
    category: "accessories",
    image: "/images/product-1.jpg",
    createdAt: new Date().toISOString(),
  },
  {
    id: "p2",
    name: "Leather Backpack",
    price: 219.99,
    description: "Handcrafted full-grain leather backpack with padded laptop compartment and brass hardware.",
    category: "bags",
    image: "/images/product-2.jpg",
    createdAt: new Date().toISOString(),
  },
  {
    id: "p3",
    name: "Ceramic Mug",
    price: 34.99,
    description: "Hand-thrown ceramic mug with a matte finish and comfortable ergonomic handle.",
    category: "home",
    image: "/images/product-3.jpg",
    createdAt: new Date().toISOString(),
  },
  {
    id: "p4",
    name: "Classic Wristwatch",
    price: 289.99,
    description: "Swiss-movement wristwatch with sapphire crystal face and Italian leather strap.",
    category: "watches",
    image: "/images/product-4.jpg",
    createdAt: new Date().toISOString(),
  },
  {
    id: "p5",
    name: "Designer Sunglasses",
    price: 179.99,
    description: "Polarized UV400 sunglasses with acetate frames and titanium temple tips.",
    category: "accessories",
    image: "/images/product-5.jpg",
    createdAt: new Date().toISOString(),
  },
  {
    id: "p6",
    name: "Leather Wallet",
    price: 89.99,
    description: "Slim bi-fold wallet crafted from premium vegetable-tanned leather with RFID protection.",
    category: "accessories",
    image: "/images/product-6.jpg",
    createdAt: new Date().toISOString(),
  },
]

let productIdCounter = 7

// User functions
export function findUserByEmail(email: string): User | undefined {
  return users.find((u) => u.email === email)
}

export function createUser(name: string, email: string, password: string): User {
  const user: User = {
    id: "u" + Date.now(),
    name,
    email,
    password,
  }
  users.push(user)
  return user
}

// Product functions
export function getAllProducts(): Product[] {
  return [...products].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function addProduct(data: Omit<Product, "id" | "createdAt">): Product {
  const product: Product = {
    ...data,
    id: "p" + productIdCounter++,
    createdAt: new Date().toISOString(),
  }
  products.push(product)
  return product
}

export function deleteProduct(id: string): boolean {
  const index = products.findIndex((p) => p.id === id)
  if (index === -1) return false
  products.splice(index, 1)
  return true
}
