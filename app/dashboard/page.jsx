import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route.js";
import { redirect } from "next/navigation";
import { Card } from "../../components/card";
import { prisma } from "../../lib/prisma.js";

async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  return session?.user;
}

export default async function DashboardPage() {
  const session = await getServerSession();

  if (!session) {
    redirect("/login");
  }

  // Get user with profile data
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { profile: true }
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Profile Information</h2>
          <div className="space-y-2">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            {user.profile && (
              <>
                {user.profile.age && <p><strong>Age:</strong> {user.profile.age}</p>}
                {user.profile.weight && <p><strong>Weight:</strong> {user.profile.weight} kg</p>}
                {user.profile.height && <p><strong>Height:</strong> {user.profile.height} cm</p>}
                {user.profile.sex && <p><strong>Sex/Gender:</strong> {user.profile.sex}</p>}
              </>
            )}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-2">
            <a href="/onboarding" className="block text-blue-300 hover:underline">
              Update Profile
            </a>
            <a href="/revalidation" className="block text-blue-300 hover:underline">
              Try Revalidation Feature
            </a>
            <a href="/image-cdn" className="block text-blue-300 hover:underline">
              Try Image CDN Feature
            </a>
            <a href="/edge" className="block text-blue-300 hover:underline">
              Try Edge Function
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
}