import { Button } from "@/components/ui/button"
import { prisma } from "@/lib/prisma"
import Link from "next/link"
import {deleteSnippet} from '@/actions'
export default async function snippetDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}){
const  id  = parseInt((await params).id)
const snippet = await prisma.snippets.findUnique({
  where:{
    id,
  }
})
if(!snippet) return <h1>Snippet not found</h1>

const deleteSnippetAction=deleteSnippet.bind(null,id)

  return <div className="flex flex-col gap-2">
    <div className="flex justify-between items-center p-3">
    <h1 className="font-bold text-xl">{snippet?.title}</h1>
    <div className="flex justify-between gap-1">
      <Link href={`/snippet/${id}/edit`}><Button className="bg-black text-white">Edit</Button></Link>
      <form action={deleteSnippetAction}>
      <Button className="bg-amber-700" variant={"destructive"}>Delete</Button>
      </form>
    </div>
    </div>
    <pre className="bg-gray-200 p-3 rounded border-gray-200">
      <code>{snippet.code}</code>
    </pre>
    
  </div>}