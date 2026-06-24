"use server"
import { auth } from "@clerk/nextjs/server"
import { prisma } from "../lib/prisma"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"


export async function addTask(title: string){
    const { userId } = await auth()

    if (!userId) {
        return redirect("/login")
    }
    await prisma.task.create({
        data: {
            title,
            userId,
        }
    })

    revalidatePath("/dashboard")

}