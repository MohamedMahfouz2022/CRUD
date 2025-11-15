import UserList from '@/components/UserList';

export const metadata = {
  title: 'CRUD Operations'
};

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center pt-12 pb-20 bg-gray-50 px-6">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-8">CRUD Operations</h1>
      <div className="w-full max-w-6xl">
        <UserList />
      </div>
    </main>
  );
}
