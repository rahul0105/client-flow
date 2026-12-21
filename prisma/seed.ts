import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/db/prisma";
import { DEMO_EMAIL, DEMO_PASSWORD } from "../src/lib/demo";

const DEMO_SLUG = "demo-workspace";
const DEMO_NAME = "Demo User";

const daysFromNow = (n: number) => new Date(Date.now() + n * 86_400_000);

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000);

async function main() {
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 12);
  const user = await prisma.user.upsert({
    where: { email: DEMO_EMAIL }, // how to find it (must be a @unique field)
    update: { passwordHash }, // if found: reset these fields
    create: {
      name: DEMO_NAME,
      email: DEMO_EMAIL,
      passwordHash,
    }, // if not found
  });

  const workspace = await prisma.workspace.upsert({
    where: { slug: DEMO_SLUG },
    update: {},
    create: { name: "Demo Workspace", slug: DEMO_SLUG },
  });

  await prisma.workspaceMember.upsert({
    where: {
      userId_workspaceId: { userId: user.id, workspaceId: workspace.id },
    },
    update: { role: "OWNER" },
    create: { userId: user.id, workspaceId: workspace.id, role: "OWNER" },
  });

  await prisma.invoice.deleteMany({ where: { workspaceId: workspace.id } });
  await prisma.project.deleteMany({ where: { workspaceId: workspace.id } });
  await prisma.client.deleteMany({ where: { workspaceId: workspace.id } });

  const clients = await prisma.client.createManyAndReturn({
    data: [
      {
        workspaceId: workspace.id,
        name: "Priya Sharma",
        company: "Greenleaf Organics",
        email: "priya@example.com",
        phone: "+91 98765 43210",
        status: "ACTIVE",
        createdAt: daysAgo(2),
      },
      {
        workspaceId: workspace.id,
        name: "Arjun Mehta",
        company: "Mehta Interiors",
        email: "arjun@example.com",
        phone: "+91 98765 43211",
        status: "ACTIVE",
        createdAt: daysAgo(5),
      },
      {
        workspaceId: workspace.id,
        name: "Sneha Iyer",
        company: "Brightpath Tutors",
        email: "sneha@example.com",
        phone: "+91 98765 43212",
        status: "ACTIVE",
        createdAt: daysAgo(9),
      },
      {
        workspaceId: workspace.id,
        name: "Rohan Gupta",
        company: "UrbanBrew Cafe",
        email: "rohan@example.com",
        phone: "+91 98765 43213",
        status: "INACTIVE",
        createdAt: daysAgo(14),
      },
      {
        workspaceId: workspace.id,
        name: "Ananya Reddy",
        company: "Lotus Yoga Studio",
        email: "ananya@example.com",
        phone: "+91 98765 43214",
        status: "ACTIVE",
        createdAt: daysAgo(20),
      },
      {
        workspaceId: workspace.id,
        name: "Vikram Singh",
        company: "Singh Logistics",
        email: "vikram@example.com",
        phone: "+91 98765 43215",
        status: "ACTIVE",
        createdAt: daysAgo(27),
      },
      {
        workspaceId: workspace.id,
        name: "Meera Nair",
        company: "Coastline Travels",
        email: "meera@example.com",
        phone: "+91 98765 43216",
        status: "ACTIVE",
        createdAt: daysAgo(35),
      },
      {
        workspaceId: workspace.id,
        name: "Karan Patel",
        company: "Patel Hardware",
        email: "karan@example.com",
        phone: "+91 98765 43217",
        status: "INACTIVE",
        createdAt: daysAgo(48),
      },
      {
        workspaceId: workspace.id,
        name: "Ishita Das",
        company: "Pixelcraft Media",
        email: "ishita@example.com",
        phone: "+91 98765 43218",
        status: "ACTIVE",
        createdAt: daysAgo(60),
      },
      {
        workspaceId: workspace.id,
        name: "Aditya Joshi",
        company: "FitZone Gym",
        email: "aditya@example.com",
        phone: "+91 98765 43219",
        status: "ACTIVE",
        createdAt: daysAgo(75),
      },
    ],
  });

  function clientId(name: string) {
    const client = clients.find((c) => c.name === name);
    if (!client) throw new Error(`Seed client not found: ${name}`);
    return client.id;
  }

  await prisma.project.createMany({
    data: [
      {
        workspaceId: workspace.id,
        clientId: clientId("Priya Sharma"),
        name: "E-commerce website",
        description: "Online store for organic products with payments.",
        status: "IN_PROGRESS",
        progress: 60,
        startDate: daysAgo(20),
        deadline: daysFromNow(25),
        budget: 150000,
      },
      {
        workspaceId: workspace.id,
        clientId: clientId("Arjun Mehta"),
        name: "Portfolio website",
        description: "Showcase of interior design projects.",
        status: "REVIEW",
        progress: 90,
        startDate: daysAgo(30),
        deadline: daysFromNow(5),
        budget: 60000,
      },
      {
        workspaceId: workspace.id,
        clientId: clientId("Sneha Iyer"),
        name: "Student booking app UI",
        status: "PLANNING",
        progress: 0,
        startDate: daysFromNow(7),
        deadline: daysFromNow(60),
        budget: 90000,
      },
      {
        workspaceId: workspace.id,
        clientId: clientId("Ananya Reddy"),
        name: "Landing page",
        status: "COMPLETED",
        progress: 100,
        startDate: daysAgo(45),
        deadline: daysAgo(10),
        budget: 25000,
      },
      {
        workspaceId: workspace.id,
        clientId: clientId("Priya Sharma"),
        name: "Social media kit",
        status: "ON_HOLD",
        progress: 30,
        startDate: daysAgo(15),
        deadline: null,
        budget: null,
      },
    ],
  });

  console.log("Seeded demo workspace with 10 clients");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
