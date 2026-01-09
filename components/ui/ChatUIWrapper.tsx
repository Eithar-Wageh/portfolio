'use client'
import React, { useState } from 'react'
import { ChatButton } from './ChatButton'
import { ChatSidebar } from './ChatSidebar'
import SidebarToggle from './SidebarToggle'

export default function ChatUIWrapper() {
    const [open,setOpen]=useState(false)
  return (
    <div>
      <ChatSidebar />
    <SidebarToggle />
      
    </div>
  )
}
