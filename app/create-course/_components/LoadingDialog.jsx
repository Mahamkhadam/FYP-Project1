'use client';

import React from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription
} from "@/components/ui/alert-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import Image from 'next/image';

export default function LoadingDialog({ loading }) {
  return (
    <AlertDialog open={loading}>
      <AlertDialogContent>
        <AlertDialogHeader className="flex flex-col items-center py-10">

          <AlertDialogTitle>
            <VisuallyHidden>Loading your course</VisuallyHidden>
          </AlertDialogTitle>
          <div className="flex flex-col items-center py-10">
            <Image
              src="/loader.gif"
              width={100}
              height={100}
              alt="Loading"
              priority
            />
            <p className="text-sm text-muted-foreground text-center mt-4">
              Please wait... AI is working on your course
            </p>
          </div>
          <AlertDialogDescription className="text-sm text-muted-foreground text-center mt-2">
            This dialog appears while your course is being generated.
          </AlertDialogDescription>

        </AlertDialogHeader>
      </AlertDialogContent>
    </AlertDialog>
  );
}