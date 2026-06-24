import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/src/components/ui/button"
import { CheckIcon, PencilIcon, TrashIcon } from "lucide-react"
import { ButtonAddTask } from "./_components/button-add-task"
import { redirect } from "next/navigation"
import { prisma } from "@/src/lib/prisma"
import { auth } from "@clerk/nextjs/server" 

export default async function DashboardPage() {

  const { userId } = await auth()

  if (!userId) {
    return redirect("/login")
  }

  const tasks = await prisma.task.findMany({
    where: {
      userId,
    }
  })
  
  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Meus Itens</h1>
        <ButtonAddTask />
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Titulo</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task.id}>
              <TableCell>{task.title}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button variant="outline" size="icon">
                    <CheckIcon />
                  </Button>
                  <Button variant="outline" size="icon">
                    <PencilIcon />
                  </Button>
                  <Button variant="destructive" size="icon">
                    <TrashIcon />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
