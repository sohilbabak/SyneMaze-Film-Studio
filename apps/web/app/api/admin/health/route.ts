import { NextResponse } from "next/server";
import { databaseHealth } from "@synemaze/db";
import { currentUser } from "@/lib/auth";

export async function GET(){const user=await currentUser();if(!user)return NextResponse.json({error:{code:"UNAUTHENTICATED",message:"Sign in required"}},{status:401});if(user.role!=="admin")return NextResponse.json({error:{code:"FORBIDDEN",message:"Admin role required"}},{status:403});return NextResponse.json({data:{database:await databaseHealth(),queue:{configured:Boolean(process.env.REDIS_URL),waiting:0,active:0},storage:{configured:Boolean(process.env.S3_ENDPOINT)},providers:{mockReady:4,externalEnabled:0}}})}
