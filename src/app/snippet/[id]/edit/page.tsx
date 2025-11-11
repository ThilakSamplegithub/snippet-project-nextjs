import EditSnippetForm from "@/components/editSnippetForm"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { prisma } from "@/lib/prisma"
import { Editor } from "@monaco-editor/react"

export default async function editSnippetPage({params}:any){
const id=parseInt((await params).id)
const snippet= await prisma.snippets.findUnique({
    where:{id}
})

if(!snippet) return <h1>No Snippet code found</h1>

return <div>
    <EditSnippetForm snippet={snippet}/>
</div>
}