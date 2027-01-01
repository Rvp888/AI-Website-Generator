import { db } from "@/config/db";
import { chatsTable, framesTable, projectsTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { projectId, frameId, messages } = await req.json();
  const user = await currentUser();

  // Create Project
  const projectResult = await db.insert(projectsTable).values({
    projectId: projectId,
    createdBy: user?.primaryEmailAddress?.emailAddress,
  });

  // Create Frame
  const frameResult = await db.insert(framesTable).values({
    frameId: frameId,
    projectId: projectId,
  });

  // Save user message
  const chatResult = await db.insert(chatsTable).values({
    chatMessage: messages,
    createdBy: user?.primaryEmailAddress?.emailAddress,
  });

  return NextResponse.json({
    projectId,
    frameId,
    messages,
  });
}
