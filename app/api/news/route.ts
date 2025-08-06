import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const url = 'https://newsdata.io/api/1/news?apikey=pub_3f858ee951c04d639bf73da67b9b9b87&q=digital marketing&language=en';
  const res = await fetch(url);
  const data = await res.json();
  return NextResponse.json(data);
}
