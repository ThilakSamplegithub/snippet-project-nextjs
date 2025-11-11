'use client'
import { Editor } from "@monaco-editor/react";
import type { Snippets } from "@/generated/prisma";
import  React, {useState} from 'react'
import { Button } from "@/components/ui/button"
import {saveSnippet} from "@/actions"

export default function EditSnippetForm({snippet}:{snippet:Snippets}){
  
  const [code, setCode] = useState(snippet.code)
  
  function updateHandler(value:string=''){
    console.log(value,'is value')
    setCode(value)
  }
  console.log(typeof snippet.id,'is id',code,'is code')

   const saveSnippetAction=saveSnippet.bind(null,snippet.id,code)

    return <div>
      <form action={saveSnippetAction}>
      <h1 className='font-bold text-2xl'>Your Code-Editor</h1>
      <Button className="bg-red-500 m-2" type='submit'>Save</Button>
      </form>
      <Editor
          height="90vh"
          theme="vs-dark"
          defaultLanguage="javascript"
          defaultValue={code}
          onChange={updateHandler}
        />
        </div>
}