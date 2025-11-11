import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  const snippets=await prisma.snippets.findMany()

  return (
    <div>
      <h1 className="m-2 font-bold text-3xl">Home</h1>
      <div className="flex justify-between p-2">
       <h1 className="font-bold text-2xl">Snippets</h1>
       <Link href={'/snippet/new'}><Button>New</Button></Link>
       </div>
       {snippets.map(snippet=>(
        <div  className="flex justify-between mx-2 bg-gray-400 rounded p-1.5" key={snippet.id}>
          <h3>{snippet.title}</h3>
          <Link href={`/snippet/${snippet.id}`}><Button className="bg-red-500">View</Button></Link>
        </div>
       ))}
    </div>
  );
}
