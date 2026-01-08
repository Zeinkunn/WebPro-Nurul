'use server';

import db from './db';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export async function login(prevState: any, formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as any;

    if (!user || user.password !== password) {
        return { message: 'Invalid credentials' };
    }

    // Set session cookie
    console.log("Setting session cookie for user:", user.email);
    (await cookies()).set('session', JSON.stringify({ id: user.id, role: user.role, name: user.name, email: user.email }), {
        httpOnly: true,
        secure: false, // Ensure this works on localhost
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
    });

    return { success: true };
}

export async function logout() {
    (await cookies()).delete('session');
    return { success: true };
}

export async function register(prevState: any, formData: FormData) {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
        db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)').run(name, email, password);
    } catch (error) {
        return { message: 'Email already exists' };
    }

    return { success: true };
}

export async function addProduct(formData: FormData) {
    const title = formData.get('title') as string;
    const price = formData.get('price') as string;
    const category = formData.get('category') as string;
    const image = formData.get('image') as string;
    const description = formData.get('description') as string;

    db.prepare(`
    INSERT INTO products (title, price, category, image, description, rating, reviews)
    VALUES (?, ?, ?, ?, ?, 5.0, 0)
  `).run(title, price, category, image, description);

    revalidatePath('/');
    revalidatePath('/admin');
    return { success: true };
}

export async function deleteProduct(id: number) {
    db.prepare('DELETE FROM products WHERE id = ?').run(id);
    revalidatePath('/');
    revalidatePath('/admin');
}

export async function getProducts() {
    return db.prepare('SELECT * FROM products').all();
}

// User Management
export async function getUsers() {
    return db.prepare('SELECT id, name, email, role FROM users').all();
}

export async function deleteUser(id: number) {
    // 1. Get user's cart
    const cart = db.prepare('SELECT id FROM carts WHERE userId = ?').get(id) as any;

    if (cart) {
        // 2. Delete cart items
        db.prepare('DELETE FROM cart_items WHERE cartId = ?').run(cart.id);
        // 3. Delete cart
        db.prepare('DELETE FROM carts WHERE id = ?').run(cart.id);
    }

    // 4. Delete user
    db.prepare('DELETE FROM users WHERE id = ?').run(id);
    revalidatePath('/admin');
}

// Cart Management
export async function getCart() {
    const sessionCookie = (await cookies()).get('session');
    if (!sessionCookie) {
        console.log("getCart: No session cookie found");
        return [];
    }

    const user = JSON.parse(sessionCookie.value);
    console.log("getCart: Fetching for user", user.id);

    let cart = db.prepare("SELECT id FROM carts WHERE userId = ? AND status = 'active'").get(user.id) as any;

    if (!cart) {
        console.log("getCart: No active cart found for user", user.id);
        return [];
    }

    const items = db.prepare(`
        SELECT ci.*, p.title, p.price, p.image 
        FROM cart_items ci
        JOIN products p ON ci.productId = p.id
        WHERE ci.cartId = ?
    `).all(cart.id);

    // Transform for frontend compatibility if needed, or update frontend to match
    return items.map((item: any) => ({
        id: item.productId, // Frontend expects product ID as 'id' usually, but careful with cart_item id
        cartItemId: item.id,
        title: item.title,
        price: item.price,
        image: item.image,
        quantity: item.quantity,
        selected: Boolean(item.selected)
    }));
}

export async function addToCart(productId: number) {
    const sessionCookie = (await cookies()).get('session');
    if (!sessionCookie) {
        console.log("addToCart: No session");
        return { message: 'Silakan login terlebih dahulu' };
    }

    const user = JSON.parse(sessionCookie.value);
    console.log("addToCart: Processing for user", user.id, "product", productId);

    // Get or Create Cart
    let cart = db.prepare("SELECT id FROM carts WHERE userId = ? AND status = 'active'").get(user.id) as any;

    if (!cart) {
        const info = db.prepare("INSERT INTO carts (userId, status) VALUES (?, 'active')").run(user.id);
        cart = { id: info.lastInsertRowid };
    }

    // Check if item exists
    const existing = db.prepare('SELECT * FROM cart_items WHERE cartId = ? AND productId = ?').get(cart.id, productId) as any;

    if (existing) {
        db.prepare('UPDATE cart_items SET quantity = quantity + 1 WHERE id = ?').run(existing.id);
    } else {
        db.prepare('INSERT INTO cart_items (cartId, productId, quantity) VALUES (?, ?, 1)').run(cart.id, productId);
    }

    revalidatePath('/');
    return { success: true };
}

export async function updateCartItem(productId: number, quantity: number) {
    // Note: This logic assumes we find the item by product Id for the current user's active cart
    const sessionCookie = (await cookies()).get('session');
    if (!sessionCookie) return;
    const user = JSON.parse(sessionCookie.value);

    const cart = db.prepare("SELECT id FROM carts WHERE userId = ? AND status = 'active'").get(user.id) as any;
    if (!cart) return;

    if (quantity < 1) {
        db.prepare('DELETE FROM cart_items WHERE cartId = ? AND productId = ?').run(cart.id, productId);
    } else {
        db.prepare('UPDATE cart_items SET quantity = ? WHERE cartId = ? AND productId = ?').run(quantity, cart.id, productId);
    }
    revalidatePath('/');
}

export async function deleteCartItem(productId: number) {
    const sessionCookie = (await cookies()).get('session');
    if (!sessionCookie) return;
    const user = JSON.parse(sessionCookie.value);

    const cart = db.prepare("SELECT id FROM carts WHERE userId = ? AND status = 'active'").get(user.id) as any;
    if (!cart) return;

    db.prepare('DELETE FROM cart_items WHERE cartId = ? AND productId = ?').run(cart.id, productId);
    revalidatePath('/');
}
