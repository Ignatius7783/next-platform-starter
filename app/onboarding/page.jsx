import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route.js";
import { redirect } from "next/navigation";
import { Card } from "../../components/card";
import { prisma } from "../../lib/prisma.js";

async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  return session?.user;
}

export default async function OnboardingPage() {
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
      <h1 className="text-3xl font-bold mb-8">Welcome, {user.name}!</h1>
      
      <Card className="p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Profile Setup</h2>
        <p className="mb-4">Complete your profile to get personalized recommendations.</p>
        
        {user.profile ? (
          <div className="bg-green-100 text-green-800 p-4 rounded mb-4">
            <p>Your profile is already set up!</p>
          </div>
        ) : (
          <div className="bg-yellow-100 text-yellow-800 p-4 rounded mb-4">
            <p>Please complete your profile information below.</p>
          </div>
        )}
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Current Information</h2>
        <div className="space-y-2">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          {user.profile ? (
            <>
              {user.profile.age && <p><strong>Age:</strong> {user.profile.age}</p>}
              {user.profile.weight && <p><strong>Weight:</strong> {user.profile.weight} kg</p>}
              {user.profile.height && <p><strong>Height:</strong> {user.profile.height} cm</p>}
              {user.profile.sex && <p><strong>Sex/Gender:</strong> {user.profile.sex}</p>}
            </>
          ) : (
            <p className="text-gray-600">No profile information provided yet.</p>
          )}
        </div>
      </Card>

      <div className="mt-6 text-center">
        <a 
          href="/dashboard" 
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Go to Dashboard
        </a>
      </div>
    </div>
  );
}