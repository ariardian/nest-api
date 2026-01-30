import 'dotenv/config';
import { prisma } from 'src/shared/lib/prisma/prisma';

async function main() {
  console.log('🌱 Seeding roles & permissions...');

  // 1. Create permissions
  const permissions = [
    { code: 'user.read', description: 'Read user data' },
    { code: 'user.create', description: 'Create user' },
    { code: 'user.update', description: 'Update user' },
    { code: 'user.delete', description: 'Delete user' },

    { code: 'role.read', description: 'Read roles' },
    { code: 'role.create', description: 'Create role' },
    { code: 'role.update', description: 'Update role' },
    { code: 'role.delete', description: 'Delete role' },

    { code: 'admin.access', description: 'Admin access' },
  ];

  for (const permission of permissions) {
    await prisma.permission.upsert({
      where: { code: permission.code },
      update: {},
      create: permission,
    });
  }

  // 2. Create roles
  const adminRole = await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: {
      name: 'ADMIN',
      description: 'Administrator',
    },
  });

  const userRole = await prisma.role.upsert({
    where: { name: 'USER' },
    update: {},
    create: {
      name: 'USER',
      description: 'Regular user',
    },
  });

  // 3. Fetch permissions
  const allPermissions = await prisma.permission.findMany();
  const userReadPermission = allPermissions.find((p) => p.code === 'user.read');

  // 4. Assign permissions to ADMIN
  for (const permission of allPermissions) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: adminRole.id,
          permissionId: permission.id,
        },
      },
      update: {},
      create: {
        roleId: adminRole.id,
        permissionId: permission.id,
      },
    });
  }

  // 5. Assign permissions to USER
  if (userReadPermission) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: userRole.id,
          permissionId: userReadPermission.id,
        },
      },
      update: {},
      create: {
        roleId: userRole.id,
        permissionId: userReadPermission.id,
      },
    });
  }

  console.log('✅ Seeding completed.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
