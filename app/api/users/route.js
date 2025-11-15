import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

const dataFile = path.join(process.cwd(), 'data', 'users.json');

async function readData(){
  try{
    const raw = await fs.readFile(dataFile, 'utf-8');
    return JSON.parse(raw || '[]');
  }catch(e){
    return [];
  }
}
async function writeData(data){
  await fs.writeFile(dataFile, JSON.stringify(data, null, 2), 'utf-8');
}

export async function GET(){
  const users = await readData();
  return NextResponse.json(users);
}

export async function POST(req){
  const body = await req.json();
  const users = await readData();
  const newUser = { id: uuidv4(), name: body.name, email: body.email, age: Number(body.age) };
  users.push(newUser);
  await writeData(users);
  return NextResponse.json(newUser);
}

export async function PUT(req){
  const body = await req.json();
  let users = await readData();
  users = users.map(u => u.id === body.id ? { ...u, name: body.name, email: body.email, age: Number(body.age) } : u);
  await writeData(users);
  const updated = users.find(u => u.id === body.id);
  return NextResponse.json(updated);
}

export async function DELETE(req){
  const { id } = await req.json();
  let users = await readData();
  users = users.filter(u => u.id !== id);
  await writeData(users);
  return NextResponse.json({ message: 'deleted' });
}
