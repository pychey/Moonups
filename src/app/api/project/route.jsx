import { NextResponse } from "next/server";

export async function GET (req) {

  const projects = [
    {
        id: 1,
        name: 'Hahahaha'
    },
    {
        id: 2,
        name: 'Hehehehe'
    }
  ]

  return NextResponse.json(projects);
}
