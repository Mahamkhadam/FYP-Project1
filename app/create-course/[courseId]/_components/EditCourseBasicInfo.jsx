import React, { useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { HiOutlinePencilAlt } from "react-icons/hi";
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { DialogClose } from '@radix-ui/react-dialog';
import { Button } from '@/components/ui/button';
import { CourseList } from '@/configs/schema';


function EditCourseBasicInfo({course}) {

const [name,setName]=useState();
const [description,setDescription]=useState();

useEffect(()=>{
   setName(course?.courseOutput?.course?.name);
   setDescription(course?.courseOutput?.course?.description);
},[course])

const onUpdateHandler=async()=>{

    course.courseOutput.course.name=name;
    course.courseOutput.course.description=description;
    const result=await db.update(CourseList).set({
        courseOutput:course?.courseOutput
    }).where(eq(CourseList?.id,course?.id))
    .returning({id:CourseList.id});

    console.log(result);
}
  return (
<Dialog>
    <DialogTrigger><HiOutlinePencilAlt /></DialogTrigger>
    <DialogContent>
      <DialogHeader>
      <DialogTitle>Edit Course Title & Description</DialogTitle>
      <DialogDescription>
       <div className='mt-3 '>
        <label>Course Title</label>
        <Input defaultValue={course?.courseOutput?.course?.name}
        onChange={(event)=>setName(event?.target.value)}/>
        </div>
        <div>
            <label>Description</label>
            <Textarea className=" h-40" 
            defaultValue={course?.courseOutput?.course?.description}
            onChange={(event)=>setDescription(event?.target.value)}/>
        </div>
       </DialogDescription>
       </DialogHeader>
       <DialogFooter>
        <DialogClose>
            <Button onClick={onUpdateHandler}>Update</Button>
        </DialogClose>
       </DialogFooter>
    </DialogContent>
</Dialog>

  )
}
export default EditCourseBasicInfo