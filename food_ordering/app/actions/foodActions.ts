"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

/* =========================
   GET ALL FOODS
========================= */

export async function getFoods() {
  try {
    return await prisma.foods.findMany({ orderBy: { food_id: "asc" } });
  } catch (error) {
    console.error(error);
    return [];
  }
}

/* =========================
   SEARCH FOOD
========================= */

export async function searchFoods(searchTerm: string) {
  try {
    return await prisma.foods.findMany({
      where: { food_name: { contains: searchTerm, mode: "insensitive" } },
      orderBy: { food_id: "asc" },
    });
  } catch (error) {
    console.error(error);
    return [];
  }
}

/* =========================
   FILTER BY CATEGORY
========================= */

export async function filterFoods(category: string) {
  try {
    return await prisma.foods.findMany({
      where: { category },
      orderBy: { food_id: "asc" },
    });
  } catch (error) {
    console.error(error);
    return [];
  }
}

/* =========================
   SORT PRICE LOW TO HIGH
========================= */

export async function sortLowToHigh() {
  try {
    return await prisma.foods.findMany({ orderBy: { price: "asc" } });
  } catch (error) {
    console.error(error);
    return [];
  }
}

/* =========================
   SORT PRICE HIGH TO LOW
========================= */

export async function sortHighToLow() {
  try {
    return await prisma.foods.findMany({ orderBy: { price: "desc" } });
  } catch (error) {
    console.error(error);
    return [];
  }
}

/* =========================
   ADD FOOD
========================= */

export async function addFood(formData: FormData) {
  try {
    await prisma.foods.create({
      data: {
        food_name: formData.get("food_name") as string,
        price: parseFloat(formData.get("price") as string),
        description: formData.get("description") as string,
        category: formData.get("category") as string,
      },
    });
    revalidatePath("/");
  } catch (error) {
    console.error(error);
  }
}

/* =========================
   DELETE FOOD
========================= */

export async function deleteFood(food_id: number) {
  try {
    await prisma.foods.delete({ where: { food_id } });
    revalidatePath("/");
  } catch (error) {
    console.error(error);
  }
}

/* =========================
   GET FOOD BY ID
========================= */

export async function getFoodById(food_id: number) {
  try {
    return await prisma.foods.findUnique({ where: { food_id } });
  } catch (error) {
    console.error(error);
    return null;
  }
}

/* =========================
   UPDATE FOOD
========================= */

export async function updateFood(formData: FormData) {
  try {
    await prisma.foods.update({
      where: { food_id: parseInt(formData.get("food_id") as string) },
      data: {
        food_name: formData.get("food_name") as string,
        price: parseFloat(formData.get("price") as string),
        description: formData.get("description") as string,
        category: formData.get("category") as string,
      },
    });
    revalidatePath("/");
  } catch (error) {
    console.error(error);
  }
}
