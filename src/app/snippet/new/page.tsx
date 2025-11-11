import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'

import React from 'react'

const CreateSnippetPage = () => {
    const createSnippet=async(formData:FormData)=>{
        "use server"
        const title=formData.get('title') as string
        const code=formData.get('code') as string
        const snippet=await prisma.snippets.create({
            data:{title,code}
        })
        console.log('snippet created',snippet)
        redirect('/')
    }
  return (
    <form className='flex flex-col gap-1.5' action={createSnippet}>
        <div>
       <Label className='m-1'>Title </Label> 
       <Input type='text' name='title' id='title' />
       </div>
       <div>
       <Label className='m-1'>Code</Label> 
       <Textarea name='code' id='code' />
       </div>
       <Button type='submit' className='my-4'>New</Button>
    </form>
  )
}

export default CreateSnippetPage