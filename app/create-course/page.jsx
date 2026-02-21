"use client";

import { Button } from '@/components/ui/button';
import React, { useContext, useEffect, useState } from 'react'
import { HiMiniSquares2X2, HiLightBulb, HiClipboardDocument } from "react-icons/hi2";
import SelectCategory from './_components/SelectCategory';
import TopicDescription from './_components/TopicDescription';
import SelectOption from './_components/SelectOption';
import { UserInputContext } from '../_context/UserInputContext';
import LoadingDialog from './_components/LoadingDialog';
import { db } from '@/configs/db';
import { CourseList } from '@/configs/schema';
import uuid4 from 'uuid4';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';


function CreateCourse() {
  const StepperOptions = [
    { id: 1, name: 'Category', icons: <HiMiniSquares2X2 /> },
    { id: 2, name: 'Topic & Desc', icons: <HiLightBulb /> },
    { id: 3, name: 'Option', icons: <HiClipboardDocument /> },
  ];

  const { userCourseInput } = useContext(UserInputContext);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const {user}= useUser();
  const router=useRouter();

  const checkStatus = () => {
    if (!userCourseInput) return true;
    if (activeIndex === 0 && !userCourseInput.category) return true;
    if (activeIndex === 1 && !userCourseInput.topic) return true;
    if (activeIndex === 2 &&
        (!userCourseInput.level ||
         !userCourseInput.duration ||
         !userCourseInput.displayVideo ||
         !userCourseInput.noOfChapters)) return true;
    return false;
  }

  useEffect(() => {
    console.log(userCourseInput);
  }, [userCourseInput]);

  const GenerateCourseLayout = async () => {
  setLoading(true);

  const BASIC_PROMPT =
    'Generate a Course Tutorial on Following Detail With field Course Name, Description, Along with Chapter Name, About, Duration:';
  const USER_INPUT_PROMPT = `Category: ${userCourseInput?.category}, Topic: ${userCourseInput?.topic}, Level: ${userCourseInput?.level}, Duration: ${userCourseInput?.duration}, NoOf Chapters: ${userCourseInput?.noOfChapters}, in JSON format.`;
  const FINAL_PROMPT = BASIC_PROMPT + USER_INPUT_PROMPT;

  try {
    const res = await fetch(`${window.location.origin}/api/generate-course`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: FINAL_PROMPT }),
    });

    const contentType = res.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      const text = await res.text();
      console.error("Non-JSON response:", text);
      throw new Error("API did not return JSON");
    }

    const data = await res.json();

    console.log("Raw AI Response:", data.aiText);
    console.log(JSON.parse(data.aiText)); 
  } catch (err) {
    console.error("Failed to generate course:", err);
  } finally {
    setLoading(false);
  }
  SaveCourseLayoutInDB(JSON.parse(data.aiText));
};

const SaveCourseLayoutInDB=async(courseLayout)=>{
  var id = uuid4; //Course Id
  setLoading(true)
  const result=await db.insert(CourseList).values({
courseId:id,
name:userCourseInput?.topic,
level:userCourseInput?.level,
category:userCourseInput?.category,
courseOutput:courseLayout,
createdBy:user?.primaryEmailAddress?.emailAddress,
userName:user?.fullName,
userProfileImage:user?.imageUrl
  })
  console.log("Finish");

  setLoading(false);
  router.replace('/create-course/'+id)
}

  return (
    <div>
      {/* Stepper */}
      <div className='flex flex-col justify-center items-center mt-10'>
        <h2 className='text-4xl text-primary font-medium'>Create Course</h2>
        <div className='flex mt-10'>
          {StepperOptions.map((items, index) => (
            <div key={items.id} className='flex items-center'>
              <div className='flex flex-col items-center w-[50px] md:w-[100px]'>
                <div className={`bg-gray-200 p-3 rounded-full text-white ${activeIndex >= index ? 'bg-primary' : ''}`}>
                  {items.icons}
                </div>
                <h2 className='hidden md:block md:text-sm'>{items.name}</h2>
              </div>
              {index !== StepperOptions.length - 1 && (
                <div className={`h-1 w-[50px] md:w-[100px] rounded-full lg:w-[170px] bg-gray-300 ${activeIndex - 1 >= index ? 'bg-purple-500' : ''}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className='px-10 md:px-20 lg:px-44 mt-10'>
        {activeIndex === 0 ? <SelectCategory /> :
         activeIndex === 1 ? <TopicDescription /> :
         <SelectOption />}

        <div className='flex justify-between mt-10'>
          <Button disabled={activeIndex === 0} onClick={() => setActiveIndex(activeIndex - 1)}>Previous</Button>
          {activeIndex < 2 && <Button disabled={checkStatus()} onClick={() => setActiveIndex(activeIndex + 1)}>Next</Button>}
          {activeIndex === 2 &&
            <Button disabled={false} onClick={() => GenerateCourseLayout()}>Generate Course Layout</Button>}
        </div>
      </div>

      <LoadingDialog loading={loading}/>
    </div>
  );
}

export default CreateCourse;