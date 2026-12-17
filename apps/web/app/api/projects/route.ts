import { NextResponse } from "next/server";
import { projectInputSchema, stableId } from "@synemaze/core";
import { currentUser } from "@/lib/auth";
import { projectList } from "@/lib/demo-data";

export async function GET() {
  const user=await currentUser(); if(!user)return NextResponse.json({error:{code:"UNAUTHENTICATED",message:"Sign in required"}},{status:401});
  const visible=user.role==="reviewer"?projectList.filter(project=>project.id==="project_lantern_signal"):projectList;
  return NextResponse.json({data:{projects:visible}});
}

export async function POST(request:Request){
  const user=await currentUser();if(!user)return NextResponse.json({error:{code:"UNAUTHENTICATED",message:"Sign in required"}},{status:401});
  if(user.role!=="creator")return NextResponse.json({error:{code:"FORBIDDEN",message:"Only creators can create projects"}},{status:403});
  const parsed=projectInputSchema.safeParse(await request.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:{code:"VALIDATION_ERROR",message:"Project input is invalid",issues:parsed.error.flatten()}},{status:422});
  const id=stableId("project",`${user.id}:${parsed.data.title}:${Date.now()}`);return NextResponse.json({data:{project:{id,ownerId:user.id,...parsed.data,state:"draft",createdAt:new Date().toISOString()}}},{status:201});
}
