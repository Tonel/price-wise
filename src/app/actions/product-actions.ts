'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { db } from '@/lib/firebase';
import { doc, getDoc, setDoc, updateDoc, arrayUnion, getDocs, collection } from 'firebase/firestore';
import { fetchProductFromUrl, getLatestPriceForProduct } from '@/lib/mock-api';
import type { Product } from '@/lib/types';

const urlSchema = z.string().url({ message: "Please enter a valid Amazon URL." });

type FormState = {
    message: string;
    type: 'success' | 'error' | 'idle';
};

export async function addProductByUrl(prevState: FormState, formData: FormData): Promise<FormState> {
    const url = formData.get('url') as string;

    const validatedUrl = urlSchema.safeParse(url);
    if (!validatedUrl.success) {
        return { message: validatedUrl.error.errors[0].message, type: 'error' };
    }

    try {
        const productData = await fetchProductFromUrl(validatedUrl.data);
        if (!productData || !productData.asin) {
            return { message: "Could not find product data for this URL. Please check the link.", type: 'error' };
        }

        const productRef = doc(db, 'products', productData.asin);
        const docSnap = await getDoc(productRef);

        if (docSnap.exists()) {
            return { message: "This product is already being tracked.", type: 'error' };
        }

        await setDoc(productRef, productData);

        revalidatePath('/');
        return { message: `'${productData.title}' has been added successfully!`, type: 'success' };

    } catch (error) {
        console.error("Error adding product:", error);
        return { message: "An unexpected error occurred. Please try again later.", type: 'error' };
    }
}

export async function updateAllPrices() {
    try {
        const productsCol = collection(db, 'products');
        const productSnapshot = await getDocs(productsCol);
        
        const updatePromises = productSnapshot.docs.map(async (docSnapshot) => {
            const product = docSnapshot.data() as Product;
            const newPrice = await getLatestPriceForProduct(product.url);
            
            if (newPrice !== null && product.asin) {
                const productRef = doc(db, 'products', product.asin);
                await updateDoc(productRef, {
                    priceHistory: arrayUnion({
                        price: newPrice,
                        timestamp: Date.now()
                    })
                });
            }
        });

        await Promise.all(updatePromises);
        
        revalidatePath('/');
        revalidatePath('/product/[asin]', 'layout');
    } catch (error) {
        console.error("Error updating prices:", error);
    }
}
