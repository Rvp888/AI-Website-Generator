import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const user = await currentUser();
  const email = user?.primaryEmailAddress?.emailAddress;

  if (!email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // If user already exists in DB?
  const userResult = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email));

  // If not insert new user in DB
  if (userResult.length == 0) {
    const data = {
      name: user?.fullName ?? "",
      email: email ?? "",
      credits: 2,
    };
    const result = await db.insert(usersTable).values({
      ...data,
    });
    return NextResponse.json({ user: data });
  }

  return NextResponse.json({ user: userResult[0] });
}
