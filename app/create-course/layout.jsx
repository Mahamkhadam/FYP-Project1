"use client"
import React, { useState } from 'react'
import Header from '../dashboard/_component/Header'
import { UserInputContext } from '../_context/UserInputContext'

function CreateCourseLayout({ children }) {
  const [userCourseInput, setUserCourseInput] = useState([])

  return (
    <UserInputContext.Provider value={{ userCourseInput, setUserCourseInput }}>
      <Header />
      {children}
    </UserInputContext.Provider>
  )
}

export default CreateCourseLayout
